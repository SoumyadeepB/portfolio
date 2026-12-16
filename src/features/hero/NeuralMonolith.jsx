import BrainFigure from './BrainFigure'
import { useNeuralCoreMotion } from './useNeuralCoreMotion'

// Each strand follows the same trefoil, winding around its central axis.
function strand(phase) {
  const points = []
  for (let i = 0; i <= 240; i++) {
    const t = i * Math.PI / 120
    const twist = phase + 5 * t
    const radius = 119 + 49 * Math.cos(3 * t) + 26 * Math.cos(twist)
    const x = radius * Math.cos(2 * t)
    const y = radius * Math.sin(2 * t)
    const z = 65 * Math.sin(3 * t) + 32 * Math.sin(twist)
    points.push((220 + y).toFixed(1) + ',' + (234 - x * 0.9 + z * 0.44).toFixed(1))
  }
  return 'M' + points.join(' ') + 'Z'
}

const showKnot = new URLSearchParams(window.location.search).get('hero') === 'knot'
const strands = showKnot ? Array.from({ length: 46 }, (_, i) => strand(i * Math.PI / 23)) : []

export default function NeuralMonolith() {
  const rootRef = useNeuralCoreMotion()

  return (
    <figure
      ref={rootRef}
      className="neural-monolith"
      aria-label="Abstract neural inference core visualizing connected AI systems"
    >
      <div className="core-field" aria-hidden="true">
        {showKnot ? (
          <svg viewBox="0 0 440 440" fill="none" stroke="currentColor">
            <g className="core-guides">
              <circle cx="220" cy="220" r="203" strokeDasharray="1 5" strokeWidth="6" />
              <circle cx="220" cy="220" r="190" />
              <path d="M0 220H440M220 0V440" strokeDasharray="3 5" />
            </g>
            <g className="core-weave">
              {strands.map((path, index) => (
                <path key={index} d={path} opacity={0.32 + index / 95} />
              ))}
              <path className="core-trace" d={strands[0]} pathLength="100" />
            </g>
          </svg>
        ) : (
          <BrainFigure />
        )}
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
