import { useState } from 'react'
import { Phone, Vault } from '@lucasmarkes/hairline/react'
import { DocumentLens, PatchPanel, VoiceSpectrum } from './ProjectDrawings'

const figures = {
  'rag-platform': DocumentLens,
  'agentic-erp': PatchPanel,
  'on-device-ml': Phone,
  'federated-learning': Vault,
  'voice-cloning': VoiceSpectrum,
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
