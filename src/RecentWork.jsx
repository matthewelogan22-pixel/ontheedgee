import { useEffect, useRef, useState } from 'react'
import { wantsStill } from './examples.js'
import './recent-work.css'

const ext = (href) => (href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})

// The site on a computer and on a phone, both scrolling through the same film in step. Films are public/work/<film>-desk
// and -phone; the still pictures are in public/img/work. On a phone only the phone film shows, so only that one loads.
// MP4 is first on purpose: Chrome can stop a WebM dead when the graphics card fails to decode it, and does not try the next one.
function Films({ w }) {
  const box = useRef(null)
  const choice = useRef(null) // what the visitor pressed; until then it plays by itself when it is on screen
  const [on, setOn] = useState(false)

  const play = () => {
    const films = [...box.current.querySelectorAll('video')].filter((v) => v.offsetWidth)
    const t = films[0]?.currentTime || 0
    films.forEach((v) => { if (v.currentTime !== t) v.currentTime = t; v.play().catch(() => {}) })
  }
  const pause = () => box.current?.querySelectorAll('video').forEach((v) => v.pause())

  useEffect(() => {
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) pause()
      else if (choice.current ?? !wantsStill()) play()
    }, { threshold: 0.35 })
    seen.observe(box.current)
    return () => seen.disconnect()
  }, [])

  const press = () => { choice.current = !on; if (on) pause(); else play() }
  return (
    <>
      <div className="rw-films" ref={box}>
        {[['desk', 1280, 720, 'a computer'], ['phone', 540, 1168, 'a phone']].map(([size, width, height, where]) => (
          <video key={size} className={size} width={width} height={height} poster={`/img/work/${w.film}-${size}.webp`} preload="none" muted loop playsInline onPlay={() => setOn(true)} onPause={() => setOn(false)} aria-label={`${w.name} website on ${where}`}>
            <source src={`/work/${w.film}-${size}.mp4`} type="video/mp4" />
            <source src={`/work/${w.film}-${size}.webm`} type="video/webm" />
          </video>
        ))}
      </div>
      <div className="hm-wrap rw-lead">
        <Words w={w} />
        <p className="text">{w.text}</p>
        <button type="button" className="rw-play" onClick={press}>{on ? 'Pause the film' : 'Play the film'}</button>
      </div>
    </>
  )
}

function Words({ w }) {
  return <div><h3>{w.name}</h3><p className="kind">{w.kind}</p></div>
}

// Figures from my own store. They live in src/seo-proof.js, with where each one was read.
function Results({ r }) {
  return (
    <>
      <dl className="rw-figs">{r.figures.map(([n, what]) => <div key={what}><dt>{n}</dt><dd>{what}</dd></div>)}</dl>
      <p className="rw-src">{r.source}</p>
    </>
  )
}

function Card({ w }) {
  return (
    <article>
      <a className={w.phones ? 'pic phones' : 'pic'} href={w.href} {...ext(w.href)} aria-label={`Open ${w.name}`}>
        {w.phones
          ? w.phones.map(([src, alt]) => <img key={src} src={`/img/work/${src}`} width="600" height="1298" alt={alt} loading="lazy" decoding="async" />)
          : <img src={`/img/work/${w.shot}`} width="1612" height="1209" alt={`${w.name} on a computer`} loading="lazy" decoding="async" />}
      </a>
      <Words w={w} />
      <p className="text">{w.text}</p>
      {w.results && <Results r={w.results} />}
      <a className="link" href={w.href} {...ext(w.href)}>{w.cta}</a>
      {w.results && <a className="link rw-more" href={w.results.href}>{w.results.cta}</a>}
    </article>
  )
}

export default function RecentWork({ work, intro }) {
  return (
    <section className="hm-work" id="work">
      <div className="hm-wrap">
        <h2>Recent work</h2>
        <p className="intro">{intro}</p>
      </div>
      {work.filter((w) => w.film).map((w) => <article className="rw-film" key={w.key}><Films w={w} /></article>)}
      <div className="hm-wrap rw-pair">{work.filter((w) => !w.film).map((w) => <Card w={w} key={w.key} />)}</div>
    </section>
  )
}
