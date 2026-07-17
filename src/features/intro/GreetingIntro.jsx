import { SITE } from '@/config/site'
import { useGreetingSequence } from './useGreetingSequence'

export default function GreetingIntro({ onComplete }) {
  const { finish, greeting, index, phase, total } = useGreetingSequence(onComplete)

  return (
    <div
      className={`greeting-intro greeting-intro-${phase}`}
      onPointerDown={finish}
      aria-hidden="true"
    >
      <div className="greeting-grid" />
      <div className="greeting-index font-mono">
        <span>SYS.INIT</span>
        <span>{String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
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
        <span>{SITE.name}</span>
        <span>Click · scroll · enter to skip</span>
      </div>
      <div className="greeting-signal" />
    </div>
  )
}
