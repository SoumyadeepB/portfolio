import { useRef } from 'react'

// Capture on the stable stage: the spread underneath remounts during a turn.
export function usePageDrag({ start, step, last, busy, paper, begin, go }) {
  const pointer = useRef(null)

  function down(event) {
    if (busy || start < 0 || !event.isPrimary || event.button !== 0 ||
        event.target.closest('a, button, select, input')) return
    const spread = event.target.closest('.reader-spread')
    if (!spread) return
    const bounds = spread.getBoundingClientRect()
    const x = event.clientX - bounds.left
    const edge = Math.min(80, bounds.width * .17)
    if (event.pointerType === 'mouse' && x > edge && x < bounds.width - edge &&
        event.target.closest('.reader-copy')) return

    pointer.current = {
      id: event.pointerId, x: event.clientX, y: event.clientY,
      lastX: event.clientX, time: event.timeStamp, velocity: 0,
      distance: bounds.width * (step === 1 ? .86 : .73),
      origin: start, step, last, progress: 0,
    }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function move(event) {
    const drag = pointer.current
    if (!drag || event.pointerId !== drag.id) return
    const dx = drag.x - event.clientX
    if (!drag.direction) {
      if (Math.abs(dx) < 8) return
      if (Math.abs(dx) < Math.abs(event.clientY - drag.y)) {
        pointer.current = null
        return
      }
      drag.direction = Math.sign(dx)
      if (drag.direction > 0 && drag.last) {
        pointer.current = null
        return
      }
      drag.target = drag.origin + drag.direction * drag.step
      drag.live = drag.target >= 0 && Boolean(paper.current) && !matchMedia('(prefers-reduced-motion: reduce)').matches
      if (drag.live) begin(drag)
    }
    const dt = Math.max(1, event.timeStamp - drag.time)
    drag.velocity = (drag.lastX - event.clientX) * drag.direction / dt
    drag.lastX = event.clientX
    drag.time = event.timeStamp
    drag.progress = Math.max(0, Math.min(1, dx * drag.direction / drag.distance))
    drag.update?.()
  }

  function release(event) {
    const drag = pointer.current
    if (!drag || drag.id !== event.pointerId) return
    pointer.current = null
    if (!drag.direction) return
    const velocity = event.timeStamp - drag.time < 100 ? drag.velocity : 0
    const flick = velocity > .55 && drag.progress * drag.distance > 35
    drag.commit = event.type === 'pointerup' && (flick || (drag.progress >= .4 && velocity > -.55))
    if (drag.live) drag.release?.()
    else if (drag.commit) go(drag.target)
  }

  return {
    onPointerDown: down, onPointerMove: move, onPointerUp: release,
    onPointerCancel: release, onLostPointerCapture: release,
  }
}
