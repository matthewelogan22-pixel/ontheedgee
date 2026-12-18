import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from '@formspree/react'
import { chooseRegion, sendToRegion } from '../region.js'
import '../free-sample.css'

const PHONE = '+61468825328'
const PHONE_SHOWN = '0468 825 328'
const EMAIL = 'ontheedgeai@ontheedgeau.com'
const FORMSPREE = 'mgogwzrb'
const TEXT_BODY = "Hi Matt, I'd like a free sample homepage. My business is "
// Google Ads conversion tag: loads only on this page, only when an id is set. ADS_LABEL is the "Free sample form" conversion action.
const ADS_ID = ''
const ADS_LABEL = ''

const SAMPLES = [
  { slug: 'mobile-mechanic', trade: 'Mechanic', name: 'a mobile mechanic' },
  { slug: 'driving-school', trade: 'Driving school', name: 'a driving school' },
  { slug: 'dog-groomer', trade: 'Dog groomer', name: 'a dog groomer' },
  { slug: 'concreter', trade: 'Concreter', name: 'a concreter' },
  { slug: 'removalist', trade: 'Removalist', name: 'a removalist' },
  { slug: 'pest-control', trade: 'Pest control', name: 'a pest controller' },
  { slug: 'roofer', trade: 'Roofer', name: 'a roofer' },
]

const STAGES = [
  { dur: 'Two minutes', clause: 'First, text or type your trade and suburb.', grow: 12, tone: 'ink' },
  { dur: 'Two business days', clause: 'Then I build your sample from your Google and Facebook listings.', grow: 20, tone: 'accent' },
  { dur: 'A look on your phone', clause: 'Next you check it and tell me what to change.', grow: 12, tone: 'surface' },
  { dur: 'About a week', clause: 'Last, if you want it, it goes live on your own domain.', grow: 56, tone: 'soft' },
]

const PLANS = [
  { key: 'found', name: 'Get Found', price: '$299 at launch, then $79 a month', period: 'The $299 is paid when your site goes live, not upfront. No lock-in: cancel any time on 30 days’ notice, with no exit fee', rec: true },
  { key: 'own', name: 'Own it', price: '$999 once, then $29 a month after the first year', period: 'Your first 12 months of hosting and care are included. After that it is month to month, cancel any time', rec: false },
]
const ROWS = [
  ['How it adds up', 'Minimum $378 ($299 + the first $79). A full year: $299 + 12 × $79 = $1,247', '$999 for the whole first year, $248 less than Get Found. From the second year: 12 × $29 = $348 a year'],
  ['Your site', 'Up to 5 pages, built for phones first', 'Up to 5 pages, built for phones first'],
  ['Tap to call and a quote form', 'Included', 'Included'],
  ['Your Google rating on the site', 'Included', 'Included'],
  ['Google Business Profile set up properly', 'Included', '$350 on its own'],
  ['Review link and QR code for after a job', 'Included', 'Not included'],
  ['Hosting, SSL and a domain in your name', 'Included', 'Included'],
  ['Small changes', 'Within 2 business days, up to 30 minutes a month', 'Within 2 business days. Included for the first year, then with the $29 a month care'],
  ['A monthly report', 'One line, every month', 'Not included'],
  ['Who owns the site', 'You, after 12 monthly payments. The domain is yours from day one', 'You, from day one'],
  ['No real enquiry in 90 days', 'The monthly stops until one comes', 'There is no monthly to stop'],
  ['Leaving', 'No exit fee, on 30 days’ notice. You keep the domain, and can take the files by paying the rest of the 12 payments (never more than $948)', 'Nothing owed; the domain stays yours'],
]

const FAQS = [
  ['Do I need to send you anything?', 'No. I start from your Google listing and Facebook page. Photos of your work and your prices make the sample better, but they can come later, by text.'],
  ["What if I don't like it?", 'Then you pay nothing. Tell me what to change, or leave it there. Nobody chases you.'],
  ["I'm not on the Gold Coast. Does that matter?", 'No. I build for businesses all over Australia. Everything happens by text, phone and email, and the site is written for the suburbs you actually work in.'],
  ['Who owns the domain and the site?', 'The domain is registered in your name with your ABN from day one. On Get Found the site’s files and copyright are yours after 12 monthly payments. If you leave earlier, you keep the domain and can take the files by paying the rest of the 12 payments, never more than $948. On Own it they are yours from the start.'],
  ['What does the $79 a month cover?', 'On top of the $299 paid when your site goes live, the $79 a month covers hosting and SSL, your Google Business Profile looked after, a review link and QR code, small text and photo changes within two business days (up to 30 minutes a month), and a one-line report each month. The price is fixed for the first 12 months, there is no lock-in, and no GST is added.'],
  ['Can you add online booking or payments?', 'Booking is included when it uses a tool you already have or a free one. A custom booking or payment system, a logo, an online shop or more than five pages is quoted separately, before any work starts.'],
]

function smsHref(body) {
  return `sms:${PHONE}?&body=${encodeURIComponent(body)}`
}

function useReveal(rootRef) {
  useEffect(() => {
    const root = rootRef.current
    if (!root || !('IntersectionObserver' in window)) return
    const els = root.querySelectorAll('[data-reveal]')
    // Anything already on screen stays put; only sections further down fade in. Adding "js" first would make
    // the page the visitor is already reading vanish and come back.
    els.forEach((el) => { if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('is-in') })
    root.classList.add('js')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        })
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.12 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [rootRef])
}

function PhoneDemo() {
  const [i, setI] = useState(0)
  const [swapping, setSwapping] = useState(false)
  const s = SAMPLES[i]
  const url = `https://ontheedge.app/preview/sample-${s.slug}.html`
  const shown = `ontheedge.app/preview/sample-${s.slug}`
  const pick = (n) => {
    if (n === i) return
    setSwapping(true)
    setTimeout(() => {
      setI(n)
      setSwapping(false)
    }, 200)
  }
  return (
    <div className="fs-phone-grid">
      <div>
        <div className="fs-chips" role="group" aria-label="Pick a trade">
          {SAMPLES.map((x, n) => (
            <button key={x.slug} type="button" className="fs-chip" aria-pressed={n === i} onClick={() => pick(n)}>
              {x.trade}
            </button>
          ))}
        </div>
        <p className="fs-bubble" data-ui data-reveal style={{ '--i': 1 }}>
          <span className="from">Matt, {PHONE_SHOWN}</span>
          Hi, Matt here. Your sample homepage&rsquo;s ready: <a href={url} target="_blank" rel="noreferrer">{shown}</a>. Have a look on your phone and tell me what to change.
        </p>
        <a className="open" href={url} target="_blank" rel="noreferrer">
          Open the {s.trade.toLowerCase()} sample in full
        </a>
      </div>
      <div className="fs-device" data-ui data-reveal style={{ '--i': 2 }}>
        <div className="fs-screen">
          <img
            className={swapping ? 'swapping' : ''}
            src={`/img/samples/${s.slug}.webp`}
            width="780"
            height="1688"
            alt={`The sample homepage for ${s.name}, as it looks on a phone`}
            loading="lazy"
            decoding="async"
          />
          <span className="notch" aria-hidden="true" />
        </div>
      </div>
    </div>
  )
}

function HeroForm() {
  const [state, submit] = useForm(FORMSPREE)
  if (state.succeeded) return <p className="fs-hero-done">Done. I&rsquo;ll text you in business hours.</p>
  return (
    <form className="fs-hero-form" onSubmit={submit}>
      <input type="hidden" name="_subject" value="Free sample request (free-sample page, top)" />
      <label htmlFor="fs-mobile-top">Your mobile number</label>
      <div className="row">
        <input id="fs-mobile-top" name="mobile" type="tel" inputMode="tel" autoComplete="tel" required pattern="[0-9 +()]{8,20}" placeholder="04xx xxx xxx" />
        <button type="submit" className="fs-btn" disabled={state.submitting}>Get my free sample</button>
      </div>
      <p className="small">I&rsquo;ll text you to ask your trade and suburb. Or text me on <a href={smsHref(TEXT_BODY)}>{PHONE_SHOWN}</a>.</p>
    </form>
  )
}

function Pricing() {
  return (
    <section className="fs-section fs-price wrap" id="price">
      <table>
        <colgroup>
          <col />
          <col className="rec" />
          <col />
        </colgroup>
        <thead>
          <tr>
            <th scope="col" data-reveal>Two ways to pay</th>
            {PLANS.map((p, n) => (
              <th scope="col" key={p.key} className={p.rec ? 'rec' : ''} data-reveal style={{ '--i': n + 1 }}>
                <span className="plan">{p.name}</span>
                <span className="price">{p.price}</span>
                <span className="period">{p.period}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ROWS.map(([label, a, b]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              <td className="rec">{a}</td>
              <td>{b}</td>
            </tr>
          ))}
          <tr className="cta">
            <td />
            <td className="rec">
              <a className="fs-btn" href="#sample">Start with a free sample</a>
            </td>
            <td>
              <a className="fs-btn" href="#sample">Start with a free sample</a>
            </td>
          </tr>
        </tbody>
      </table>

      <div className="stack">
        {PLANS.map((p, n) => (
          <div key={p.key} className={`fs-plan ${p.rec ? 'fs-plan--rec' : ''}`} data-reveal style={{ '--i': n }}>
            <p className="plan">{p.name}</p>
            <p className="price">{p.price}</p>
            <p className="period">{p.period}</p>
            <dl>
              {ROWS.map(([label, a, b]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{n === 0 ? a : b}</dd>
                </div>
              ))}
            </dl>
            <a className="fs-btn" href="#sample">Start with a free sample</a>
          </div>
        ))}
      </div>
      <p className="note">Flat prices. No GST is added, because On The Edge isn&rsquo;t registered for GST. The first three clients have the $299 setup waived in return for an honest written line about the work, labelled as such.</p>
    </section>
  )
}

function Contact() {
  const [state, submit] = useForm(FORMSPREE)
  const [source, setSource] = useState('')
  const [mobile, setMobile] = useState('')
  const [more, setMore] = useState({ business: '', suburb: '' })
  const [moreSent, setMoreSent] = useState(false)

  useEffect(() => {
    const p = new URLSearchParams(window.location.search)
    setSource(
      ['ref', 'utm_source', 'utm_campaign', 'utm_term', 'gclid']
        .map((k) => p.get(k) && `${k}=${p.get(k)}`)
        .filter(Boolean)
        .join('&')
    )
  }, [])

  useEffect(() => {
    if (state.succeeded && ADS_ID && ADS_LABEL && typeof window.gtag === 'function') {
      window.gtag('event', 'conversion', { send_to: `${ADS_ID}/${ADS_LABEL}` })
    }
  }, [state.succeeded])

  const sendMore = async (e) => {
    e.preventDefault()
    try {
      await fetch(`https://formspree.io/f/${FORMSPREE}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ _subject: 'Free sample request, details (free-sample page)', mobile, ...more, source: source || 'free-sample page' }),
      })
    } catch {
      /* the mobile already went through; Matt texts for the rest */
    }
    setMoreSent(true)
  }

  const err = state.errors && state.errors.getFormErrors && state.errors.getFormErrors().length > 0

  return (
    <section className="fs-contact" id="sample">
      <div className="col">
        {state.succeeded ? (
          <div>
            <p className="done" role="status">
              Done. I&rsquo;ll text you in business hours.
            </p>
            {moreSent ? (
              <p className="next">Got it. Your sample is on the list.</p>
            ) : (
              <form className="more" onSubmit={sendMore}>
                <p className="next">Want me to start now? Give me the business name and suburb and I&rsquo;ll begin before I text.</p>
                <div>
                  <label htmlFor="fs-business">Business name</label>
                  <input id="fs-business" name="business" autoComplete="organization" value={more.business} onChange={(e) => setMore({ ...more, business: e.target.value })} />
                </div>
                <div>
                  <label htmlFor="fs-suburb">Suburb</label>
                  <input id="fs-suburb" name="suburb" autoComplete="address-level2" value={more.suburb} onChange={(e) => setMore({ ...more, suburb: e.target.value })} />
                </div>
                <button type="submit" className="fs-btn">Send those too</button>
              </form>
            )}
          </div>
        ) : (
          <form onSubmit={submit}>
            <p className="prompt" data-reveal>
              <span className="soft">Want a sample of your own?</span>
              <span className="full">Put your mobile in and I&rsquo;ll text you.</span>
            </p>
            <input type="hidden" name="_subject" value="Free sample request (free-sample page)" />
            <input type="hidden" name="source" value={source || 'free-sample page'} />
            <div className="fs-field" data-reveal style={{ '--i': 1 }}>
              <label htmlFor="fs-mobile">Your mobile number</label>
              <input
                id="fs-mobile"
                name="mobile"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                required
                pattern="[0-9 +()]{8,20}"
                placeholder="04xx xxx xxx"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
              />
              <button type="submit" disabled={state.submitting} aria-label="Send my number">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M4 12h15M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
            {err && <p className="err">That didn&rsquo;t send. Text me instead on {PHONE_SHOWN}.</p>}
            <p className="next" data-reveal style={{ '--i': 2 }}>
              I&rsquo;ll text you in business hours to ask your trade and suburb. No calls unless you want one, and nothing goes to anyone else.
            </p>
          </form>
        )}
        <div className="rows" data-reveal style={{ '--i': 3 }}>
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
  )
}

const TRADES = { plumbing: 'plumbing', plumber: 'plumbing', electrical: 'electrical', electrician: 'electrical', mechanic: 'mechanic', 'driving-school': 'driving school', 'dog-grooming': 'dog grooming', concreting: 'concreting', landscaping: 'landscaping', cleaning: 'cleaning', 'pest-control': 'pest control', removalist: 'removalist', roofing: 'roofing', tradie: 'trade' }

export default function FreeSample() {
  const rootRef = useRef(null)
  useReveal(rootRef)
  const [trade, setTrade] = useState('')
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get('trade')
    if (t && TRADES[t.toLowerCase()]) setTrade(TRADES[t.toLowerCase()])
  }, [])

  // This page is Australian. An American visitor gets /us, which has its own form.
  useEffect(() => { sendToRegion() }, [])

  useEffect(() => {
    document.title = 'See your site first. Free sample homepage for your trade | On The Edge'
    let meta = document.querySelector('meta[name="description"]')
    const prev = meta ? meta.getAttribute('content') : null
    if (!meta) {
      meta = document.createElement('meta')
      meta.setAttribute('name', 'description')
      document.head.appendChild(meta)
    }
    meta.setAttribute('content', 'A free sample homepage for your business, built from your Google and Facebook listings and texted to you in two business days. Pay nothing unless you want it. If you do: $299 when your site goes live, then $79 a month, or $999 once. No GST.')
    // Google Ads tag, only on this page and only once an id is set.
    if (ADS_ID && !document.getElementById('ote-gtag')) {
      const tag = document.createElement('script')
      tag.id = 'ote-gtag'
      tag.async = true
      tag.src = `https://www.googletagmanager.com/gtag/js?id=${ADS_ID}`
      document.head.appendChild(tag)
      window.dataLayer = window.dataLayer || []
      window.gtag = function gtag() {
        window.dataLayer.push(arguments)
      }
      window.gtag('js', new Date())
      window.gtag('config', ADS_ID)
    }
    return () => {
      if (prev !== null) meta.setAttribute('content', prev)
    }
  }, [])

  // pause the photograph's drift when it is off screen
  const photoRef = useRef(null)
  useEffect(() => {
    const el = photoRef.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([e]) => el.classList.toggle('paused', !e.isIntersecting), { threshold: 0.05 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div className="fs" ref={rootRef}>
      <header className="fs-hero wrap">
        <div className="fs-top">
          <Link to="/" className="mark">On The Edge</Link>
          <nav aria-label="Page">
            <a href="#samples">Samples</a>
            <a href="#price">Price</a>
            <a href={smsHref(TEXT_BODY)}>Text {PHONE_SHOWN}</a>
          </nav>
        </div>
        <h1 className="fs-h1 lines">
          <span className="line"><span data-line style={{ '--i': 0 }}>See your</span></span>
          <span className="line"><span data-line style={{ '--i': 1 }}>site first.</span></span>
        </h1>
        <div className="fs-hero-bottom">
          <p>A free sample homepage of your {trade ? `${trade} ` : ''}business, texted to you in two business days. Pay nothing unless you want it.</p>
          <HeroForm />
        </div>
      </header>

      <section className="fs-section fs-phone-sec wrap" id="samples">
        <p className="statement" data-reveal>Here&rsquo;s what lands in your messages.</p>
        <p className="lede" data-reveal style={{ '--i': 1 }}>
          Real sample pages, built the same way yours would be. Yours gets your name, your suburbs, your services and your Google rating. Pick a trade.
        </p>
        <PhoneDemo />
      </section>

      <section className="fs-section fs-stages wrap">
        <h2 data-reveal>Free first, then your call.</h2>
        <div className="fs-bar" data-ui data-reveal style={{ '--i': 1 }}>
          {STAGES.map((s) => (
            <div key={s.dur} className={`fs-seg fs-seg--${s.tone}`} style={{ flexGrow: s.grow }}>
              <p className="dur">{s.dur}</p>
              <p className="clause">{s.clause}</p>
            </div>
          ))}
        </div>
        <div className="fs-clauses" aria-hidden="true">
          {STAGES.map((s) => (
            <p key={s.dur} style={{ flexGrow: s.grow }}>{s.clause}</p>
          ))}
        </div>
      </section>

      <div className="fs-shelf" role="group" aria-label="Seven sample sites, each shown on a phone">
        {SAMPLES.map((s, n) => (
          <img
            key={s.slug}
            src={`/img/samples/${s.slug}.webp`}
            width="390"
            height="844"
            alt={`The sample homepage for ${s.name}`}
            loading="lazy"
            decoding="async"
            style={{ '--o': n % 2 ? '16%' : '0' }}
          />
        ))}
      </div>

      <section className="fs-section fs-compare wrap">
        <div className="head">
          <h2 data-reveal>Not a Facebook page. Your own address.</h2>
          <p data-reveal style={{ '--i': 1 }}>
            A Facebook page is Meta&rsquo;s property and a Google listing is Google&rsquo;s. Your site sits on a domain registered in your name, with your ABN, so the address on your ute stays yours for good and your business name comes up when customers search for it.
          </p>
        </div>
        <div className="fs-specimens">
          <div className="fs-spec fs-spec--theirs" data-reveal>
            <p className="big" aria-label="facebook.com/joesplumbing">facebook.com/<br />joesplumbing</p>
            <p className="cap">Where your name sits now: on the end of someone else&rsquo;s address.</p>
          </div>
          <div className="fs-spec fs-spec--yours" data-reveal style={{ '--i': 1 }}>
            <p className="big" aria-label="joesplumbing.com.au">joesplumbing<br />.com.au</p>
            <p className="cap">Where it would sit: at the start of your own.</p>
          </div>
        </div>
      </section>

      <Pricing />

      <figure className="fs-photo" ref={photoRef}>
        <img
          src="/img/burleigh-heads.jpg"
          srcSet="/img/burleigh-heads-960.jpg 960w, /img/burleigh-heads.jpg 1920w"
          sizes="100vw"
          width="1920"
          height="1286"
          alt="The beach at Burleigh Heads on the Gold Coast: black rocks, white sand, Norfolk pines and the surf club"
          loading="lazy"
          decoding="async"
        />
        <figcaption>
          Burleigh Heads, Gold Coast. Photo: Nick Pitsas, CSIRO,{' '}
          <a href="https://creativecommons.org/licenses/by/3.0/" rel="license noreferrer" target="_blank">CC BY 3.0</a>, via{' '}
          <a href="https://commons.wikimedia.org/w/index.php?curid=35488852" rel="noreferrer" target="_blank">Wikimedia Commons</a>
        </figcaption>
      </figure>

      <section className="fs-about wrap" id="about">
        <p data-reveal>
          <strong>On The Edge is Matthew Logan,</strong> one person on the <mark className="hl-a">Gold Coast</mark>, not an agency. I build sites for trades and small businesses all over Australia, and I do it <mark className="hl-b">by text</mark>: you send a few photos and your prices from the ute, I send you links to look at on your phone. I started by building sample homepages for businesses that only had a Facebook page, so owners could see what their own site would look like <mark className="hl-a">before anyone talked about money</mark>. That is still how it works. Every site goes on a domain <mark className="hl-c">registered in your name</mark>, your Google Business Profile gets set up properly, and small changes are done within <mark className="hl-b">two business days</mark>. You can text me on <mark className="hl-a">{PHONE_SHOWN}</mark> any day, or call on weekdays, 9am to 6pm Queensland time.{' '}
          <a className="hl-end" href={smsHref(TEXT_BODY)}>Text me your trade and suburb and I&rsquo;ll start on your sample.</a>
        </p>
      </section>

      <section className="fs-section fs-faq wrap" id="faq">
        <h2 data-reveal>Things people ask first</h2>
        <div className="qs">
          <div>
            {FAQS.map(([q, a], n) => (
              <details key={q} data-reveal style={{ '--i': n }}>
                <summary>{q}</summary>
                <p className="a">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Contact />

      <footer className="fs-footer wrap">
        <div className="reach">
          <div className="ways">
            <a href={smsHref(TEXT_BODY)}>Text {PHONE_SHOWN}</a>
            <a href={`tel:${PHONE}`}>Call {PHONE_SHOWN}</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>
          <div className="cols">
            <div>
              <p>Samples</p>
              <ul>
                {SAMPLES.map((s) => (
                  <li key={s.slug}><a href={`/preview/sample-${s.slug}.html`}>{s.trade}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <p>On The Edge</p>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/refer">Refer a mate</Link></li>
                <li><a href="#price">Price</a></li>
                <li><a href="#faq">Questions</a></li>
                <li><a href="/us" onClick={() => chooseRegion('us')}>Rest of the world (US$)</a></li>
              </ul>
            </div>
            <div>
              <p>The fine print</p>
              <ul>
                <li><Link to="/privacy">Privacy</Link></li>
                <li><Link to="/terms">Terms</Link></li>
                <li><a href="https://support.google.com/business/answer/7163406" target="_blank" rel="noreferrer">Working with a third party on Google</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="legal">
          <span>Matthew Logan trading as On The Edge. ABN 30 257 537 267. Gold Coast, Queensland.</span>
          <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>Back to top</a>
        </div>
        <p className="name" aria-hidden="true">On The Edge</p>
      </footer>

    </div>
  )
}
