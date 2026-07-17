import { cx } from '@/lib/classNames'
import { Reveal } from './Reveal'

export function SectionHeader({ eyebrow, title, intro, introClassName, compact = false }) {
  return (
    <Reveal>
      <span className="section-eyebrow">{eyebrow}</span>
      <div className={cx('section-heading-row', compact && 'section-heading-row-single')}>
        <h2 className="section-title">{title}</h2>
        {intro && (
          <p className={cx('section-intro', introClassName)}>{intro}</p>
        )}
      </div>
    </Reveal>
  )
}
