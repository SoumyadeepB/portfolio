import { useEffect } from 'react'

// Lazy sections can mount after the browser has tried to follow the fragment.
export function useSectionAnchor(id) {
  useEffect(() => {
    if (location.hash === '#' + id && window.scrollY === 0) {
      document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
    }
  }, [id])
}
