import { useEffect, useRef } from 'react'

const LAYERS = Array.from({ length: 8 }, (_, index) => index)
const NODES = [
  [17, 24], [77, 16], [62, 34], [28, 43], [82, 56],
  [48, 62], [16, 74], [69, 82], [88, 88],
]

export default function NeuralMonolith() {
  const rootRef = useRef(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const onPointerMove = (event) => {
      if (frame) cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const rect = root.getBoundingClientRect()
        const x = (event.clientX - rect.left) / rect.width - 0.5
        const y = (event.clientY - rect.top) / rect.height - 0.5
        root.style.setProperty('--core-rx', `${y * -8}deg`)
        root.style.setProperty('--core-ry', `${x * 11}deg`)
        root.style.setProperty('--core-x', `${x * 14}px`)
        root.style.setProperty('--core-y', `${y * 10}px`)
      })
    }

    const reset = () => {
      root.style.setProperty('--core-rx', '0deg')
      root.style.setProperty('--core-ry', '0deg')
      root.style.setProperty('--core-x', '0px')
      root.style.setProperty('--core-y', '0px')
    }

    root.addEventListener('pointermove', onPointerMove)
    root.addEventListener('pointerleave', reset)
    return () => {
      if (frame) cancelAnimationFrame(frame)
      root.removeEventListener('pointermove', onPointerMove)
      root.removeEventListener('pointerleave', reset)
    }
  }, [])

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const observer = new IntersectionObserver(
      ([entry]) => root.classList.toggle('core-active', entry.isIntersecting),
      { threshold: 0.08 },
    )
    observer.observe(root)
    return () => observer.disconnect()
  }, [])

  return (
    <figure
      ref={rootRef}
      className="neural-monolith"
      aria-label="Abstract neural inference core visualizing connected AI systems"
    >
      <div className="core-field" aria-hidden="true">
        <div className="core-axis core-axis-x" />
        <div className="core-axis core-axis-y" />
        <div className="core-orbit core-orbit-one" />
        <div className="core-orbit core-orbit-two" />

        <div className="core-stack">
          {LAYERS.map((layer) => (
            <div
              className="core-layer"
              key={layer}
              style={{
                '--layer-index': layer,
                '--layer-alpha': `${20 + layer * 6}%`,
                '--layer-x': `${(layer - 3.5) * 0.22}rem`,
                '--layer-y': `${(layer - 3.5) * -0.2}rem`,
                '--layer-x-open': `${(layer - 3.5) * 0.34}rem`,
                '--layer-y-open': `${(layer - 3.5) * -0.31}rem`,
              }}
            >
              <span className="core-layer-edge" />
            </div>
          ))}
          <div className="core-spine" />
          <div className="core-pulse" />
        </div>

        <svg className="core-connections" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M17 24 L62 34 L77 16 M28 43 L48 62 L82 56 M16 74 L48 62 L69 82 L88 88 M62 34 L48 62" />
        </svg>

        {NODES.map(([x, y], index) => (
          <span
            className="core-node"
            key={`${x}-${y}`}
            style={{ left: `${x}%`, top: `${y}%`, '--node-delay': `${index * -0.31}s` }}
          />
        ))}
      </div>

      <div className="core-readout core-readout-top font-mono" aria-hidden="true">
        <span>NEURAL CORE / 01</span>
        <span className="core-live"><i /> ONLINE</span>
      </div>
      <div className="core-readout core-readout-bottom font-mono" aria-hidden="true">
        <span>RAG · AGENTS · EDGE ML</span>
        <span>48.1351° N</span>
      </div>
    </figure>
  )
}
