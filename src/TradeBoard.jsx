import { useEffect, useRef, useState } from 'react'
import { EXAMPLES, cover, film, keepMotion, wantsStill } from './examples.js'
import { Board } from './flap-board.js'
import { STAND_PRICE } from './plans.js'

const COLS = 13
const small = () => matchMedia('(max-width: 760px)').matches

// The board names a trade and the screen under it plays that trade's example site. When a film ends the next one slides
// in from the edge of the screen and the board turns over.
export default function TradeBoard() {
  const canvas = useRef(null)
  const screen = useRef(null)
  const board = useRef(null)
  const run = useRef(null)
  const [at, setAt] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [hash, setHash] = useState('')

  useEffect(() => {
    const cv = canvas.current
    const box = cv.parentNode
    const [a, b] = screen.current.querySelectorAll('video')
    let front = a
    let back = b
    let i = 0
    let inView = true
    let on = false
    let gone = false
    const gap = () => (small() ? 3 : Math.max(4, box.clientWidth / 130))
    const B = Board(cv, { cols: COLS, rows: 1, font: (p) => `500 ${p}px "Archivo Board", "Arial Narrow", sans-serif`, gap, wide: () => box.clientWidth, cell: () => (box.clientWidth - (COLS - 1) * gap()) / COLS })
    board.current = B
    const say = (now) => { B.set(0, EXAMPLES[i].verb, now); setAt(i) }

    // the next film loads quietly while this one plays, and only shows once it is running
    const queue = (n) => {
      if (back.dataset.n === String(n)) return
      back.dataset.n = n
      back.preload = 'auto'
      back.src = film(EXAMPLES[n].key, 'desk')
    }
    const load = (n) => {
      queue(n)
      back.onplaying = () => {
        if (gone) return
        back.onplaying = null
        front.classList.remove('on')
        front.classList.add('under')
        back.classList.remove('under')
        back.classList.add('on')
        const old = front
        front = back
        back = old
        const next = (n + 1) % EXAMPLES.length
        front.onended = () => load(next)
        if (n !== i) { i = n; say() }
        if (!on || !inView) front.pause()
        else setTimeout(() => { if (!gone && on) queue(next) }, 1500)
      }
      back.play().catch(() => {})
    }
    const live = () => {
      if (!on || !inView || document.hidden) { front.pause(); return }
      if (front.src && !front.ended) front.play().catch(() => {})
      else load(front.src ? (i + 1) % EXAMPLES.length : i)
    }
    run.current = (go) => { on = go; setPlaying(go); live() }

    const seen = new IntersectionObserver(([e]) => { inView = e.isIntersecting; live() }, { threshold: 0.15 })
    seen.observe(screen.current)
    document.addEventListener('visibilitychange', live)
    let wide = box.clientWidth
    const fit = () => { if (box.clientWidth === wide) return; wide = box.clientWidth; B.fit(); B.set(0, EXAMPLES[i].verb, true) }
    const sized = new ResizeObserver(fit) // also catches the box getting its first width
    sized.observe(box)

    const still = wantsStill()
    if (location.hash.includes('motion')) setHash('#motion')
    document.fonts.load('500 60px "Archivo Board"', 'ABC').catch(() => {}).then(() => {
      if (gone) return
      B.fit()
      say(still)
      if (!still) run.current(true)
    })
    return () => { gone = true; seen.disconnect(); document.removeEventListener('visibilitychange', live); sized.disconnect(); front.pause(); back.pause() }
  }, [])

  const toggle = () => { if (!playing) keepMotion(); run.current(!playing) }
  const now = EXAMPLES[at]
  return (
    <div className="hm-board">
      <p className="line"><span>I build websites for people who</span><a href={now.href + hash}>Open this one</a></p>
      <div className="flaps"><canvas ref={canvas} aria-hidden="true" /></div>
      <div className="screen" ref={screen}>
        <a href={now.href + hash} aria-label={`Open the example website: ${now.trade}, ${now.name}`}>
          <img src={cover(EXAMPLES[0].key, 'desk')} width="1100" height="688" alt="" fetchPriority="high" />
          <video muted playsInline preload="none" tabIndex={-1} aria-hidden="true" />
          <video muted playsInline preload="none" tabIndex={-1} aria-hidden="true" />
        </a>
        <button type="button" className={playing ? 'pp on' : 'pp'} onClick={toggle} aria-label={playing ? 'Pause the films' : 'Play the films'}>
          <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">{playing ? <path d="M5 3h3.5v14H5zM11.5 3H15v14h-3.5z" /> : <path d="M5 2.5v15l12-7.5z" />}</svg>
        </button>
      </div>
      <p className="plan">Animated sites like this are the Stand Out plan, {STAND_PRICE}. <a href="#simple">See simple ones</a></p>
    </div>
  )
}
