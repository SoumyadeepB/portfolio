import { useEffect, useState } from 'react'
import './careerLift.css'

const FLOOR_HEIGHT = 84

export function CareerLift({ roles, items }) {
  const [floor, setFloor] = useState(0)

  useEffect(() => {
    const list = roles.current
    let frame
    function measure() {
      frame = null
      const line = window.innerHeight * 0.45
      const bounds = list.getBoundingClientRect()
      if (bounds.top > window.innerHeight || bounds.bottom < 0) return
      let index = 0
      while (index + 1 < list.children.length &&
        bounds.top + list.children[index + 1].offsetTop <= line) index++
      setFloor(index)
    }
    function schedule() {
      frame ??= requestAnimationFrame(measure)
    }
    const observer = new ResizeObserver(schedule)
    observer.observe(list)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [roles])

  const bottom = items.length * FLOOR_HEIGHT
  return (
    <div className="career-lift" aria-hidden="true">
      <svg viewBox={`0 0 220 ${bottom + 42}`} fill="none" stroke="currentColor" strokeLinejoin="round">
        <path opacity=".45" d={`M62 65V${bottom} M109 42V${bottom - 23} M156 65V${bottom}`} />
        {items.map((item, i) => (
          <g key={item.company} transform={`translate(0 ${(i + 1) * FLOOR_HEIGHT})`}
            className={floor === i ? 'lift-stop selected' : 'lift-stop'}>
            <path d="M30 0 109 -35 188 0 109 35Z" fill="var(--bg-primary)" fillOpacity=".6" />
            <path d="M30 0v5l79 35 79-35V0M109 35v5" />
            <path d="M45 0 109 28 173 0" strokeDasharray="2 4" />
            <text x="196" y="5" stroke="none" fill="currentColor">{String(items.length - i).padStart(2, '0')}</text>
          </g>
        ))}
        <g className="lift-car" style={{ transform: `translateY(${floor * FLOOR_HEIGHT}px)` }}>
          <path d="M66 84V27L109 8 152 27V84L109 103Z" fill="var(--bg-primary)" />
          <path d="M66 27 109 46 152 27 109 8Z" fill="var(--accent-soft)" />
          <path d="M109 46V103L152 84V27Z" fill="currentColor" fillOpacity=".22" />
          <path d="M72 87V42L103 56V100M87.5 49V94" fill="var(--accent-soft)" />
          <path d="M81 39 94 45" strokeWidth="3" />
          <path d="M116 94V50L145 37V81Z" />
          <path d="M122 68l8-12 8 5m-16 8 8 5 8-12" strokeWidth="1.5" />
        </g>
      </svg>
      <span>{items[floor].company}</span>
    </div>
  )
}
