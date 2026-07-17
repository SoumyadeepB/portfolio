import { NEURAL_LAYERS, NEURAL_NODES } from './hero.data'
import { useNeuralCoreMotion } from './useNeuralCoreMotion'

function layerStyle(layer) {
  return {
    '--layer-index': layer,
    '--layer-alpha': `${20 + layer * 6}%`,
    '--layer-x': `${(layer - 3.5) * 0.22}rem`,
    '--layer-y': `${(layer - 3.5) * -0.2}rem`,
    '--layer-x-open': `${(layer - 3.5) * 0.34}rem`,
    '--layer-y-open': `${(layer - 3.5) * -0.31}rem`,
  }
}

export default function NeuralMonolith() {
  const rootRef = useNeuralCoreMotion()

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
          {NEURAL_LAYERS.map((layer) => (
            <div className="core-layer" key={layer} style={layerStyle(layer)}>
              <span className="core-layer-edge" />
            </div>
          ))}
          <div className="core-spine" />
          <div className="core-pulse" />
        </div>

        <svg className="core-connections" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M17 24 L62 34 L77 16 M28 43 L48 62 L82 56 M16 74 L48 62 L69 82 L88 88 M62 34 L48 62" />
        </svg>

        {NEURAL_NODES.map(([x, y], index) => (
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
