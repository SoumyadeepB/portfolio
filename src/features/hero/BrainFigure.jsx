// One hemisphere, reflected around the central fissure.
const outline = 'M214 90 C215 49 184 36 155 55 C127 50 104 69 100 91 C71 97 56 124 61 149 C37 168 33 197 44 219 C27 248 40 280 59 292 C54 321 77 347 103 348 C116 375 144 387 169 379 C194 389 215 366 214 341 C209 281 218 259 212 219 C208 184 219 149 214 90 Z'

const folds = [
  'M179 75 C154 71 131 87 129 111 S105 136 89 134',
  'M188 108 C182 88 155 102 156 130 S132 176 103 166 Q77 158 69 188',
  'M186 140 C196 165 163 179 175 201 S184 243 159 255 S139 281 151 297',
  'M69 224 C69 197 95 190 119 198 S146 224 121 231 S91 251 103 269',
  'M67 256 C63 286 96 301 118 293',
  'M94 317 C120 331 143 312 165 332 Q182 347 166 356',
  'M187 314 C164 296 176 274 190 269',
]
const terminals = [[179,75],[186,140],[69,224],[103,269],[166,356],[190,269]]

function Hemisphere({ mirrored }) {
  return (
    <g transform={mirrored ? 'translate(440 0) scale(-1 1)' : undefined}>
      <path d={outline} fill="var(--bg-card)" />
      <g clipPath="url(#cortex-boundary)">
        {Array.from({ length: 14 }, (_, i) => (
          <path key={i} d={outline} strokeWidth={42 - i * 3} stroke={i % 2 ? 'var(--bg-card)' : 'var(--core-line)'}
            fill="none" className="brain-contour" />
        ))}
        {folds.map((d, i) => (
          <g key={d} className="brain-fold">
            <path d={d} stroke="var(--bg-card)" strokeWidth="31" />
            {[27, 25, 19, 17, 11, 9, 3].map((width, j) => (
              <path key={width} d={d} strokeWidth={width} stroke={j % 2 ? 'var(--bg-card)' : 'currentColor'} />
            ))}
            <path d={d} className="brain-signal" pathLength="100"
              style={{ animationDelay: `-${i * 1.27 + (mirrored ? 2.4 : 0)}s` }} />
          </g>
        ))}
      </g>
      <path d={outline} strokeWidth="1.5" />
      {terminals.map(([x, y]) => (
        <g key={x + '-' + y} transform={`translate(${x} ${y})`}>
          <circle r="5" fill="var(--bg-card)" />
          <circle r="2" fill="currentColor" stroke="none" />
        </g>
      ))}
    </g>
  )
}

export default function BrainFigure() {
  return (
    <svg className="brain-figure" viewBox="0 0 440 440" fill="none" stroke="currentColor" strokeLinecap="round">
      <defs><clipPath id="cortex-boundary"><path d={outline} /></clipPath></defs>
      <g className="core-guides">
        <circle cx="220" cy="220" r="209" strokeDasharray="1 6" strokeWidth="4" />
        <path d="M0 220H440M220 0V440" strokeDasharray="2 6" />
      </g>
      <path d="M200 179H240 M200 202H240 M200 225H240 M200 248H240" />
      <Hemisphere />
      <Hemisphere mirrored />
    </svg>
  )
}
