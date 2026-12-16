import { cx } from '@/lib/classNames'
import { useInView } from '@/shared/hooks/useInView'
import { isColoredSkillIcon, SKILL_ICONS } from './skills.data'

export function SkillCard({ category, index, active, onSelect }) {
  const [ref, visible] = useInView({ threshold: 0.1 })

  return (
    <div
      ref={ref}
      data-active={active}
      onPointerEnter={event => {
        if (event.pointerType === 'mouse') onSelect(index)
      }}
      className={cx('fade-in h-full', visible && 'visible')}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <article className="card-surface h-full p-5">
        <h3 className="skill-cat-title"><button type="button" onClick={() => onSelect(index)} aria-pressed={active}>
          <span className="skill-number">0{index + 1}</span>{category.title}
        </button></h3>
        <div className="flex flex-wrap gap-2">
          {category.skills.map((skill, skillIndex) => {
            const icon = SKILL_ICONS[skill]
            return (
              <span
                key={skill}
                className={cx('skill-tag skill-tag-stagger', visible && 'skill-tag-visible')}
                style={{ transitionDelay: visible ? `${index * 80 + skillIndex * 35}ms` : '0ms' }}
              >
                {icon && (
                  <img
                    src={icon}
                    alt=""
                    className={cx('skill-icon', isColoredSkillIcon(icon) && 'skill-icon-color')}
                    loading="lazy"
                  />
                )}
                {skill}
              </span>
            )
          })}
        </div>
      </article>
    </div>
  )
}
