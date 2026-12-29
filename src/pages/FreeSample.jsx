import { useEffect, useRef, useState } from 'react'
import { useForm } from '@formspree/react'
import { sendToRegion } from '../region.js'
import { EXAMPLES, cover } from '../examples.js'
import { SiteFoot, SiteHead } from '../Chrome.jsx'
import '../free-sample.css'

const PHONE = '+61468825328'
const PHONE_SHOWN = '0468 825 328'
const EMAIL = 'ontheedgeai@ontheedgeau.com'
const FORMSPREE = 'mgogwzrb'
const TEXT_BODY = "Hi Matt, I'd like a free sample homepage. My business is "
// Google Ads conversion tag: loads only on this page, only when an id is set. ADS_LABEL is the "Free sample form" conversion action.
const ADS_ID = ''
const ADS_LABEL = ''

// Trades shown on the page, in order. All of them are at /examples.
const SAMPLES = ['builder', 'plumber', 'electrician', 'roofer', 'landscaper', 'concreter', 'mechanic', 'cleaner', 'hair', 'cafe'].map((k) => EXAMPLES.find((e) => e.key === k))
const HERO_PICS = ['plumber', 'hair', 'mechanic']

const STAGES = [
  { dur: 'Two minutes', clause: 'First, text or type your trade and suburb.' },
  { dur: 'Two business days', clause: 'Then I build your sample from your Google and Facebook listings.' },
  { dur: 'A look on your phone', clause: 'Next you check it and tell me what to change.' },
  { dur: 'About a week', clause: 'Last, if you want it, it goes live on your own domain. An animated site takes about two.' },
]

const PLANS = [
  { key: 'found', name: 'Get Found', price: '$299 at launch, then $79 a month', period: 'Clean and simple. No lock-in: cancel any time on 30 days’ notice, with no exit fee', see: ['/#simple', 'See simple examples'] },
  { key: 'stand', name: 'Stand Out', price: '$699 at launch, then $129 a month', period: 'Animated, and built around your trade. No lock-in: cancel any time on 30 days’ notice, with no exit fee', see: ['/#animated', 'See animated examples'], rec: true },
  { key: 'custom', name: 'Custom', price: 'From $4,500 once', period: 'Designed around what you want. A fixed price in writing first, with the first year included', see: ['/#custom', 'How Custom works'] },
]
const ROWS = [
  ['How it adds up', '$378 for the first month. $1,247 for a full year', '$828 for the first month. $2,247 for a full year', 'Half once you like your homepage, half when the site goes live. After the first year, $99 a month or host it yourself'],
  ['Your site', 'Up to 5 pages, built for phones first', 'Up to 8 pages. Pictures and words move as people scroll', 'As many pages as the job needs, with 3D, film, an online shop, bookings or a quote calculator'],
  ['Tap to call and a quote form', 'Included', 'Included', 'Included'],
  ['Your Google rating on the site', 'Included', 'Included', 'Included'],
  ['Google Business Profile set up properly', 'Included', 'Included', 'Included'],
  ['Hosting and SSL', 'Included', 'Included', 'Included'],
  ['Your web address (domain)', 'You buy it in your own name, usually under $30 a year. I connect it', 'You buy it in your own name, usually under $30 a year. I connect it', 'You buy it in your own name, usually under $30 a year. I connect it'],
  ['Small changes, within 2 business days', 'Up to 30 minutes a month', 'Up to 1 hour a month', 'Up to 2 hours a month'],
  ['Review link, QR code and a one-line monthly report', 'Included', 'Included', 'Ask for them in your quote'],
  ['Rather own it outright?', '$999 once with the first year included, then $29 a month', '$1,999 once with the first year included, then $39 a month', 'It is yours once it is paid for'],
  ['Who owns the site', 'You, after 12 monthly payments. The domain is yours from day one', 'You, after 12 monthly payments. The domain is yours from day one', 'You, once it is paid for. The domain is yours from day one'],
  ['No real enquiry in 90 days', 'The monthly stops until one comes', 'The monthly stops until one comes', 'No monthly in the first year'],
  ['Leaving', 'No exit fee. You keep the domain, and can take the files by paying the rest of the 12 payments (never more than $948)', 'No exit fee. You keep the domain, and can take the files by paying the rest of the 12 payments (never more than $1,548)', 'Take the files and the domain with you'],
]

const FAQS = [
  ['Do I need to send you anything?', 'No. I start from your Google listing and Facebook page. Photos of your work and your prices make the sample better, but they can come later, by text.'],
  ["What if I don't like it?", 'Then you pay nothing. Tell me what to change, or leave it there. Nobody chases you.'],
  ["I'm not on the Gold Coast. Does that matter?", 'No. I build for businesses all over Australia. Everything happens by text, phone and email, and the site is written for the suburbs you actually work in.'],
  ['Who owns the domain and the site?', 'You buy the domain in your own name with your ABN, usually under $30 a year, so it is yours from day one. I help you choose it and connect it. On Get Found and Stand Out the site’s files and copyright are yours after 12 monthly payments. If you leave earlier, you keep the domain and can take the files by paying the rest of the 12 payments, never more than $948 on Get Found or $1,548 on Stand Out. If you buy the site outright, or it is a Custom one, they are yours once it is paid for.'],
  ['What does the monthly price cover?', 'On top of what you pay when your site goes live, the $79 a month on Get Found or $129 on Stand Out covers hosting and SSL, your Google Business Profile looked after, a review link and QR code, small text and photo changes within two business days (up to 30 minutes a month on Get Found, 1 hour on Stand Out), and a one-line report each month. The price is fixed for the first 12 months, there is no lock-in, and no GST is added. Your domain is separate: you pay the company that registers it, usually under $30 a year.'],
  ['Can you add online booking or payments?', 'Booking is included when it uses a tool you already have or a free one. A booking or payment system made for you, or an online shop, is a Custom website: from $4,500, with a fixed price in writing first. Logos and extra pages are quoted separately, before any work starts.'],
]

function smsHref(body) {
  return `sms:${PHONE}?&body=${encodeURIComponent(body)}`
}

function TradePicker() {
  const [i, setI] = useState(0)
  const [swapping, setSwapping] = useState(false)
  const s = SAMPLES[i]
  const pick = (n) => {
    if (n === i) return
    setSwapping(true)
    setTimeout(() => {
      setI(n)
      setSwapping(false)
    }, 200)
  }
  const fade = swapping ? ' swapping' : ''
  return (
    <div className="fs-phone-grid">
      <div className="fs-chips" role="group" aria-label="Pick a trade">
        {SAMPLES.map((x, n) => (
          <button key={x.key} type="button" className="fs-chip" aria-pressed={n === i} onClick={() => pick(n)}>
            {x.trade}
          </button>
        ))}
      </div>
      <div>
        <a className="fs-shots" href={s.href} aria-label={`Open ${s.name}, the ${s.trade.toLowerCase()} example`}>
          <img className={`desk${fade}`} src={cover(s.key, 'desk')} width="1100" height="688" alt={`${s.name}, an example ${s.trade.toLowerCase()} website, on a computer`} loading="lazy" decoding="async" />
          <img className={`phone${fade}`} src={cover(s.key, 'phone')} width="560" height="1006" alt="The same website on a phone" loading="lazy" decoding="async" />
        </a>
        <p className="fs-shot-line">
          <a href={s.href}>Open {s.name}</a>
          <a href="/examples">See all my examples</a>
        </p>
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
      {state.errors && <p className="small" role="alert">That didn&rsquo;t send. Text me instead on <a href={smsHref(TEXT_BODY)}>{PHONE_SHOWN}</a>.</p>}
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
          <col />
          <col className="rec" />
          <col />
        </colgroup>
        <thead>
          <tr>
            <th scope="col">Three plans</th>
            {PLANS.map((p, n) => (
              <th scope="col" key={p.key} className={p.rec ? 'rec' : ''}>
                <span className="plan">{p.name}</span>
                <span className="price">{p.price}</span>
                <span className="period">{p.period}</span>
                <a className="see" href={p.see[0]}>{p.see[1]}</a>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ROWS.map(([label, a, b, c]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              <td>{a}</td>
              <td className="rec">{b}</td>
              <td>{c}</td>
            </tr>
          ))}
          <tr className="cta">
            <td />
            {PLANS.map((p) => <td className={p.rec ? 'rec' : ''} key={p.key}><a className="fs-btn" href="#sample">Get a free sample</a></td>)}
          </tr>
        </tbody>
      </table>

      <div className="stack">
        {PLANS.map((p, n) => (
          <div key={p.key} className={`fs-plan ${p.rec ? 'fs-plan--rec' : ''}`}>
            <p className="plan">{p.name}</p>
            <p className="price">{p.price}</p>
            <p className="period">{p.period}</p>
            <a className="see" href={p.see[0]}>{p.see[1]}</a>
            <dl>
              {ROWS.map(([label, ...cells]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{cells[n]}</dd>
                </div>
              ))}
            </dl>
            <a className="fs-btn" href="#sample">Start with a free sample</a>
          </div>
        ))}
      </div>
      <p className="note">No GST is added to any price, because On The Edge isn&rsquo;t registered for GST. The first three clients on Get Found have the $299 setup waived in return for an honest written line about the work, labelled as such.</p>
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

  const err = !!state.errors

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
            <p className="prompt">
              <span className="soft">Want a sample of your own?</span>
              <span className="full">Put your mobile in and I&rsquo;ll text you.</span>
            </p>
            <input type="hidden" name="_subject" value="Free sample request (free-sample page)" />
            <input type="hidden" name="source" value={source || 'free-sample page'} />
            <div className="fs-field">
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
            {err && <p className="err" role="alert">That didn&rsquo;t send. Text me instead on <a href={smsHref(TEXT_BODY)}>{PHONE_SHOWN}</a>.</p>}
            <p className="next">
              I&rsquo;ll text you in business hours to ask your trade and suburb. No calls unless you want one, and nothing goes to anyone else.
            </p>
          </form>
        )}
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
  )
}

const TRADES = { plumbing: 'plumbing', plumber: 'plumbing', electrical: 'electrical', electrician: 'electrical', mechanic: 'mechanic', 'driving-school': 'driving school', 'dog-grooming': 'dog grooming', concreting: 'concreting', landscaping: 'landscaping', cleaning: 'cleaning', 'pest-control': 'pest control', removalist: 'removalist', roofing: 'roofing', tradie: 'trade' }

export default function FreeSample() {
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
    meta.setAttribute('content', 'A free sample homepage for your business, built from your Google and Facebook listings and texted to you in two business days. Pay nothing unless you want it. If you do: $299 when your site goes live, then $79 a month. Animated and custom sites too. No GST.')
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
    <div className="fs">
      <SiteHead links={[['#samples', 'Examples'], ['#price', 'Price'], ['#faq', 'Questions']]} cta={[smsHref(TEXT_BODY), 'Text me']} />

      <div className="fs-hero">
        <div className="wrap">
          <div className="fs-hero-copy">
            <h1 className="fs-h1"><span>See your</span> <span>site first.</span></h1>
            <p>A free sample homepage of your {trade ? `${trade} ` : ''}business, texted to you in two business days. Pay nothing unless you want it.</p>
            <HeroForm />
            <p className="fs-pics-note">These three are Stand Out sites. <a href="#samples">See them</a>.</p>
          </div>
          <div className="fs-hero-pics" aria-hidden="true">
            {HERO_PICS.map((k) => <img key={k} src={cover(k, 'phone')} width="560" height="1006" alt="" decoding="async" />)}
          </div>
        </div>
      </div>

      <section className="fs-section fs-phone-sec wrap" id="samples">
        <h2>Pick your trade</h2>
        <p className="lede">
          Example sites for made-up businesses. These ones move as you scroll, which is the Stand Out plan. The <a href="/examples#simple">simple ones</a> are Get Found. Yours gets your name, your suburbs, your services and your Google rating.
        </p>
        <TradePicker />
      </section>

      <section className="fs-section fs-stages wrap">
        <h2>Free first, then your call.</h2>
        <ol className="fs-steps">
          {STAGES.map((s) => (
            <li key={s.dur}>
              <p className="dur">{s.dur}</p>
              <p className="clause">{s.clause}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="fs-compare">
        <div className="wrap">
        <div className="head">
          <h2>Not a Facebook page. Your own address.</h2>
          <p>
            A Facebook page is Meta&rsquo;s property and a Google listing is Google&rsquo;s. Your site sits on a domain registered in your name, with your ABN, so the address on your ute stays yours for good and your business name comes up when customers search for it.
          </p>
        </div>
        <div className="fs-specimens">
          <div className="fs-spec fs-spec--theirs">
            <p className="big" aria-label="facebook.com/joesplumbing">facebook.com/<br />joesplumbing</p>
            <p className="cap">Where your name sits now: on the end of someone else&rsquo;s address.</p>
          </div>
          <div className="fs-spec fs-spec--yours">
            <p className="big" aria-label="joesplumbing.com.au">joesplumbing<br />.com.au</p>
            <p className="cap">Where it would sit: at the start of your own.</p>
          </div>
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
        <p>
          <strong>On The Edge is Matthew Logan,</strong> one person on the <mark className="hl-a">Gold Coast</mark>, not an agency. I build sites for trades and small businesses all over Australia, and I do it <mark className="hl-b">by text</mark>: you send a few photos and your prices from the ute, I send you links to look at on your phone. I started by building sample homepages for businesses that only had a Facebook page, so owners could see what their own site would look like <mark className="hl-a">before anyone talked about money</mark>. That is still how it works. Every site goes on a domain <mark className="hl-c">registered in your name</mark>, your Google Business Profile gets set up properly, and small changes are done within <mark className="hl-b">two business days</mark>. You can text me on <mark className="hl-a">{PHONE_SHOWN}</mark> any day, or call on weekdays, 9am to 6pm Queensland time.{' '}
          <a className="hl-end" href={smsHref(TEXT_BODY)}>Text me your trade and suburb and I&rsquo;ll start on your sample.</a>
        </p>
      </section>

      <section className="fs-section fs-faq wrap" id="faq">
        <h2>Things people ask first</h2>
        <div>
            {FAQS.map(([q, a], n) => (
              <details key={q}>
                <summary>{q}</summary>
                <p className="a">{a}</p>
              </details>
            ))}
        </div>
      </section>

      <Contact />

      <SiteFoot />

    </div>
  )
}
