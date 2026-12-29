import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { Link } from 'react-router-dom'
import { EXAMPLES, keepMotion, wantsStill } from './examples.js'
import { AD_POSTS, AD_PICTURES, AD_TRADES } from './sample-ads.js'
import './sample-ads.css'

// The sample ads on /free-ad and the homepage. Each one shows a still first, then a short silent clip while it is on the
// screen (not for anyone who has animations switched off). The full ad, with sound, only loads when it is tapped.
function Loop({ id, alt = '' }) {
  const box = useRef(null)
  useEffect(() => {
    if (location.hash.includes('motion')) keepMotion()
    else if (wantsStill()) return undefined
    const el = box.current
    let v
    const seen = new IntersectionObserver(([{ isIntersecting }]) => {
      if (!isIntersecting) { v?.pause(); return }
      if (!v) {
        v = document.createElement('video')
        v.muted = true; v.loop = true; v.playsInline = true
        v.setAttribute('aria-hidden', 'true')
        v.src = `/social/ads/${id}-loop.mp4`
        v.onplaying = () => v.classList.add('on')
        el.append(v)
      }
      v.play().catch(() => {})
    }, { threshold: 0.35 })
    seen.observe(el)
    return () => { seen.disconnect(); v?.remove() }
  }, [id])
  return <span className="ad-loop" ref={box}><img src={`/social/ads/${id}.jpg`} width="720" height="900" alt={alt} loading="lazy" decoding="async" /></span>
}

// Only one ad with sound plays at a time.
function hushOthers(e) {
  document.querySelectorAll('video[controls]').forEach((v) => { if (v !== e.currentTarget) v.pause() })
}

// iPhones only start sound from inside the tap itself, so the video goes on the page and plays in the same moment.
function playNow(e, show) {
  const item = e.currentTarget.closest('.ad-item')
  flushSync(show)
  item.querySelector('video[controls]')?.play().catch(() => {})
}

const PlayMark = () => <span className="go"><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M4 2.5v15l13-7.5z" fill="currentColor" /></svg>Play</span>

function Post({ ad, on, play }) {
  return (
    <figure className="ad-item">
      <div className="ad-post">
        <div className="who">
          <i style={{ background: ad.colour, color: ad.ink }} aria-hidden="true">{ad.name[0]}</i>
          <p><b>{ad.name}</b><span>Sponsored</span></p>
        </div>
        <p className="say">{ad.say}</p>
        <div className="media">
          {on
            ? <video controls autoPlay playsInline onPlay={hushOthers} poster={`/social/ads/${ad.id}.jpg`} src={`/social/ads/${ad.id}.mp4`} aria-label={`Sample ad for a made-up ${ad.trade.toLowerCase()}`} />
            : (
              <button type="button" onClick={play} aria-label={`Play the ${ad.trade.toLowerCase()} sample ad with sound`}>
                <Loop id={ad.id} />
                <PlayMark />
              </button>
            )}
        </div>
        <div className="end">
          <p><b>{ad.head}</b><span>{ad.sub}</span></p>
          <span className="btn" aria-hidden="true">{ad.button}</span>
        </div>
      </div>
      <figcaption>{ad.trade}<span>{ad.secs} seconds</span></figcaption>
    </figure>
  )
}

export function AdFeed() {
  const [on, setOn] = useState(null)
  return <div className="ad-feed">{AD_POSTS.map((ad) => <Post key={ad.id} ad={ad} on={on === ad.id} play={(e) => playNow(e, () => setOn(ad.id))} />)}</div>
}

// The twelve ads for On The Edge itself, one per trade. No feed post around these: each ad already carries its own words.
export function AdTrades() {
  const [on, setOn] = useState(null)
  return (
    <div className="ad-trades">
      {AD_TRADES.map(({ id, trade, secs }) => {
        const file = `/social/ads/trade-${id}`
        return (
          <figure className="ad-item" key={id}>
            {on === id
              ? <video controls autoPlay playsInline onPlay={hushOthers} poster={`${file}.jpg`} src={`${file}.mp4`} aria-label={`The ad for ${trade.toLowerCase()}`} />
              : (
                <button type="button" onClick={(e) => playNow(e, () => setOn(id))} aria-label={`Play the ad for ${trade.toLowerCase()} with sound`}>
                  <Loop id={`trade-${id}`} />
                  <PlayMark />
                </button>
              )}
            <figcaption>{trade}<span>{secs} seconds</span></figcaption>
            <a href={EXAMPLES.find((e) => e.key === id).href} aria-label={`Open the website in the ad for ${trade.toLowerCase()}`}>Open its website</a>
          </figure>
        )
      })}
    </div>
  )
}

// One ad by itself, for the posting section.
export function AdOne({ id, secs, label }) {
  const [on, setOn] = useState(false)
  const file = `/social/ads/${id}`
  return (
    <figure className="ad-item ad-one">
      {on
        ? <video controls autoPlay playsInline onPlay={hushOthers} poster={`${file}.jpg`} src={`${file}.mp4`} aria-label={label} />
        : (
          <button type="button" onClick={(e) => playNow(e, () => setOn(true))} aria-label={`Play with sound: ${label.toLowerCase()}`}>
            <Loop id={id} />
            <PlayMark />
          </button>
        )}
      <figcaption>{label}<span>{secs} seconds</span></figcaption>
    </figure>
  )
}

export function AdPictures() {
  return (
    <div className="ad-pictures">
      {AD_PICTURES.map((p) => (
        <figure className="ad-item" key={p.id}>
          <img src={`/social/ads/picture-${p.id}.jpg`} width="864" height="1080" alt={p.alt} loading="lazy" decoding="async" />
          <figcaption>{p.trade}</figcaption>
        </figure>
      ))}
    </div>
  )
}

// Two columns of ads that run off the edge of the dark panel at the top of /free-ad.
export function AdWall() {
  return (
    <div className="ad-wall" aria-hidden="true">
      <div><Loop id="mechanic" /><img src="/social/ads/picture-dog.jpg" width="864" height="1080" alt="" decoding="async" /><Loop id="barber" /></div>
      <div><img src="/social/ads/picture-pizza.jpg" width="864" height="1080" alt="" decoding="async" /><Loop id="driving" /><Loop id="couch" /></div>
    </div>
  )
}

// The row on the homepage. The button above it goes to the same page, so the tiles stay out of the tab order.
export function AdStrip({ ids, to }) {
  return (
    <div className="ad-strip" aria-hidden="true">
      {ids.map((id) => (to ? <Link key={id} to={to} tabIndex={-1}><Loop id={id} /></Link> : <span key={id}><Loop id={id} /></span>))}
    </div>
  )
}
