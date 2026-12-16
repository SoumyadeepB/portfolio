import { assetUrl } from '@/lib/assets'
import { Reveal } from '@/shared/ui/Reveal'
import { ArrowRightIcon } from '@/shared/ui/icons'

export function AchievementCard({ item, index, active, onSelect }) {
  const Wrapper = item.url ? 'a' : 'article'
  const linkProps = item.url
    ? { href: item.url, target: '_blank', rel: 'noopener noreferrer' }
    : {}

  return (
    <Reveal delay={index * 120} threshold={0.1} data-selected={active}
      onPointerEnter={event => { if (event.pointerType === 'mouse') onSelect(index) }}
      onPointerDown={() => onSelect(index)} onFocus={() => onSelect(index)}>
      <Wrapper {...linkProps} className="group block h-full overflow-hidden card-surface !p-0">
        {item.image ? (
          <div className="achievement-img-wrap">
            <img
              src={assetUrl(item.image)}
              alt={item.title}
              className="h-full w-full object-contain p-4 transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
          </div>
        ) : (
          <div className="achievement-img-wrap achievement-year">{item.year}</div>
        )}
        <div className="p-5">
          <h3 className="achievement-title">{item.title}</h3>
          {item.image && <span className="card-meta-upper">{item.year}</span>}
          <p className="achievement-desc">{item.description}</p>
          {item.url && (
            <span className="achievement-link">View details<ArrowRightIcon className="h-3 w-3" /></span>
          )}
        </div>
      </Wrapper>
    </Reveal>
  )
}
