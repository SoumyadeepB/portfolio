import { GreetingBook } from './GreetingBook'
import { useGreetingSequence } from './useGreetingSequence'

export default function GreetingIntro({ onComplete }) {
  const { finish, index, phase, timing } = useGreetingSequence(onComplete)

  return (
    <div
      className={`greeting-intro greeting-intro-${phase}`}
      onPointerDown={finish}
      aria-hidden="true"
    >
      <GreetingBook index={index} timing={timing} />
      <div className="greeting-footer font-mono">
        <span>Click · scroll · enter to skip</span>
      </div>

    </div>
  )
}
