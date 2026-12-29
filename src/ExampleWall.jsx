import { useEffect, useRef } from 'react'
import { EXAMPLES, WALL, cover, film, wantsStill } from './examples.js'

// Example sites for each plan, laid out the same way: simple ones, animated ones, custom ones. On a computer a film plays while the pointer is on it. On a phone the covers are a row to
// swipe, and the one in the middle plays.
export default function ExampleWall({ examples, tiers }) {
  const wall = useRef(null)
  useEffect(() => {
    const tiles = [...wall.current.querySelectorAll('.tile[data-key]')]
    if (location.hash.includes('motion')) document.querySelectorAll('.hm-samples a[href^="/examples"]').forEach((a) => { if (!a.hash) a.hash = 'motion' })
    if (wantsStill()) return undefined
    const phone = matchMedia('(max-width: 760px)')
    const play = (t) => {
      let v = t.querySelector('video')
      if (!v) {
        v = document.createElement('video')
        v.muted = true; v.loop = true; v.playsInline = true
        v.setAttribute('aria-hidden', 'true')
        v.src = film(t.dataset.key, phone.matches ? 'phone' : 'desk')
        v.onplaying = () => v.classList.add('on')
        t.querySelector('.pic').append(v)
      }
      v.play().catch(() => {})
    }
    const stop = (t) => t.querySelector('video')?.pause()
    const over = (e) => play(e.currentTarget)
    const out = (e) => stop(e.currentTarget)
    tiles.forEach((t) => { t.addEventListener('pointerenter', over); t.addEventListener('pointerleave', out); t.addEventListener('focus', over); t.addEventListener('blur', out) })
    // the two big ones play by themselves on a computer; on a phone it is whichever one is in the middle
    const seen = new IntersectionObserver((es) => es.forEach((e) => {
      if (!phone.matches && !e.target.classList.contains('big')) return
      if (e.isIntersecting) play(e.target)
      else stop(e.target)
    }), { threshold: 0.8 })
    tiles.forEach((t) => seen.observe(t))
    return () => { seen.disconnect(); tiles.forEach((t) => { stop(t); t.removeEventListener('pointerenter', over); t.removeEventListener('pointerleave', out); t.removeEventListener('focus', over); t.removeEventListener('blur', out) }) }
  }, [])
  const [found, stand, custom] = tiers
  return (
    <div ref={wall}>
      <Plan id="simple" plan={found} line={examples.simple.line}>
        <div className="wall">{examples.simple.list.map((s) => <Tile key={s.key} site={s} />)}</div>
        {examples.simple.more.length > 8
          ? <div className="every"><p>More simple ones, by trade. Each one works, so tap around.</p><ul>{examples.simple.more.map((s) => <li key={s.key}><a href={s.href}>{s.trade}</a></li>)}</ul></div>
          : <p className="also">More simple ones: {examples.simple.more.map((s, i) => <span key={s.key}>{i ? ', ' : ''}<a href={s.href}>{s.trade.toLowerCase()}</a></span>)}.</p>}
      </Plan>
      <Plan id="animated" plan={stand} line={examples.animated.line}>
        <div className="wall">{WALL.map((s, i) => <Tile key={s.key} site={s} big={i < 2} moves />)}</div>
        <div className="every">
          <a className="hm-btn dark" href="/examples">See all eighteen moving</a>
          <ul>{EXAMPLES.map((s) => <li key={s.key}><a href={s.href}>{s.trade}</a></li>)}</ul>
        </div>
      </Plan>
      <Plan id="custom" plan={custom} line={examples.custom.line}>
        <div className="wall">{examples.custom.list.map((s) => <Tile key={s.key} site={s} big />)}</div>
        <p className="also">Want 3D, film, bookings or a quote calculator? <a href="#contact">Tell me what you want</a>.</p>
      </Plan>
    </div>
  )
}

function Plan({ id, plan, line, children }) {
  return (
    <div className="plan" id={id}>
      <div className="top">
        <h3>{plan.name}</h3>
        <p>{line}</p>
        <p className="cost"><b>{plan.from ? 'From ' : ''}{plan.figure}</b> {plan.per} <a href="#price">What you get</a></p>
      </div>
      {children}
    </div>
  )
}

function Tile({ site, big, moves }) {
  const away = site.shop ? { target: '_blank', rel: 'noreferrer' } : {}
  return (
    <a className={big ? 'tile big' : 'tile'} href={site.href} data-key={moves ? site.key : undefined} {...away}>
      <span className="pic">
        <picture>
          <source media="(max-width: 760px)" srcSet={moves ? cover(site.key, 'phone') : site.phone} width="560" height="1006" />
          <img src={moves ? cover(site.key, 'desk') : site.desk} width="1100" height="688" alt={site.shop ? `${site.trade}, an online shop` : `Example website for a ${site.trade.toLowerCase()}`} loading="lazy" decoding="async" />
        </picture>
      </span>
      <span className="cap"><b>{site.trade}</b><span>{site.name}</span></span>
    </a>
  )
}
