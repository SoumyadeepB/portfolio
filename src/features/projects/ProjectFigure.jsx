import { useState } from 'react'
import { Exploded, Hub, Relay, Terrain } from '@lucasmarkes/hairline/react'

// A stylized signal, independent of any recorded speech.
const bars = Array.from({ length: 55 }, (_, i) => {
  const envelope = Math.sin(Math.PI * i / 54)
  return 8 + envelope * (30 + 110 * Math.cos(i * .22) ** 2 + 44 * Math.sin(i * 1.37) ** 2)
})

function Waveform() {
  function tune(event) {
    const svg = event.currentTarget
    const bounds = svg.getBoundingClientRect()
    const position = (event.clientX - bounds.left) * 400 / bounds.width
    for (const bar of svg.querySelectorAll('line')) {
      const distance = (bar.x1.baseVal.value - position) / 44
      bar.style.scale = `1 ${1 + .46 * Math.exp(-distance * distance)}`
    }
  }

  function reset(event) {
    for (const bar of event.currentTarget.querySelectorAll('line')) bar.style.scale = ''
  }

  return (
    <svg className="project-wave" viewBox="0 0 400 320" onPointerMove={tune}
      onPointerLeave={reset} onPointerCancel={reset}>
      {bars.map((height, i) => (
        <line key={i} x1={38 + i * 6} x2={38 + i * 6} y1={160 - height / 2}
          y2={160 + height / 2} style={{ animationDelay: `${i * -83}ms` }} />
      ))}
    </svg>
  )
}

const figures = {
  'rag-platform': Exploded,
  'agentic-erp': Relay,
  'on-device-ml': Terrain,
  'federated-learning': Hub,
  'voice-cloning': Waveform,
}

export default function ProjectFigure({ slug }) {
  // Keep just the outgoing drawing mounted until its crossfade completes.
  const [layers, setLayers] = useState([slug])
  if (layers[0] !== slug) setLayers([slug, layers[0]])

  return (
    <div className="project-figure" aria-hidden="true">
      {layers.map((id, index) => {
        const Drawing = figures[id]
        if (!Drawing) return null
        return (
          <div key={id} className={index ? 'figure-exit' : 'figure-enter'}
            onAnimationEnd={event => {
              if (index && event.target === event.currentTarget) setLayers([slug])
            }}>
            <Drawing play={!index} intensity={.62} />
          </div>
        )
      })}
    </div>
  )
}
