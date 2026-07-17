import { useCallback, useState } from 'react'

export function useProjectBrowser(projects) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [focused, setFocused] = useState(false)

  const move = useCallback((direction) => {
    setActiveIndex((current) =>
      Math.max(0, Math.min(projects.length - 1, current + direction)),
    )
  }, [projects.length])

  const handleKeyDown = useCallback((event) => {
    if (event.key === 'ArrowUp' || event.key === 'k') {
      event.preventDefault()
      move(-1)
    } else if (event.key === 'ArrowDown' || event.key === 'j') {
      event.preventDefault()
      move(1)
    }
  }, [move])

  return {
    activeIndex,
    focused,
    handleKeyDown,
    project: projects[activeIndex],
    select: setActiveIndex,
    setFocused,
  }
}
