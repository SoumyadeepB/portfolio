import {
  CanvasTexture, DoubleSide, Mesh, OrthographicCamera, PlaneGeometry,
  Scene, ShaderMaterial, WebGLRenderer, LinearFilter,
} from 'three'
import { gsap } from 'gsap'
import { toCanvas } from 'html-to-image'

const columns = 56
const rows = 24
const vertexShader = `
  varying vec2 coord;
  varying vec3 surface;
  void main() {
    coord = uv;
    surface = normal;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }
`
const fragmentShader = `
  varying vec2 coord;
  varying vec3 surface;
  uniform sampler2D recto;
  uniform sampler2D verso;
  void main() {
    vec4 paper = gl_FrontFacing ? texture2D(recto, coord)
      : texture2D(verso, vec2(1. - coord.x, coord.y));
    vec3 n = normalize(gl_FrontFacing ? surface : -surface);
    vec3 light = normalize(vec3(-.62, .38, 1.));
    float diffuse = max(0., dot(n, light));
    // Normalize against the flat page so the lighting settles back to the DOM.
    float shade = 1. + .34 * (diffuse - light.z);
    float sheen = pow(max(0., dot(n, normalize(light + vec3(0.,0.,1.)))), 18.) * abs(n.x);
    float rim = smoothstep(.996, .999, coord.x);
    vec3 lit = paper.rgb * shade + vec3(1.,.92,.74) * sheen * .19;
    gl_FragColor = vec4(mix(lit, vec3(.88,.82,.69), rim * .65), paper.a);
  }
`

// Integrate the tangent along each row so the sheet bends without stretching.
// The lower corner leads the top and the free edge trails the spine.
function bend(geometry, t, aspect) {
  const { position } = geometry.attributes
  const lift = Math.sin(Math.PI * t)
  let edge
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
    if (j === rows / 2) edge = { x, z }
  }
  position.needsUpdate = true
  geometry.computeVertexNormals()
  return edge
}

async function capture(page) {
  // A newly mounted award image needs its intrinsic size before cloning.
  await Promise.all(Array.from(page.querySelectorAll('img'), image => image.decode()))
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
  const shadow = document.createElement('div')
  shadow.className = 'paper-shadow'
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5))
  renderer.compile(scene, camera)

  return {
    turn(leaf, forward, single, done, drag) {
      const spread = leaf.parentElement
      let cancelled = false
      let frame
      let tween
      // A live drag may end before the page textures have finished decoding.
      const motion = { progress: 0 }
      let paint = progress => {
        const angle = (forward ? -1 : 1) * progress * (single ? 90 : 180)
        leaf.style.transform = `rotateY(${angle}deg)`
      }
      const render = () => {
        const lift = Math.sin(motion.progress * Math.PI)
        spread.style.scale = 1 - lift * (single ? .012 : .022)
        spread.style.translate = `${lift * (forward ? -0.4 : 0.4)}% 0`
        paint(motion.progress)
      }
      const settle = () => {
        cancelAnimationFrame(frame)
        const target = drag && !drag.commit ? 0 : 1
        const distance = Math.abs(target - motion.progress)
        tween = gsap.to(motion, {
          progress: target,
          duration: drag ? .19 + distance * .35 : single ? .51 : .78,
          ease: drag ? 'power2.out' : 'power1.inOut',
          onUpdate: render,
          onComplete: done,
        })
      }
      if (drag) {
        drag.update = () => {
          motion.progress = drag.progress
          cancelAnimationFrame(frame)
          frame = requestAnimationFrame(render)
        }
        drag.release = settle
        drag.update()
        if (drag.commit !== undefined) settle()
      }
      const textures = []
      const fallback = () => {
        if (!cancelled) {
          canvas.remove()
          shadow.remove()
          if (!drag) delete leaf.dataset.paper
          else leaf.dataset.paper = 'manual'
        }
      }
      leaf.dataset.paper = 'preparing'
      const timeout = setTimeout(fallback, drag ? 550 : 260)
      const [front, back] = leaf.children
      // Only the recto enters the viewport in single-page mode.
      const faces = single ? [forward ? front : back] : [front, back]
      Promise.all(faces.map(capture)).then(images => {
        if (cancelled || leaf.dataset.paper !== 'preparing' || context.isContextLost()) return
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
          const edge = bend(geometry, single ? t * .63 : t, aspect)
          // Project the free edge onto the stationary paper, away from the window.
          const tip = edge.x + edge.z * .46
          shadow.style.transform = `scaleX(${tip})`
          shadow.style.opacity = Math.sin(progress * Math.PI) * .32
          renderer.render(scene, camera)
        }
        paint = draw
        render()
        clearTimeout(timeout)
        spread.append(shadow, canvas)
        leaf.dataset.paper = 'active'
        if (!drag) settle()
      }).catch(fallback)
      return () => {
        cancelled = true
        tween?.kill()
        spread.style.removeProperty('scale')
        spread.style.removeProperty('translate')
        if (drag) {
          drag.update = null
          drag.release = null
        }
        clearTimeout(timeout)
        cancelAnimationFrame(frame)
        canvas.remove()
        shadow.remove()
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
