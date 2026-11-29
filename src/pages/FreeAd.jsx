import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from '@formspree/react'
import '../free-sample.css'

const PHONE = '+61468825328'
const PHONE_SHOWN = '0468 825 328'
const EMAIL = 'ontheedgeai@ontheedgeau.com'
const FORMSPREE = 'mgogwzrb'
const TEXT_BODY = "Hi Matt, I'd like a free ad video. My business is "

const SAMPLE_ADS = [
  { id: 'mechanic', label: 'Mobile mechanic' },
  { id: 'groomer', label: 'Dog groomer' },
  { id: 'concreter', label: 'Concreter' },
  { id: 'cleaner', label: 'End of lease cleaner' },
  { id: 'driving', label: 'Driving school' },
  { id: 'pest', label: 'Pest control' },
]

const STEPS = [
  ['You answer five questions by text', 'The job you want more of, your offer or price, your suburbs, how people should contact you, and one thing customers like about you.'],
  ['I make your first video, free', 'About 20 seconds, upright for phones, with captions and sound. It uses your name, your words and your own photos or clips.'],
  ['You watch it on your phone', 'Like it, and the rest of the pack follows. Don’t like it, and you pay nothing.'],
]

const PLANS = [
  ['Ad Pack', '$249 once', 'Three short videos, three images and the wording for each, sized for Facebook and Instagram. You run them yourself. The first video is free.'],
  ['Ads Kickstart', '$399 once', 'The Ad Pack, plus I set up one lead campaign in your own ad account on your own card, check it at day 7 and day 14, then hand it over with notes on what to do next.'],
  ['Ads Care', '$249 a month', 'I look after your Facebook and Instagram ads every week, make two new ads a month and text you one line a month on what they brought in. No lock-in. Suits a budget of $20 a day or more.'],
]

const FAQS = [
  ['Do I have to film anything?', 'No. A few short phone clips of you on the job make the ads work better, and I send a ten-minute shot list if you want to. If you can’t, I use the photos already on your Facebook page, with your OK.'],
  ['How many leads will I get?', 'I can’t tell you, and nobody honestly can. I promise the work: ads made for your business that you see before they run. What they bring in depends on your offer, your area and your budget.'],
  ['Who pays for the ad spend?', 'You do, straight to Facebook, on your own card in your own ad account. My fee is separate and fixed. The account stays yours if we stop.'],
  ['Is the voice a real person?', 'The voice and music are made with AI tools. Everything said in the ad comes from you: your prices, your services, your reviews. Nothing is made up, and no fake customers or results are shown.'],
  ['Do I need a website first?', 'No. An ad can send people to call, text or message you. If you want a site as well, I build those too, and you see a free sample before you pay.'],
]

function smsHref(body) {
  return `sms:${PHONE}?&body=${encodeURIComponent(body)}`
}

function MobileForm({ id, subject, button, className }) {
  const [state, submit] = useForm(FORMSPREE)
  if (state.succeeded) return <p className="fs-hero-done">Done. I&rsquo;ll text you in business hours.</p>
  return (
    <form className={className} onSubmit={submit}>
      <input type="hidden" name="_subject" value={subject} />
      <label htmlFor={id}>Your mobile number</label>
      <div className="row">
        <input id={id} name="mobile" type="tel" inputMode="tel" autoComplete="tel" required pattern="[0-9 +()]{8,20}" placeholder="04xx xxx xxx" />
        <button type="submit" className="fs-btn" disabled={state.submitting}>{button}</button>
      </div>
      <p className="small">I&rsquo;ll text you the five questions. Or text me on <a href={smsHref(TEXT_BODY)}>{PHONE_SHOWN}</a>.</p>
    </form>
  )
}

export default function FreeAd() {
  const rootRef = useRef(null)
  const [, force] = useState(0)
  useEffect(() => {
    document.title = 'See your ad first. A free ad video for your business | On The Edge'
    let meta = document.querySelector('meta[name="description"]')
    const prev = meta ? meta.getAttribute('content') : null
    if (!meta) {
      meta = document.createElement('meta')
      meta.setAttribute('name', 'description')
      document.head.appendChild(meta)
    }
    meta.setAttribute('content', 'A free short ad video for your business, made for Facebook and Instagram from your own words and photos. Pay nothing unless you want the rest. Ad Pack $249 once. No GST.')
    const root = rootRef.current
    root && root.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-in'))
    force(1)
    return () => {
      if (prev !== null) meta.setAttribute('content', prev)
    }
  }, [])

  return (
    <div className="fs js fa" ref={rootRef}>
      <header className="fs-hero wrap">
        <div className="fs-top">
          <Link to="/" className="mark">On The Edge</Link>
          <nav aria-label="Page">
            <a href="#samples">Sample ads</a>
            <a href="#price">Price</a>
            <a href={smsHref(TEXT_BODY)}>Text {PHONE_SHOWN}</a>
          </nav>
        </div>
        <h1 className="fs-h1 lines">
          <span className="line"><span data-line style={{ '--i': 0 }}>See your</span></span>
          <span className="line"><span data-line style={{ '--i': 1 }}>ad first.</span></span>
        </h1>
        <div className="fs-hero-bottom">
          <p>A free short ad video for your business, made for Facebook and Instagram. Pay nothing unless you want the rest.</p>
          <MobileForm id="fa-mobile-top" subject="Free ad video request (free-ad page, top)" button="Get my free ad" className="fs-hero-form" />
        </div>
      </header>

      <section className="fs-section wrap" id="samples">
        <h2 className="fa-h2" data-reveal>Here&rsquo;s the kind of ad you get.</h2>
        <p className="fa-lede" data-reveal>
          Six sample ads, each for a made-up business. Tap one to play it with sound. Yours uses your name, your prices and your own photos or clips.
        </p>
        <div className="fa-strip">
          {SAMPLE_ADS.map((v) => (
            <figure key={v.id}>
              <video controls preload="none" playsInline poster={`/social/sample-ad-${v.id}.jpg`} src={`/social/sample-ad-${v.id}.mp4`} aria-label={`Sample ad for a made-up ${v.label.toLowerCase()}`} />
              <figcaption>{v.label}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="fs-section wrap">
        <h2 className="fa-h2" data-reveal>Free first, then your call.</h2>
        <ol className="fa-steps">
          {STEPS.map(([t, d], n) => (
            <li key={t}>
              <span className="n">{n + 1}</span>
              <div>
                <p className="t">{t}</p>
                <p className="d">{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="fs-section wrap" id="price">
        <h2 className="fa-h2" data-reveal>Three fixed prices.</h2>
        <div className="fa-rows">
          {PLANS.map(([name, price, text]) => (
            <div className="row" key={name}>
              <h3>{name}</h3>
              <p className="price">{price}</p>
              <p className="text">{text}</p>
            </div>
          ))}
        </div>
        <p className="fa-note">Fixed prices. No GST is added, because On The Edge isn&rsquo;t registered for GST. Ad spend is paid by you to Facebook and is not part of these prices.</p>
      </section>

      <section className="fs-section fs-faq wrap" id="faq">
        <h2 data-reveal>Things people ask first</h2>
        <div className="qs">
          <div>
            {FAQS.map(([q, a]) => (
              <details key={q} data-reveal>
                <summary>{q}</summary>
                <p className="a">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="fs-contact" id="start">
        <div className="col">
          <p className="prompt">
            <span className="soft">Want an ad of your own?</span>
            <span className="full">Put your mobile in and I&rsquo;ll text you.</span>
          </p>
          <MobileForm id="fa-mobile" subject="Free ad video request (free-ad page)" button="Get my free ad" className="fs-hero-form fa-form" />
          <div className="rows">
            <div>
              <span>Text or call</span>
              <a href={`tel:${PHONE}`}>{PHONE_SHOWN}</a>
            </div>
            <div>
              <span>Email</span>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </div>
            <div>
              <span>Based</span>
              <span>Gold Coast, Queensland. ABN 30 257 537 267</span>
            </div>
          </div>
        </div>
      </section>

      <footer className="fs-footer wrap">
        <div className="reach">
          <div className="ways">
            <a href={smsHref(TEXT_BODY)}>Text {PHONE_SHOWN}</a>
            <a href={`tel:${PHONE}`}>Call {PHONE_SHOWN}</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>
          <div className="cols">
            <div>
              <p>On The Edge</p>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/free-sample">Free sample website</Link></li>
                <li><Link to="/refer">Refer a mate</Link></li>
              </ul>
            </div>
            <div>
              <p>The fine print</p>
              <ul>
                <li><Link to="/privacy">Privacy</Link></li>
                <li><Link to="/terms">Terms</Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="legal">
          <span>Matthew Logan trading as On The Edge. ABN 30 257 537 267. Gold Coast, Queensland.</span>
        </div>
        <p className="name" aria-hidden="true">On The Edge</p>
      </footer>
    </div>
  )
}
