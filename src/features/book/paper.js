import {
  CanvasTexture, DoubleSide, Mesh, OrthographicCamera, PlaneGeometry,
  Scene, ShaderMaterial, WebGLRenderer, LinearFilter,
} from 'three'
import { toCanvas } from 'html-to-image'

const columns = 56
const rows = 24
const vertexShader = `
  varying vec2 coord;
  varying float shade;
  void main() {
    coord = uv;
    shade = 0.78 + 0.22 * abs(normal.z) - normal.x * 0.09;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }
`
const fragmentShader = `
  varying vec2 coord;
  varying float shade;
  uniform sampler2D recto;
  uniform sampler2D verso;
  void main() {
    vec4 paper = gl_FrontFacing ? texture2D(recto, coord)
      : texture2D(verso, vec2(1. - coord.x, coord.y));
    float rim = smoothstep(.996, .999, coord.x);
    gl_FragColor = vec4(mix(paper.rgb * shade, vec3(.88,.82,.69), rim * .65), paper.a);
  }
`

// Integrate the tangent along each row so the sheet bends without stretching.
// The lower corner leads the top and the free edge trails the spine.
function bend(geometry, t, aspect) {
  const { position } = geometry.attributes
  const lift = Math.sin(Math.PI * t)
  for (let j = 0; j <= rows; j++) {
    const v = j / rows
    let x = 0
    let z = 0
    for (let i = 0; i <= columns; i++) {
      const u = i / columns
      const perspective = 1 + z * .075
      const y = (.5 - v) * aspect + .045 * lift * u * u
      position.setXYZ(j * (columns + 1) + i, x * perspective, y * perspective, z)
      const angle = Math.PI * t + lift * (1.12 * (.52 - u) + .48 * (v - .5) * u)
      x += Math.cos(angle) / columns
      z += Math.sin(angle) / columns
    }
  }
  position.needsUpdate = true
  geometry.computeVertexNormals()
}

function capture(page) {
  return toCanvas(page, {
    pixelRatio: Math.min(devicePixelRatio, 1.5),
    skipFonts: true,
    style: { transform: 'none', position: 'relative', inset: 'auto', animation: 'none' },
  })
}

export function createPaper() {
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true })
  if (!context) return null
  const renderer = new WebGLRenderer({ context, canvas, alpha: true, antialias: true })
  const scene = new Scene()
  const camera = new OrthographicCamera(-1, 1, 1, -1, .1, 10)
  camera.position.z = 4
  const geometry = new PlaneGeometry(1, 1, columns, rows)
  const uniforms = { recto: { value: null }, verso: { value: null } }
  const material = new ShaderMaterial({ vertexShader, fragmentShader, uniforms, side: DoubleSide, transparent: true })
  const mesh = new Mesh(geometry, material)
  mesh.frustumCulled = false
  scene.add(mesh)
  canvas.className = 'paper-canvas'
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5))
  renderer.compile(scene, camera)

  return {
    turn(leaf, forward, single, done) {
      const spread = leaf.parentElement
      let cancelled = false
      let frame
      const textures = []
      const fallback = () => {
        if (!cancelled) {
          canvas.remove()
          delete leaf.dataset.paper
        }
      }
      leaf.dataset.paper = 'preparing'
      const timeout = setTimeout(fallback, 260)
      const [front, back] = leaf.children
      // Only the recto enters the viewport in single-page mode.
      const faces = single ? [forward ? front : back] : [front, back]
      Promise.all(faces.map(capture)).then(images => {
        if (cancelled || !leaf.dataset.paper || context.isContextLost()) return
        if (!forward) images.reverse()
        for (const image of images) {
          const texture = new CanvasTexture(image)
          texture.minFilter = LinearFilter
          texture.generateMipmaps = false
          textures.push(texture)
        }
        uniforms.recto.value = textures[0]
        uniforms.verso.value = textures[1] ?? textures[0]
        const width = spread.clientWidth
        const height = spread.clientHeight
        const aspect = height / (single ? width : width / 2)
        camera.left = single ? 0 : -1
        camera.top = aspect * .55
        camera.bottom = -camera.top
        camera.updateProjectionMatrix()
        renderer.setSize(width, Math.round(height * 1.1), false)
        const draw = progress => {
          const t = forward ? progress : 1 - progress
          bend(geometry, single ? t * .63 : t, aspect)
          renderer.render(scene, camera)
        }
        draw(0)
        clearTimeout(timeout)
        spread.append(canvas)
        leaf.dataset.paper = 'active'
        let start
        function tick(now) {
          if (context.isContextLost()) return done()
          start ??= now
          const progress = Math.min(1, (now - start) / (single ? 510 : 780))
          draw(progress * progress * (3 - 2 * progress))
          if (progress < 1) frame = requestAnimationFrame(tick)
          else done()
        }
        frame = requestAnimationFrame(tick)
      }).catch(fallback)
      return () => {
        cancelled = true
        clearTimeout(timeout)
        cancelAnimationFrame(frame)
        canvas.remove()
        textures.forEach(texture => texture.dispose())
        uniforms.recto.value = uniforms.verso.value = null
      }
    },
    dispose() {
      geometry.dispose()
      material.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
    },
  }
}
