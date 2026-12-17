// Engraved figures for the lower margin. Both leaves meet at the same signal bus.
const plates = {
  Introduction: ['wave', 'matrix'],
  Projects: ['stack', 'spectrum'],
  Experience: ['router', 'chip'],
  Education: ['matrix', 'stack'],
  Skills: ['chip', 'wave'],
  Awards: ['spectrum', 'router'],
  Contact: ['wave'],
}

const projectPlates = {
  'agentic-erp': ['router', 'chip'],
  'on-device-ml': ['matrix', 'chip'],
  'federated-learning': ['stack', 'router'],
  'voice-cloning': ['wave', 'spectrum'],
}

const series = (length, draw) => Array.from({ length }, (_, i) => draw(i)).join(' ')
const matrix = series(49, i => {
  const x = i % 7 * 10 - 33
  const y = Math.floor(i / 7) * 10 - 33
  const s = 2 + (i * 17 % 5)
  return `M${x} ${y}h${s}v${s}h-${s}Z`
})

function Instrument({ kind }) {
  switch (kind) {
    case 'stack':
      return [20, 0, -20].map(y => <path key={y} transform={`translate(0 ${y})`}
        fill="var(--paper)" d="M-39 0 0-18 39 0 0 18Z M-39 0v5L0 23 39 5V0M0 18v5" />)
    case 'router':
      return <>
        <path d="M-40 0H40M-40 0C-5 0-15-28 29-28M-40 0C-5 0-15 28 29 28" />
        {[-28, 0, 28].map(y => <circle key={y} cx={y ? 29 : 40} cy={y} r="5" fill="var(--paper)" />)}
      </>
    case 'matrix':
      return <path d={matrix} fill="currentColor" stroke="none" />
    case 'chip':
      return <>
        <rect x="-29" y="-29" width="58" height="58" rx="4" />
        <rect x="-18" y="-18" width="36" height="36" fill="currentColor" fillOpacity=".15" />
        {[0, 90, 180, 270].map(angle => <path key={angle} transform={`rotate(${angle})`}
          d={series(7, i => `M${i * 7 - 21} -29v-10`)} />)}
      </>
    case 'spectrum':
      return <path strokeWidth="3" d={series(19, i => {
        const h = 5 + 30 * Math.sin(i * .35) ** 2 * (.6 + .4 * Math.cos(i * 2))
        return `M${i * 4 - 36} -${h}v${2 * h}`
      })} />
    default:
      return <path d={series(14, i => `M-42 0C-8 ${-90 + i * 6} 8 ${90 - i * 6} 42 0`)} />
  }
}

export function SignalEmblem() {
  return (
    <svg viewBox="-60 -40 120 80" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
      <circle r="35" strokeDasharray="1 3" />
      <circle r="31" />
      <Instrument kind="wave" />
      <path d="M-57 0H-42M42 0H57" />
    </svg>
  )
}

export function SignalPlate({ chapter, index, project }) {
  const pair = projectPlates[project] ?? plates[chapter]
  const kind = pair[index % pair.length]
  const phase = Math.floor(index / 2) * .84
  const lines = series(23, i => {
    const p = i / 22
    const a = Math.round(88 * Math.sin(phase + p * 3.3))
    const b = Math.round(87 * Math.cos(phase + p * 3.8))
    const y = Math.round(78 + (p - .5) * 14)
    return `M0 ${y}C100 ${y} 115 ${78 + a} 205 78 M295 78C380 ${78 + b} 385 ${y} 500 ${y}`
  })
  return (
    <div className="signal-plate" aria-hidden="true">
      <svg viewBox="0 0 500 156" fill="none" stroke="currentColor" preserveAspectRatio="none">
        <path opacity=".35" strokeDasharray="2 5" d="M0 78H500M250 8V148M24 22H476M24 134H476" />
        <path opacity=".6" d="M20 22h8m-4-4v8M472 22h8m-4-4v8M20 134h8m-4-4v8M472 134h8m-4-4v8" />
        <g transform={index % 2 ? 'translate(500 0) scale(-1 1)' : undefined}>
          <path d={lines} opacity=".53" strokeWidth=".8" />
          <path className="signal-trace" pathLength="1" d="M0 78H205M295 78H500" />
        </g>
      </svg>
      <svg className="signal-instrument" viewBox="-56 -56 112 112" fill="none" stroke="currentColor" strokeWidth="1.35">
        <circle r="51" opacity=".6" strokeDasharray="1 4" />
        <Instrument kind={kind} />
      </svg>
    </div>
  )
}
