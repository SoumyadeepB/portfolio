import { useCallback, useEffect, useRef, useState } from 'react'

const GREETINGS = [
  { word: 'Hello', language: 'English' },
  { word: 'নমস্কার', language: 'Bengali' },
  { word: 'Hallo', language: 'German' },
  { word: 'Bonjour', language: 'French' },
  { word: 'नमस्ते', language: 'Hindi' },
  { word: 'こんにちは', language: 'Japanese' },
  { word: 'Hola', language: 'Spanish' },
]

const INTRO_TIMING = {
  firstVisit: { startDelay: 650, stepDuration: 560, finishAt: 4200 },
  returning: { startDelay: 420, stepDuration: 400, finishAt: 3200 },
}

export default function GreetingIntro({ onComplete }) {
  const [index, setIndex] = useState(0)
  const [phase, setPhase] = useState('cycling')
  const completedRef = useRef(false)
  const returningRef = useRef(sessionStorage.getItem('portfolio-intro-seen') === 'true')

  const finish = useCallback(() => {
    if (completedRef.current) return
    completedRef.current = true
    sessionStorage.setItem('portfolio-intro-seen', 'true')
    setPhase('exiting')
    window.setTimeout(onComplete, 620)
  }, [onComplete])

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduceMotion) {
      setIndex(0)
      const reducedTimer = window.setTimeout(finish, 450)
      return () => window.clearTimeout(reducedTimer)
    }

    const timing = returningRef.current
      ? INTRO_TIMING.returning
      : INTRO_TIMING.firstVisit
    const timers = GREETINGS.slice(1).map((_, greetingIndex) =>
      window.setTimeout(
        () => setIndex(greetingIndex + 1),
        timing.startDelay + greetingIndex * timing.stepDuration,
      ),
    )
    const finishTimer = window.setTimeout(finish, timing.finishAt)

    return () => {
      timers.forEach(window.clearTimeout)
      window.clearTimeout(finishTimer)
    }
  }, [finish])

  useEffect(() => {
    const skip = (event) => {
      if (
        event.type === 'keydown' &&
        !['Enter', 'Escape', ' ', 'ArrowDown'].includes(event.key)
      ) return
      finish()
    }

    window.addEventListener('keydown', skip)
    window.addEventListener('wheel', skip, { passive: true })
    window.addEventListener('touchmove', skip, { passive: true })

    return () => {
      window.removeEventListener('keydown', skip)
      window.removeEventListener('wheel', skip)
      window.removeEventListener('touchmove', skip)
    }
  }, [finish])

  const greeting = GREETINGS[index]

  return (
    <div
      className={`greeting-intro greeting-intro-${phase}`}
      onPointerDown={finish}
      aria-hidden="true"
    >
      <div className="greeting-grid" />
      <div className="greeting-index font-mono">
        <span>SYS.INIT</span>
        <span>{String(index + 1).padStart(2, '0')} / {String(GREETINGS.length).padStart(2, '0')}</span>
      </div>

      <div className="greeting-stage">
        <p className="greeting-language font-mono" key={`${greeting.language}-label`}>
          {greeting.language}
        </p>
        <div className="greeting-word-mask">
          <p className="greeting-word" key={greeting.word}>{greeting.word}</p>
        </div>
      </div>

      <div className="greeting-footer font-mono">
        <span>Soumyadeep Bhattacharjee</span>
        <span>Click · scroll · enter to skip</span>
      </div>
      <div className="greeting-signal" />
    </div>
  )
}
