import { SKILL_CATEGORIES } from './skills.data'

const points = SKILL_CATEGORIES.map((_, index) => {
  const angle = index * 2 * Math.PI / SKILL_CATEGORIES.length - Math.PI / 2
  return { x: 200 + 160 * Math.cos(angle), y: 152 + 116 * Math.sin(angle) }
})

function Tile({ x, y, size, children }) {
  const edge = size * .58
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
      <path d={`M${-size} 0v8l${size} ${edge} ${size} ${-edge}v-8`} fill="var(--bg-secondary)" />
      <path d={`M0 ${edge}v8`} />
      <path className="hub-face" d={`M0 ${-edge}L${size} 0 0 ${edge} ${-size} 0Z`} />
      {children}
    </g>
  )
}

export default function SkillHub({ active, onSelect }) {
  const category = SKILL_CATEGORIES[active]
  return (
    <figure className="skill-hub">
      <div className="hub-map">
        <svg viewBox="0 0 400 300" aria-hidden="true" stroke="currentColor" fill="none">
          <ellipse cx="200" cy="152" rx="160" ry="116" opacity=".24" strokeDasharray="1 5" />
          {points.map(({ x, y }, i) => (
            <g key={i} className={active === i ? 'hub-on' : undefined}>
              <path className="hub-route" pathLength="1" d={`M200 152L${x} ${y}`} />
              <g className="hub-tile">
                <Tile x={x} y={y} size={32}>
                  <text y="5" textAnchor="middle" stroke="none" fill="currentColor">0{i + 1}</text>
                </Tile>
              </g>
            </g>
          ))}
          <g className="hub-on">
            <Tile x={200} y={154} size={48} />
            <Tile x={200} y={145} size={48}>
              <path d="M-20 0 0-12 20 0 0 12Z" />
              <circle r="4" fill="currentColor" />
            </Tile>
          </g>
        </svg>
        {points.map(({ x, y }, i) => (
          <button key={i} type="button" aria-label={SKILL_CATEGORIES[i].title}
            aria-pressed={active === i}
            style={{ left: `${x / 4}%`, top: `${y / 3}%` }}
            onPointerEnter={() => onSelect(i)} onFocus={() => onSelect(i)} onClick={() => onSelect(i)} />
        ))}
      </div>
      <figcaption>
        <strong>{category.title}</strong>
        <span key={active}>{category.skills.slice(0, 3).join(' · ')}</span>
      </figcaption>
    </figure>
  )
}
