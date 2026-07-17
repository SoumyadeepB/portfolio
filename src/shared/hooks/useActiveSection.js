import { useEffect, useState } from 'react'

export function useActiveSection(items, initialId = 'hero') {
  const [activeId, setActiveId] = useState(initialId)

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined

    const observed = new Set()
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActiveId(visible.target.id)
      },
      { rootMargin: '-18% 0px -64% 0px', threshold: [0, 0.1, 0.35] },
    )

    const observeAvailableSections = () => {
      items.forEach(({ href }) => {
        const element = document.querySelector(href)
        if (element && !observed.has(element)) {
          observed.add(element)
          sectionObserver.observe(element)
        }
      })
    }

    observeAvailableSections()
    const domObserver = typeof MutationObserver === 'undefined'
      ? null
      : new MutationObserver(observeAvailableSections)
    domObserver?.observe(document.body, { childList: true, subtree: true })

    return () => {
      domObserver?.disconnect()
      sectionObserver.disconnect()
    }
  }, [items])

  return activeId
}
