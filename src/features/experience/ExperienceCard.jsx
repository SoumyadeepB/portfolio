import { assetUrl } from '@/lib/assets'
import { formatDuration, formatPeriod } from '@/lib/date'
import { Reveal } from '@/shared/ui/Reveal'

export function ExperienceCard({ item, index }) {
  const limit = item.endDate ? item.highlights.length : 3
  const additional = item.highlights.slice(limit)
  return (
    <Reveal delay={index * 100} threshold={0.1}>
      <article className="card-surface">
        {!item.endDate && (
          <span className="card-badge"><span className="card-badge-dot" />Current</span>
        )}
        <div className="role-layout">
          <img src={assetUrl(item.logo)} alt={item.company} className="card-logo" loading="lazy" />
          <div className="min-w-0">
            <p className="card-meta-upper">{item.location}</p>
            <h3 className="card-heading">{item.company}</h3>
            <p className="card-subtext">{item.role}</p>
            <div className="card-date-row">
              <span>{formatPeriod(item.startDate, item.endDate)}</span>
              <span className="card-date-sep">·</span>
              <span>{formatDuration(item.startDate, item.endDate ?? undefined)}</span>
            </div>
          </div>
          <div className="role-highlights">
            <ul className="card-highlights">
              {item.highlights.slice(0, limit).map((highlight) => <li key={highlight}>{highlight}</li>)}
            </ul>
            {additional.length > 0 && (
              <details>
                <summary>
                  <span>Show {additional.length} more highlights</span>
                  <span>Show fewer highlights</span>
                </summary>
                <ul className="card-highlights">
                  {additional.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
              </details>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  )
}
