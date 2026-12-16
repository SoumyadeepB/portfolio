import { useId, useState } from 'react'
import './projectDrawings.css'

const rows = [106, 163, 140, 175, 98, 151, 124, 161, 89]

function follow(event) {
  const svg = event.currentTarget
  const box = svg.getBoundingClientRect()
  const x = (event.clientX - box.left) / box.width
  const y = (event.clientY - box.top) / box.height
  const spectrum = svg.classList.contains('spectrum')
  svg.style.setProperty('--dx', `${(x - .5) * (spectrum ? 270 : 148)}px`)
  svg.style.setProperty('--dy', `${spectrum ? 0 : (y - .5) * 118}px`)
  svg.classList.add('tracking')
}

function release(event) {
  event.currentTarget.classList.remove('tracking')
}

const tracking = { onPointerEnter: follow, onPointerMove: follow, onPointerLeave: release, onPointerCancel: release }

export function DocumentLens() {
  const clip = useId()
  return (
    <svg className="drawing document-lens" viewBox="0 0 400 320" {...tracking}>
      <defs>
        <clipPath id={clip}><circle className="scanner" cx="200" cy="160" r="50" /></clipPath>
      </defs>
      <g transform="rotate(-9 200 160)">
        {[18, 9, 0].map(offset => (
          <rect key={offset} x={81 - offset} y={42 + offset} width="223" height="224" rx="8" />
        ))}
        <path d="M105 69h34 M260 69h18 M105 84h174" />
        {rows.map((length, i) => (
          <path key={i} d={`M105 ${103 + 16 * i}h${length}`} />
        ))}
      </g>
      <g clipPath={`url(#${clip})`}>
        <g transform="rotate(-9 200 160)">
          <rect x="68" y="25" width="250" height="266" />
          {rows.map((length, i) => (
            <g key={i} transform={`translate(90 ${82 + 21 * i})`}>
              <path d={`M0 0h${length * 1.28}`} strokeWidth="2" />
              {i % 2 === 0 && <rect className="match" x={25 + 9 * i} y="-6" width="52" height="12" rx="2" />}
            </g>
          ))}
        </g>
      </g>
      <g className="scanner">
        <path d="M239 199l53 53" strokeWidth="7" />
        <rect x="255" y="152" width="88" height="16" rx="8" transform="rotate(45 200 160)" />
        <circle cx="200" cy="160" r="55" fill="none" strokeWidth="3" />
        <circle cx="200" cy="160" r="50" fill="none" />
        <path d="M161 152q5-23 30-31" fill="none" />
      </g>
    </svg>
  )
}

const ports = [72, 136, 200, 264, 328]
const sockets = [65, 119, 173, 227, 281, 335]
const destinations = [1, 4, 0, 5, 2]

export function PatchPanel() {
  const [active, setActive] = useState(null)
  function select(event) {
    const box = event.currentTarget.getBoundingClientRect()
    const x = 400 * (event.clientX - box.left) / box.width
    setActive(Math.max(0, Math.min(4, Math.round((x - ports[0]) / 64))))
  }
  return (
    <svg className="drawing patch-panel" viewBox="0 0 400 320"
      onPointerEnter={select} onPointerMove={select} onPointerDown={select} onPointerLeave={() => setActive(null)}
      onPointerCancel={() => setActive(null)}>
      {[69, 218].map(y => (
        <g key={y} transform={`translate(0 ${y})`}>
          <rect x="31" y="-21" width="338" height="59" rx="7" />
          <rect x="31" y="-31" width="338" height="59" rx="7" />
          {(y === 69 ? ports : sockets).map(x => (
            <g key={x}>
              <circle cx={x} r="15" /><circle cx={x} r="10" />
              <circle cx={x} r="5" fill="currentColor" />
            </g>
          ))}
        </g>
      ))}
      {ports.map((x, i) => {
        const end = sockets[destinations[i]]
        const reconnected = sockets[3]
        const path = (to, bend) => `M${x} 69 C${x} ${bend} ${to} ${bend + 60} ${to} 218`
        return (
          <g key={x} className={`cable ${active === i ? 'patched' : ''}`}
            style={{ '--rest': `path("${path(end, 207)}")`, '--connected': `path("${path(reconnected, 116)}")`,
              '--shift': `${reconnected - end}px`, animationDelay: `${-i * 2}s` }}>
            <path d={path(end, 207)} strokeWidth="10" />
            <path d={path(end, 207)} strokeWidth="6" stroke="var(--bg-card)" />
            <circle cx={x} cy="69" r="7" /><circle className="plug" cx={end} cy="218" r="7" />
          </g>
        )
      })}
    </svg>
  )
}

// Synthetic harmonics for an illustrative dot matrix, without audio capture.
export function VoiceSpectrum() {
  const mask = useId()
  const dots = useId()
  return (
    <svg className="drawing spectrum" viewBox="0 0 400 320" {...tracking}>
      <defs>
        <pattern id={dots} width="9" height="9" patternUnits="userSpaceOnUse">
          <circle cx="4.5" cy="4.5" r="3" fill="white" stroke="none" />
        </pattern>
        <mask id={mask}><rect width="400" height="320" fill={`url(#${dots})`} stroke="none" /></mask>
      </defs>
      <rect x="31" y="57" width="338" height="206" rx="12" />
      <g mask={`url(#${mask})`} stroke="none">
        <rect x="45" y="72" width="306" height="180" fill="currentColor" opacity=".13" />
        {Array.from({ length: 34 }, (_, i) => {
          const height = 20 + Math.sin(Math.PI * i / 34) * (90 + 43 * Math.sin(i * .69))
          return <rect className="frequency" key={i} x={45 + i * 9} y={252 - height}
            width="9" height={height} fill="currentColor" style={{ animationDelay: `${-i * .13}s` }} />
        })}
        <rect className="scanner" x="186" y="72" width="28" height="180" fill="var(--text-primary)" />
      </g>
    </svg>
  )
}
