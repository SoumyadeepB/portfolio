import { ACHIEVEMENTS } from './achievements.data'
import './awardArchive.css'

export function AwardArchive({ active, onSelect }) {
  return (
    <div className="award-archive">
      <svg viewBox="0 0 248 216" fill="var(--bg-card)" stroke="currentColor" strokeLinejoin="round" aria-hidden="true">
        <clipPath id="drawer-opening"><rect x="-42" width="156" height="64" /></clipPath>
        <path d="M46 32 106 5H228L168 32Z" />
        <path d="M168 32 228 5V155L168 182Z" />
        <path d="M168 32 228 5V155L168 182Z" fill="var(--accent-soft)" />
        <path d="M46 32H168V182H46Z" />
        {ACHIEVEMENTS.map((item, i) => (
          <g key={item.year} transform={`translate(50 ${36 + i * 48})`}>
            <rect width="114" height="44" fill="var(--accent-soft)" />
            <g clipPath="url(#drawer-opening)">
              <g className="archive-tray" data-open={i === active}>
                <path d="M0 0 42-19H156L114 0Z" fill="var(--bg-secondary)" />
                {[0, 1, 2].map(n => (
                  <path key={n} transform={`translate(${n * 11} ${-n * 5})`}
                    d="M6 0V-5H22L26-9H56L60-5H106V0Z" />
                ))}
                <path d="M114 0 156-19V25L114 44Z" />
                <path d="M114 0 156-19V25L114 44Z" fill="var(--accent-soft)" />
                <rect width="114" height="44" />
                <rect x="31" y="13" width="52" height="20" rx="2" fill="var(--accent-soft)" />
                <text x="57" y="27" textAnchor="middle" stroke="none" fill="currentColor">{item.year}</text>
                <path d="M42 36v3h30v-3" strokeWidth="2" />
              </g>
            </g>
          </g>
        )).reverse()}
      </svg>
      {ACHIEVEMENTS.map((item, i) => (
        <button key={item.year} type="button" aria-label={item.title} aria-pressed={active === i}
          style={{ top: `${(36 + i * 48) / 2.16}%` }}
          onPointerEnter={e => { if (e.pointerType === 'mouse') onSelect(i) }}
          onFocus={() => onSelect(i)} onClick={() => onSelect(i)} />
      ))}
    </div>
  )
}
