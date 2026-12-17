import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { BookTitle } from '../intro/GreetingBook'
import { contents, pages } from './pages'
import './reader.css'

const narrow = window.matchMedia('(max-width: 800px)')
const stops = [{ name: 'Cover', page: -1 }, ...contents]
const number = n => String(n).padStart(2, '0')

function Landscape() {
  return (
    <svg className="reader-land" viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true">
      <path fill="currentColor" opacity=".22" d="M0 102 91 59 202 111 324 39 415 89 508 66 621 95 795 22 1000 106V200H0Z" />
      <path fill="currentColor" opacity=".36" d="M0 69Q125 73 266 123T580 99Q690 68 827 104T1000 80V200H0Z" />
      <path fill="currentColor" opacity=".6" d="M0 105Q99 82 285 144T607 127Q748 74 1000 134V200H0Z" />
      <path fill="currentColor" d="M0 111Q122 134 233 166T534 164Q748 142 831 160T1000 123V200H0Z" />
      {Array.from({ length: 45 }, (_, i) => {
        const x = i * 137 % 1000
        return <path key={i} transform={`translate(${x} 200) scale(${.35 + (i * 7 % 13) / 16})`}
          fill="currentColor" d="M-15 0 -7-20 -12-18 -5-38 -9-35 0-68 9-35 5-38 12-18 7-20 15 0Z" />
      })}
    </svg>
  )
}

function Leaf({ index, go, side }) {
  const page = pages[index]
  if (!page) return null
  return (
    <article className={`reader-page ${side}`} data-light={page.light}>
      <header>{page.name}<span>{number(index + 1)}</span></header>
      <div className="reader-copy" tabIndex={0}>
        <h2>{page.title}</h2>
        {page.contents ? contents.map(item => (
          <button className="contents-line" key={item.name} onClick={() => go(item.page)}>
            {item.name}<span>{number(item.page + 1)}</span>
          </button>
        )) : page.body}
      </div>
      <div className="reader-horizon"><Landscape /></div>
    </article>
  )
}

export default function BookReader({ onClose }) {
  const dialog = useRef(null)
  const touch = useRef(null)
  const paper = useRef(null)
  const leaf = useRef(null)
  const [single, setSingle] = useState(narrow.matches)
  const [position, setPosition] = useState(-1)
  const [previous, setPrevious] = useState(null)
  const step = single ? 1 : 2
  const start = position < 0 ? -1 : position - position % step
  const cover = start < 0
  const chapter = cover ? 'Cover' : pages[position].name
  const last = start + step >= pages.length
  const forward = previous < start

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let closed = false
    import('./paper').then(({ createPaper }) => {
      if (!closed) paper.current = createPaper()
    }).catch(() => { /* The DOM page turn remains available. */ })
    return () => {
      closed = true
      paper.current?.dispose()
      paper.current = null
    }
  }, [])

  useLayoutEffect(() => {
    if (previous == null || previous < 0 || !paper.current || !leaf.current) return
    return paper.current.turn(leaf.current, forward, single, () => setPrevious(null))
  }, [previous, start, forward, single])

  useEffect(() => {
    const element = dialog.current
    element.showModal()
    const resize = () => {
      setSingle(narrow.matches)
      setPrevious(null)
    }
    narrow.addEventListener('change', resize)
    return () => {
      narrow.removeEventListener('change', resize)
      element.close()
    }
  }, [])

  function go(target) {
    const next = Math.max(-1, Math.min(target, pages.length - 1))
    if (next === position) return
    if (dialog.current.querySelector('.reader-stage').contains(document.activeElement)) {
      dialog.current.focus({ preventScroll: true })
    }
    const animate = next >= 0 && Math.floor(next / step) !== start / step &&
      (!single || (!cover && paper.current)) && !matchMedia('(prefers-reduced-motion: reduce)').matches
    setPrevious(animate ? start : null)
    setPosition(next)
  }
  const advance = () => { if (!last) go(cover ? 0 : start + step) }
  const back = () => go(start - step)

  function keydown(event) {
    if (event.target.tagName === 'SELECT') return
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') event.preventDefault()
    if (event.key === 'ArrowRight') advance()
    if (event.key === 'ArrowLeft') back()
  }

  return createPortal(
    <dialog ref={dialog} className="reader" data-light={cover ? 'cover' : pages[position].light}
      aria-label="Portfolio book" onCancel={onClose} onKeyDown={keydown}>
      <div className="reader-bar">
        <select aria-label="Jump to chapter" value={chapter}
          onChange={e => go(stops[e.target.selectedIndex].page)}>
          {stops.map(item => <option key={item.name}>{item.name}</option>)}
        </select>
        <span className="reader-count" aria-live="polite">{cover ? 'Open book' : `${number(start + 1)}${single ? '' : ' – ' + number(start + 2)} / ${pages.length}`}</span>
        <button onClick={onClose}>Close book <span aria-hidden="true">×</span></button>
      </div>
      <div className="reader-stage"
        onTouchStart={e => { touch.current = e.touches[0] }}
        onTouchEnd={e => {
          if (!touch.current) return
          const dx = e.changedTouches[0].clientX - touch.current.clientX
          const dy = e.changedTouches[0].clientY - touch.current.clientY
          if (Math.abs(dx) > Math.max(50, Math.abs(dy) * 1.5)) dx < 0 ? advance() : back()
          touch.current = null
        }}>
        {cover ? (
          <button className="reader-cover" onClick={advance} aria-label="Open book"><BookTitle /></button>
        ) : (
          <div className={`reader-spread ${previous === -1 ? 'reader-opening' : ''} ${single && !paper.current ? 'mobile-arrival' : ''}`} key={start}>
            <Leaf index={start} side="left" go={go} />
            {!single && <Leaf index={start + 1} side="right" go={go} />}
            {previous !== null && previous >= 0 && (!single || !forward) && (
              <div className={`reader-still ${forward ? 'forward' : 'backward'}`} inert="" aria-hidden="true">
                <Leaf index={previous + (forward || single ? 0 : 1)} side={forward || single ? 'left' : 'right'} />
              </div>
            )}
            {previous !== null && (
              <div ref={leaf} className={`reader-turn ${forward ? 'forward' : 'backward'}`} aria-hidden="true" inert=""
                onAnimationEnd={e => { if (e.target === e.currentTarget) setPrevious(null) }}>
                {previous === -1 ? <div className="reader-jacket"><BookTitle /></div> :
                  <Leaf index={previous + (forward && !single ? 1 : 0)} side={forward && !single ? 'right' : 'left'} />}
                <Leaf index={start + (forward || single ? 0 : 1)} side={forward || single ? 'left' : 'right'} />
              </div>
            )}
          </div>
        )}
      </div>
      <div className="reader-controls">
        <button disabled={cover} onClick={back} aria-label="Previous page">←</button>
        <nav className="reader-dots" aria-label="Book chapters">
          {stops.map(({ name, page }) => (
            <button key={name} aria-label={name} title={name}
              aria-current={chapter === name ? 'location' : undefined}
              onClick={() => go(page)} />
          ))}
        </nav>
        <button disabled={last} onClick={advance} aria-label={cover ? 'Start reading' : 'Next page'}>→</button>
      </div>
    </dialog>, document.body)
}
