import { useEffect } from 'react'
import { film, keepMotion, wantsStill } from './examples.js'
import './plan-samples.css'

// The pieces used by the examples on the homepage and by the full list at /examples: a plan with its price, and the
// pictures of the sites that price buys.

export function PlanTop({ plan, included = '#price' }) {
  return (
    <div className={plan.from ? 'ps-top one' : 'ps-top'}>
      <div>
        <h3 className="ps-name">{plan.name}</h3>
        <p className="ps-gets">{plan.gets} <a href={included}>What is included</a></p>
      </div>
      {plan.ways.map((w) => (
        <div className="ps-way" key={w.label}>
          <p className="ps-label">{w.label}</p>
          {w.big && <p className="ps-big">{w.big} <span>{w.unit}</span></p>}
          <p className="ps-note">{w.note}</p>
        </div>
      ))}
    </div>
  )
}

export function Shot({ site, moves, lazy = true }) {
  return (
    <span className="ps-pic" data-film={moves ? site.key : undefined}>
      <picture>
        <source media="(max-width: 760px)" srcSet={site.phone} width="560" height="1006" />
        <img src={site.desk} width="1100" height="688" alt={site.shop ? `${site.trade}, an online shop` : `Example website for ${site.name}, ${site.trade.toLowerCase()}`} loading={lazy ? 'lazy' : undefined} decoding="async" />
      </picture>
    </span>
  )
}

export function Tile({ site, moves, id, hidden }) {
  const away = site.shop ? { target: '_blank', rel: 'noreferrer' } : {}
  return (
    <a className="ps-tile" id={id} href={site.href} hidden={hidden} {...away}>
      <Shot site={site} moves={moves} />
      <span className="ps-cap"><b>{site.trade}</b><span>{site.name}</span></span>
    </a>
  )
}

// Animated sites play a short film: the ones in the middle of the screen once you stop on them, and any one the pointer
// is on. Nothing plays for visitors with motion switched off, unless they ask for it (`asked`).
export function useFilms(box, asked = false) {
  useEffect(() => {
    if (asked || location.hash.includes('motion')) {
      keepMotion()
      box.current.querySelectorAll('a[href^="/examples/"]').forEach((a) => { a.hash = 'motion' })
    } else if (wantsStill()) return undefined
    const phone = matchMedia('(max-width: 760px)')
    const shots = [...box.current.querySelectorAll('[data-film]')]
    const waiting = new Map()
    const play = (s) => {
      let v = s.querySelector('video')
      if (!v) {
        v = document.createElement('video')
        v.muted = true; v.loop = true; v.playsInline = true
        v.setAttribute('aria-hidden', 'true')
        v.src = film(s.dataset.film, phone.matches ? 'phone' : 'desk')
        v.onplaying = () => v.classList.add('on')
        s.append(v)
      }
      v.play().catch(() => {})
    }
    const stop = (s) => { clearTimeout(waiting.get(s)); s.querySelector('video')?.pause() }
    const over = (e) => play(e.currentTarget.querySelector('[data-film]') || e.currentTarget)
    const out = (e) => stop(e.currentTarget.querySelector('[data-film]') || e.currentTarget)
    const links = shots.map((s) => s.closest('a'))
    links.forEach((a) => { a.addEventListener('pointerenter', over); a.addEventListener('pointerleave', out); a.addEventListener('focus', over); a.addEventListener('blur', out) })
    const seen = new IntersectionObserver((es) => es.forEach(({ isIntersecting, target }) => {
      stop(target)
      if (isIntersecting) waiting.set(target, setTimeout(play, 450, target))
    }), { threshold: 0.6, rootMargin: '-18% 0px -18% 0px' })
    shots.forEach((s) => seen.observe(s))
    return () => {
      seen.disconnect()
      shots.forEach(stop)
      links.forEach((a) => { a.removeEventListener('pointerenter', over); a.removeEventListener('pointerleave', out); a.removeEventListener('focus', over); a.removeEventListener('blur', out) })
    }
  }, [box, asked])
}
