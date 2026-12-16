import { useCallback, useEffect, useRef, useState } from 'react'
import { readStorage, writeStorage } from '@/lib/storage'
import {
  GREETINGS,
  INTRO_SKIP_KEYS,
  INTRO_STORAGE_KEY,
  INTRO_TIMING,
} from './intro.config'

export function useGreetingSequence(onComplete) {
  const [index, setIndex] = useState(0)
  const [phase, setPhase] = useState('cycling')
  const completedRef = useRef(false)
  const exitTimerRef = useRef(0)
  const returningRef = useRef(
    typeof window !== 'undefined' &&
      readStorage(window.sessionStorage, INTRO_STORAGE_KEY) === 'true',
  )

  const timing = returningRef.current ? INTRO_TIMING.returning : INTRO_TIMING.firstVisit

  const finish = useCallback(() => {
    if (completedRef.current) return
    completedRef.current = true
    writeStorage(window.sessionStorage, INTRO_STORAGE_KEY, 'true')
    setPhase('exiting')
    exitTimerRef.current = window.setTimeout(onComplete, INTRO_TIMING.exit)
  }, [onComplete])

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) {
      const timer = window.setTimeout(finish, INTRO_TIMING.reducedMotion)
      return () => window.clearTimeout(timer)
    }

    const firstTurn = timing.coverHold + timing.opening + timing.startDelay
    const timers = GREETINGS.slice(1).map((_, greetingIndex) =>
      window.setTimeout(
        () => setIndex(greetingIndex + 1),
        firstTurn + greetingIndex * timing.stepDuration,
      ),
    )
    const finishTimer = window.setTimeout(finish, firstTurn + (GREETINGS.length - 1) * timing.stepDuration)

    return () => {
      timers.forEach(window.clearTimeout)
      window.clearTimeout(finishTimer)
    }
  }, [finish, timing])

  useEffect(() => {
    const skip = (event) => {
      if (event.type === 'keydown' && !INTRO_SKIP_KEYS.includes(event.key)) return
      finish()
    }

    window.addEventListener('keydown', skip)
    window.addEventListener('wheel', skip, { passive: true })
    window.addEventListener('touchmove', skip, { passive: true })
    return () => {
      window.removeEventListener('keydown', skip)
      window.removeEventListener('wheel', skip)
      window.removeEventListener('touchmove', skip)
      window.clearTimeout(exitTimerRef.current)
    }
  }, [finish])

  return {
    finish,
    timing,
    index,
    phase,
  }
}
