import { assetUrl } from '@/lib/assets'
import { cx } from '@/lib/classNames'
import { Reveal } from '@/shared/ui/Reveal'

export function EducationTimeline({ items }) {
  return (
    <div className="relative mt-12">
      <div className="timeline-line" />
      {items.map((item, index) => {
        const left = index % 2 === 0
        return (
          <Reveal
            key={item.institution}
            className="relative mb-12 flex items-start md:mb-16"
            delay={index * 100}
            threshold={0.1}
          >
            <div className="timeline-dot" />
            <div className={cx(
              'ml-14 md:ml-0 md:w-[calc(50%-2rem)]',
              left ? 'md:mr-auto md:pr-4' : 'md:ml-auto md:pl-4',
            )}>
              <article className="card-surface p-5">
                <div className="flex items-start gap-4">
                  <img src={assetUrl(item.logo)} alt={item.institution} className="card-logo" loading="lazy" />
                  <div className="min-w-0">
                    <h3 className="card-heading !mt-0 !text-base md:!text-lg">{item.institution}</h3>
                    <p className="card-subtext">{item.degree}</p>
                    <p className="card-meta-upper mt-1">{item.period}</p>
                    <p className="card-courses">
                      <span className="card-courses-label">Key courses:</span>{' '}{item.courses}
                    </p>
                  </div>
                </div>
              </article>
            </div>
          </Reveal>
        )
      })}
    </div>
  )
}
