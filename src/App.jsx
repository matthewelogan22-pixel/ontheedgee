import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import './home.css'

const PHONE = '+61468825328'
const PHONE_SHOWN = '0468 825 328'
const EMAIL = 'ontheedgeai@ontheedgeau.com'
const TEXT_BODY = "Hi Matt, I'd like a free sample homepage. My business is "
const smsHref = (body) => `sms:${PHONE}?&body=${encodeURIComponent(body)}`

const SAMPLES = [
  { slug: 'mobile-mechanic', trade: 'Mechanic' },
  { slug: 'driving-school', trade: 'Driving school' },
  { slug: 'dog-groomer', trade: 'Dog groomer' },
  { slug: 'concreter', trade: 'Concreter' },
  { slug: 'removalist', trade: 'Removalist' },
  { slug: 'pest-control', trade: 'Pest control' },
  { slug: 'roofer', trade: 'Roofer' },
]

const WORK = [
  { key: 'gc-massage', name: 'Natalie Barton Remedial Massage', kind: 'Client site, Burleigh Waters', year: '2026', href: '/clients/gc-massage/' },
  { key: 'road-master', name: 'Road Master Driving School', kind: 'Preview for a Newcastle school', year: '2026', href: '/preview/road-master-driving-school.html' },
  { key: 'yarcha', name: 'Yarcha Driving School', kind: 'Preview for a Sydney school', year: '2026', href: '/preview/yarcha-driving-school.html' },
  { key: 'nowra-scaffolding', name: 'Nowra Scaffolding', kind: 'Concept build, South Nowra', year: '2025', href: '/preview/nowra-scaffolding.html' },
  { key: 'cool-climate', name: 'Cool Climate Services', kind: 'Concept build, Gladstone', year: '2025', href: '/preview/cool-climate-services.html' },
  { key: 'genretro', name: 'Gen Retro Games', kind: 'Shopify store, our own', year: '2026', href: 'https://genretrogames.com' },
]

const PROOF = [
  { img: 'call-bar', w: 780, h: 290, alt: 'A red tap-to-call bar showing a phone number, with Text us instead and What is it doing buttons beneath', h3: 'Tap to call from the first screen', p: ['The number is the biggest thing on the page and it dials when tapped. Texting is one tap too, because half of all enquiries to a tradie start as a text.', 'No menus to open first, no scrolling to find a contact page.'] },
  { img: 'thumb-bar', w: 780, h: 140, alt: 'A bar fixed to the bottom of a phone screen with Book, Call and Text buttons', h3: 'Call, text, book: a bar under the thumb', p: ['On a phone the three buttons stay at the bottom of the screen wherever the visitor has scrolled to.', 'Book goes to whatever you already use, or a free tool if you use nothing.'] },
  { img: 'owner-words', w: 780, h: 390, alt: "A headline reading Remedial massage, Gold Coast above a plain paragraph in the owner's words", h3: 'Written in your words, for your suburbs', p: ['The page says what you do, where, and what it costs, in plain sentences. No stock phrases about passion and excellence.', 'Suburbs are named because that is what people search.'] },
  { img: 'rating', w: 780, h: 130, alt: 'A line with a star reading Your Google rating and review count show here, linked to your Google listing', h3: 'Your Google rating, on the page', p: ['The star rating and review count sit under the headline and link to your Google listing, so the proof is theirs, not ours.', 'It updates as reviews come in.'] },
]

const PLANS = [
  { key: 'gbp', name: 'Google Profile Fix', n: '$350', per: 'once, set up this week', inc: 'Your Google Business Profile claimed or verified and set up properly: the right categories, services and suburbs, photos, hours and description, plus a review QR code and a text link to send after every job. Credited against the Get Found setup if you upgrade within 60 days.', cta: 'Text Matt about my profile', href: smsHref("Hi Matt, I'd like my Google profile set up. My business is "), note: 'Business Profile itself is free from Google. The fee is for the work.' },
  { key: 'found', name: 'Get Found', n: '$299', per: 'when your site goes live, then $79 a month, with no lock-in. That is $378 for the first month and $1,247 for a full year', inc: "Everything in the profile fix, plus a site of up to five pages on a domain in your name, tap-to-call, a quote form and your Google rating up front, hosting and SSL, small changes within two business days and a one-line monthly report. No real enquiry in 90 days and the monthly stops until one comes. Cancel any time on 30 days' notice, with no exit fee.", cta: 'See a free sample first', href: '/free-sample', note: 'The $79 is fixed for the first 12 months. After 12 monthly payments the files and copyright are yours.' },
  { key: 'own', name: 'Own it', n: '$1,500', per: 'once, then $49 a month for hosting and care', inc: 'The same site, yours outright from day one: your domain, your files, your copyright. The $49 a month covers hosting, backups and small changes, with no contract. Booking and deposits through Square or Fresha when you want them.', cta: 'See a free sample first', href: '/free-sample', note: 'Google Business Profile setup is $350 on its own.' },
  { key: 'quick', name: 'Quick jobs', n: 'from $49', per: 'fixed prices, agreed before the work starts', inc: "Facebook Page Tune-Up, $149 once: cover and profile images from your photos, hours, services, a Call button and a pinned post, done through Facebook's own access tools. Review Engine, $49 a month: a QR card for the counter, a text link, draft replies you approve. Missed-call text-back, $149 setup. Website Rescue, $149 per fix.", cta: 'Text Matt about a quick job', href: smsHref('Hi Matt, I have a quick job: '), note: 'No GST is added to any price.' },
]

const FAQS = [
  ['Do you only build for tradies?', 'Mostly trades and local services: mechanics, driving schools, groomers, concreters, cleaners, massage. The method suits any business whose customers find it on Google and then call or text.'],
  ['I already have a site. Can you fix it instead?', 'Yes. Website Rescue is $149 per fix, with the price agreed before I start. If the site is hacked or the platform is dead, I look first and quote after.'],
  ['Can you sort my Google listing on its own?', 'Yes, that is the $350 Google Profile Fix. If you take Get Found within 60 days, the $350 comes off the setup.'],
  ['How long does it take?', 'A free sample homepage in two business days. A full site live on your own domain about a week after you say yes, sooner if you send photos and prices quickly.'],
  ['Who owns the site and the domain?', 'The domain is registered in your name with your ABN from day one. On Get Found the files and copyright are yours after 12 monthly payments. Leave earlier and you keep the domain, and you can take the files by paying the rest of the 12 payments, never more than $948. On Own it they are yours from the start.'],
  ['Is there a contract?', "No lock-in. Cancel Get Found any time with 30 days' notice, and there is no exit fee. The monthly price is fixed for the first 12 months, and the domain stays yours. Own it has no term at all."],
]

function useReveal(rootRef) {
  useEffect(() => {
    const root = rootRef.current
    if (!root || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target) } })
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 })
    root.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [rootRef])
}

function Story() {
  const w1 = useRef(null)
  const w2 = useRef(null)
  useEffect(() => {
    let raf = 0
    const panels = Array.from(document.querySelectorAll('.hm-story [data-ink]'))
    const tone = (el) => {
      if (!el) return
      const r = el.getBoundingClientRect()
      let best = null, bestArea = 0
      panels.forEach((p) => {
        const q = p.getBoundingClientRect()
        const area = Math.max(0, Math.min(r.right, q.right) - Math.max(r.left, q.left)) * Math.max(0, Math.min(r.bottom, q.bottom) - Math.max(r.top, q.top))
        if (area >= bestArea && area > 0) { bestArea = area; best = p }
      })
      const ink = best ? best.dataset.ink : 'light'
      el.classList.toggle('on-dark', ink === 'dark')
      el.classList.toggle('on-photo', ink === 'photo')
    }
    const tick = () => {
      raf = 0
      tone(w1.current); tone(w2.current)
      // let go: as the story's end rises through the lower half of the screen the words fade, then hide
      const story = w1.current && w1.current.closest('.hm-story')
      const pin = w1.current && w1.current.closest('.hm-pin')
      if (story && pin) {
        const b = story.getBoundingClientRect().bottom
        const h = window.innerHeight
        const o = Math.max(0, Math.min(1, (b - h * 0.55) / (h * 0.45)))
        pin.style.opacity = o
        pin.classList.toggle('off', o === 0)
      }
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick) }
    tick()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    window.addEventListener('load', onScroll)
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(onScroll)
    const story = w1.current && w1.current.closest('.hm-story')
    const ro = 'ResizeObserver' in window && story ? new ResizeObserver(onScroll) : null
    if (ro) ro.observe(story)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); window.removeEventListener('load', onScroll); if (ro) ro.disconnect(); if (raf) cancelAnimationFrame(raf) }
  }, [])

  return (
    <div className="hm-story">
      <div className="hm-pin">
        <h1>
          <span className="w w1" ref={w1}>On The</span>
          <span className="w w2" ref={w2}>Edge</span>
        </h1>
        <nav aria-label="Site">
          <a href="#work">Work</a>
          <a href="#price">Price</a>
          <Link to="/refer">Refer a mate</Link>
          <Link to="/free-sample">Free sample</Link>
        </nav>
      </div>

      <section className="hm-panel hm-panel--paper" data-ink="light">
        <div className="stage">
          <p>Websites and Google profiles for tradies and small businesses, Australia wide. Built by one person on the Gold Coast. You see yours before you pay.</p>
          <Link className="hm-btn" to="/free-sample">Get a free sample homepage</Link>
        </div>
        <figure data-ink="photo">
          <img src="/img/burleigh-heads.jpg" width="1600" height="1072" alt="Burleigh Heads beach on the Gold Coast, black rocks in the foreground and the surf club behind" />
          <figcaption>Burleigh Heads. Photo: Nick Pitsas, CSIRO, CC BY 3.0</figcaption>
        </figure>
      </section>

      <section className="hm-panel hm-panel--night" data-ink="dark">
        <p className="statement">Seven trades, seven real sample sites. <Link to="/free-sample">Yours is free, before any talk of money</Link>.</p>
        <div className="hm-samples">
          {SAMPLES.map((s) => (
            <a key={s.slug} href={`/preview/sample-${s.slug}.html`}>
              <img src={`/img/samples/${s.slug}.jpg`} width="390" height="844" alt={`Sample homepage for a ${s.trade.toLowerCase()}`} loading="lazy" decoding="async" />
              <span>{s.trade}</span>
            </a>
          ))}
        </div>
      </section>
    </div>
  )
}

function Work() {
  const [active, setActive] = useState(0)
  const ext = (href) => (href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})
  return (
    <section className="hm-work wrap" id="work">
      <h2 data-reveal>Recent work</h2>
      <div className="cols">
        <div className="names" data-reveal style={{ '--i': 1 }}>
          {WORK.map((w, i) => (
            <a key={w.key} href={w.href} className={i === active ? 'active' : ''} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} {...ext(w.href)}>
              {w.name}
            </a>
          ))}
        </div>
        <div className="side" data-reveal style={{ '--i': 2 }}>
          <div className="frame">
            {WORK.map((w, i) => (
              <img key={w.key} className={i === active ? 'show' : ''} src={`/img/work/${w.key}.jpg`} width="780" height="1688" alt={`${w.name} as it looks on a phone`} loading="lazy" decoding="async" />
            ))}
          </div>
          <p className="cap" aria-live="polite">{WORK[active].kind}, {WORK[active].year}</p>
        </div>
      </div>
      <div className="phone-list">
        {WORK.map((w, i) => (
          <a key={w.key} href={w.href} data-reveal style={{ '--i': i % 3 }} {...ext(w.href)}>
            <img src={`/img/work/${w.key}.jpg`} width="780" height="1688" alt={`${w.name} as it looks on a phone`} loading="lazy" decoding="async" />
            <span className="n">{w.name}</span>
            <small>{w.kind}, {w.year}</small>
          </a>
        ))}
      </div>
    </section>
  )
}

function Proof() {
  return (
    <section className="hm-proof wrap" id="what">
      <div className="inner">
        <h2 data-reveal>What every site gets</h2>
        {PROOF.map((m, i) => (
          <div className="hm-mod" key={m.img} data-reveal style={{ '--i': i % 2 }}>
            <div className="panel" data-ui>
              <img src={`/img/proof/${m.img}.jpg`} width={m.w} height={m.h} alt={m.alt} loading="lazy" decoding="async" />
            </div>
            <div>
              <h3>{m.h3}</h3>
              {m.p.map((t) => <p key={t}>{t}</p>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function How() {
  return (
    <section className="hm-how wrap" id="how">
      <div className="col">
        <h2 data-reveal>What happens after you text?</h2>
        <p data-reveal><b>To begin,</b> you send your trade and suburb, by text or on the free sample page. Nothing else is needed; I start from your Google listing and your Facebook page.</p>
        <div className="ev" data-reveal style={{ '--i': 1 }}>
          <div className="bubble" data-ui><b>You, to {PHONE_SHOWN}</b>Hi Matt, I'd like a free sample homepage. My business is Joe's Plumbing in Nerang.</div>
        </div>
        <p data-reveal><b>Within two business days,</b> I text you a link. It opens a real homepage for your business on your phone: your name, your services, your suburbs, your rating.</p>
        <div className="ev row" data-reveal style={{ '--i': 1 }}>
          <img src="/img/samples/mobile-mechanic.jpg" width="390" height="844" alt="A sample homepage for a mobile mechanic" loading="lazy" decoding="async" />
          <img src="/img/samples/concreter.jpg" width="390" height="844" alt="A sample homepage for a concreter" loading="lazy" decoding="async" />
          <img src="/img/samples/dog-groomer.jpg" width="390" height="844" alt="A sample homepage for a dog groomer" loading="lazy" decoding="async" />
        </div>
        <p data-reveal><b>After that,</b> you tell me what to change, and whether you want it at all. If not, nothing is owed and the page comes down. If so, you send a few photos of your work and your prices, and I build the rest.</p>
        <div className="ev" data-reveal style={{ '--i': 1 }}>
          <img src="/img/proof/owner-words.jpg" width="780" height="390" alt="A page headline and paragraph written in the owner's own words" loading="lazy" decoding="async" />
        </div>
        <p data-reveal><b>From then on,</b> the site lives on a domain in your name, your Google profile is looked after, and small changes are done within two business days. You text; I fix.</p>
      </div>
    </section>
  )
}

function PlanButton({ plan }) {
  return plan.href.startsWith('/')
    ? <Link className="hm-btn" to={plan.href}>{plan.cta}</Link>
    : <a className="hm-btn" href={plan.href}>{plan.cta}</a>
}

function Pricing() {
  const [sel, setSel] = useState(1)
  const [openAcc, setOpenAcc] = useState(1)
  const p = PLANS[sel]
  return (
    <section className="hm-price wrap" id="price">
      <div className="cols">
        <div className="plans" data-reveal>
          {PLANS.map((x, i) => (
            <button key={x.key} type="button" aria-pressed={i === sel} onClick={() => setSel(i)} onFocus={() => setSel(i)}>{x.name}</button>
          ))}
        </div>
        <div className="stage" data-reveal style={{ '--i': 1 }} aria-live="polite">
          <div key={p.key}>
            <div className="fig"><span className="n">{p.n}</span><span className="per">{p.per}</span></div>
            <p className="inc">{p.inc}</p>
            <PlanButton plan={p} />
            <p className="note">{p.note} Flat prices, no GST added.</p>
          </div>
        </div>
      </div>
      <div className="acc hm-acc">
        {PLANS.map((x, i) => (
          <details key={x.key} open={i === openAcc} onToggle={(e) => { if (e.currentTarget.open) setOpenAcc(i); else if (openAcc === i) setOpenAcc(-1) }} data-reveal style={{ '--i': i % 2 }}>
            <summary>{x.name}</summary>
            {i === openAcc && (
              <div className="body">
                <p className="n">{x.n}</p>
                <p className="per">{x.per}</p>
                <p className="inc">{x.inc}</p>
                <PlanButton plan={x} />
                <p className="note">{x.note} Flat prices, no GST added.</p>
              </div>
            )}
          </details>
        ))}
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="hm-about wrap" id="about">
      <div className="cols">
        <div className="facts" data-reveal>
          <div><b>Based</b>Gold Coast, Queensland</div>
          <div><b>Size</b>One person, no staff</div>
          <div><b>Reach</b><a href={`tel:${PHONE}`}>{PHONE_SHOWN}</a></div>
          <div><b>ABN</b>30 257 537 267</div>
        </div>
        <div className="text">
          <p data-reveal>
            <img src="/img/gold-coast-square.jpg" width="600" height="600" alt="Burleigh Heads beach, where On The Edge is based" loading="lazy" decoding="async" />
            <b>Matthew Logan</b> builds every site from the Gold Coast, for trades and small businesses anywhere in Australia. He started with free sample homepages for businesses that only had a Facebook page.
          </p>
          <p data-reveal style={{ '--i': 1 }}>
            That is still the deal: see it first, pay nothing unless you want it. Every site goes on a domain in your name, and small changes are done within two business days. <a href={smsHref(TEXT_BODY)}>Text him your trade and suburb</a> and he will start on yours.
          </p>
        </div>
      </div>
    </section>
  )
}

function Faq() {
  return (
    <section className="hm-faq wrap" id="faq">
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
  )
}

function Contact() {
  return (
    <section className="hm-contact" id="contact">
      <p className="ask" data-reveal>Tell me your trade and your suburb. I will do the rest.</p>
      <a className="mail" href={`mailto:${EMAIL}`} data-reveal style={{ '--i': 1 }}>ontheedgeai@<br />ontheedgeau.com</a>
      <div className="corners">
        <div>
          <a href={`tel:${PHONE}`}>Call or text {PHONE_SHOWN}</a>
          <span>Gold Coast, Queensland</span>
        </div>
        <div>
          <Link to="/free-sample">Free sample homepage</Link>
          <Link to="/refer">Refer a mate</Link>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="hm-footer">
      <div className="cols">
        <ul>
          <li>On The Edge</li>
          <li><Link to="/free-sample">Free sample</Link></li>
          <li><a href="#work">Work</a></li>
          <li><a href="#price">Price</a></li>
          <li><Link to="/refer">Refer a mate</Link></li>
        </ul>
        <ul>
          <li>Samples</li>
          {SAMPLES.map((s) => <li key={s.slug}><a href={`/preview/sample-${s.slug}.html`}>{s.trade}</a></li>)}
        </ul>
        <ul>
          <li>Reach Matt</li>
          <li><a href={smsHref(TEXT_BODY)}>Text {PHONE_SHOWN}</a></li>
          <li><a href={`tel:${PHONE}`}>Call {PHONE_SHOWN}</a></li>
          <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
          <li>Gold Coast, Queensland</li>
        </ul>
        <ul>
          <li>The fine print</li>
          <li><Link to="/privacy">Privacy</Link></li>
          <li><Link to="/terms">Terms</Link></li>
          <li><a href="https://support.google.com/business/answer/7163406" target="_blank" rel="noreferrer">Working with a third party on Google</a></li>
        </ul>
      </div>
      <div />
      <div className="mark">
        <svg viewBox="0 0 1000 150" role="img" aria-label="On The Edge">
          <text x="0" y="128" textLength="1000" lengthAdjust="spacingAndGlyphs" fontFamily="'Red Hat Display', system-ui, sans-serif" fontWeight="900" fontSize="150" letterSpacing="-6" fill="currentColor">On The Edge</text>
        </svg>
        <div className="legal">
          <span>Matthew Logan trading as On The Edge. ABN 30 257 537 267. Gold Coast, Queensland.</span>
          <span>Burleigh Heads photo by Nick Pitsas, CSIRO, CC BY 3.0, via Wikimedia Commons.</span>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  const rootRef = useRef(null)
  useReveal(rootRef)
  useEffect(() => {
    document.title = 'On The Edge: websites and Google profiles for Aussie tradies'
  }, [])
  return (
    <div className="hm js" ref={rootRef}>
      <div className="hm-main">
        <Story />
        <Work />
        <Proof />
        <How />
        <Pricing />
        <About />
        <Faq />
        <Contact />
      </div>
      <Footer />
    </div>
  )
}
