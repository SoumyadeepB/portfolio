import { useEffect, useRef } from 'react'

export function useNeuralCoreMotion() {
  const rootRef = useRef(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return undefined

    const visibilityObserver = typeof IntersectionObserver === 'undefined'
      ? null
      : new IntersectionObserver(
        ([entry]) => root.classList.toggle('core-active', entry.isIntersecting),
        { threshold: 0.08 },
      )

    if (visibilityObserver) visibilityObserver.observe(root)
    else root.classList.add('core-active')

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return () => visibilityObserver?.disconnect()
    }

    let frame = 0
    const updateTransform = (event) => {
      if (frame) cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const rect = root.getBoundingClientRect()
        const x = (event.clientX - rect.left) / rect.width - 0.5
        const y = (event.clientY - rect.top) / rect.height - 0.5
        root.style.setProperty('--core-rx', `${y * -8}deg`)
        root.style.setProperty('--core-ry', `${x * 11}deg`)
        root.style.setProperty('--core-x', `${x * 14}px`)
        root.style.setProperty('--core-y', `${y * 10}px`)
      })
    }
    const resetTransform = () => {
      root.style.setProperty('--core-rx', '0deg')
      root.style.setProperty('--core-ry', '0deg')
      root.style.setProperty('--core-x', '0px')
      root.style.setProperty('--core-y', '0px')
    }

    root.addEventListener('pointermove', updateTransform)
    root.addEventListener('pointerleave', resetTransform)
    return () => {
      if (frame) cancelAnimationFrame(frame)
      visibilityObserver?.disconnect()
      root.removeEventListener('pointermove', updateTransform)
      root.removeEventListener('pointerleave', resetTransform)
    }
  }, [])

  return rootRef
}
