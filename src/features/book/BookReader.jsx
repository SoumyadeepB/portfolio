import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { BookTitle } from '../intro/GreetingBook'
import { contents, pages } from './pages'
import { SignalEmblem, SignalPlate } from './SignalPlate'
import { usePageDrag } from './usePageDrag'
import './reader.css'

const narrow = window.matchMedia('(max-width: 800px)')
const stops = [{ name: 'Cover', page: -1 }, ...contents]
const number = n => String(n).padStart(2, '0')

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
      <SignalPlate chapter={page.name} project={page.project} index={index} />
    </article>
  )
}

export default function BookReader({ onClose }) {
  const dialog = useRef(null)
  const [drag, setDrag] = useState(null)
  const paper = useRef(null)
  const leaf = useRef(null)
  const [single, setSingle] = useState(narrow.matches)
  const [position, setPosition] = useState(-1)
  const [previous, setPrevious] = useState(null)
  const step = single ? 1 : 2
  const current = position < 0 ? -1 : position - position % step
  const start = drag?.target ?? current
  const cover = start < 0
  const chapter = cover ? 'Cover' : pages[position].name
  const last = current + step >= pages.length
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
    return paper.current.turn(leaf.current, forward, single, () => {
      if (drag?.commit) setPosition(drag.target)
      setDrag(null)
      setPrevious(null)
    }, drag)
  }, [previous, start, forward, single, drag])

  useEffect(() => {
    const element = dialog.current
    element.showModal()
    const resize = () => {
      setDrag(null)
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
    if (drag || next === position) return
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

  const gestures = usePageDrag({
    start, step, last, paper, go, busy: previous !== null,
    begin: gesture => {
      setPrevious(start)
      setDrag(gesture)
    },
  })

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
        <span className="reader-count" aria-live="polite">{cover ? 'Open book' : `${number(current + 1)}${single ? '' : ' – ' + number(current + 2)} / ${pages.length}`}</span>
        <button onClick={onClose}>Close book <span aria-hidden="true">×</span></button>
      </div>
      <div className="reader-stage" {...gestures} data-dragging={Boolean(drag)}>
        {cover ? (
          <button className="reader-cover" onClick={advance} aria-label="Open book"><BookTitle emblem={<SignalEmblem />} /></button>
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
                {previous === -1 ? <div className="reader-jacket"><BookTitle emblem={<SignalEmblem />} /></div> :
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
