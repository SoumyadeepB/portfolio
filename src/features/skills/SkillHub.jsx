import { SKILL_CATEGORIES } from './skills.data'

const symbols = ['</>', '{ }', 'ML', 'log', 'API', 'PM', 'Aa']

export default function SkillHub({ active, onSelect }) {
  const category = SKILL_CATEGORIES[active]
  return (
    <figure className="skill-hub">
      <div className="skill-riffle">
        {SKILL_CATEGORIES.map((item, i) => {
          const distance = i - active
          const offset = i - (SKILL_CATEGORIES.length - 1) / 2
          const angle = offset * 18 + Math.sign(distance) * 6
          return (
            <button key={item.title} type="button" aria-label={item.title}
              aria-pressed={active === i}
              style={{
                '--angle': angle + 'deg',
                '--fold': offset * -15 + 'deg',
                zIndex: SKILL_CATEGORIES.length - Math.abs(distance),
              }}
              onPointerEnter={event => {
                if (event.pointerType === 'mouse') onSelect(i)
              }}
              onFocus={() => onSelect(i)} onClick={() => onSelect(i)}>
              <span>0{i + 1}</span>
              <svg viewBox="0 0 80 96" aria-hidden="true" fill="none" stroke="currentColor">
                <path d="M8 1H72M8 69H72M8 77H40M8 85H54" opacity=".55" />
                <circle cx="40" cy="35" r="26" strokeDasharray="2 3" />
                <text x="40" y="40" textAnchor="middle" fill="currentColor" stroke="none">{symbols[i]}</text>
              </svg>
            </button>
          )
        })}
      </div>
      <figcaption>
        <strong>{category.title}</strong>
        <span key={active}>{category.skills.slice(0, 3).join(' · ')}</span>
      </figcaption>
    </figure>
  )
}
