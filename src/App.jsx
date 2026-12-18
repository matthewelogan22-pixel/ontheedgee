import { createContext, useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from '@formspree/react'
import { AU, US, EMAIL, PHONE } from './home-copy.js'
import { chooseRegion, sendToRegion } from './region.js'
import { HOME_SHOT_FILES, barWidth } from './seo-proof.js'
import './home.css'
import './seo-proof.css'

// Screenshots found in public/proof/ when the site was built (vite.config.js).
// eslint-disable-next-line no-undef
const PROOF_SHOTS = typeof __PROOF_SHOTS__ !== 'undefined' ? __PROOF_SHOTS__ : []

const PHONE_SHOWN = AU.phoneShown
const TEXT_BODY = "Hi Matt, I'd like a free sample homepage. My business is "
const smsHref = (body) => `sms:${PHONE}?&body=${encodeURIComponent(body)}`

// The Australian or the American words (src/home-copy.js), picked by the route.
const Copy = createContext(AU)
const useCopy = () => useContext(Copy)

const PROOF = [
  { img: 'call-bar', w: 780, h: 290, alt: 'A red tap-to-call bar showing a phone number, with Text us instead and What is it doing buttons beneath', h3: 'Tap to call from the first screen', p: 'The number is the biggest thing on the page and it dials when tapped. Texting is one tap too.' },
  { img: 'thumb-bar', w: 780, h: 140, alt: 'A bar fixed to the bottom of a phone screen with Book, Call and Text buttons', h3: 'Call, text and book under the thumb', p: 'The three buttons stay at the bottom of the phone screen. Book goes to whatever you already use.' },
  { img: 'owner-words', w: 780, h: 390, alt: "A headline reading Remedial massage, Gold Coast above a plain paragraph in the owner's words", words: true },
  { img: 'rating', w: 780, h: 130, alt: 'A line with a star reading Your Google rating and review count show here, linked to your Google listing', h3: 'Your Google rating on the page', p: 'Your stars and review count sit under the headline and link to your Google listing.' },
]

const SHORTS = [
  { src: '/video/what-we-do.mp4', poster: '/video/what-we-do.jpg', label: 'What I do', secs: 30 },
  { src: '/social/video-12-how-it-works.mp4', poster: '/video/how-it-works.jpg', label: 'How it works', secs: 26 },
  { src: '/video/what-it-costs.mp4', poster: '/video/what-it-costs.jpg', label: 'What it costs', secs: 28 },
  { src: '/social/video-10-now-doing-ads.mp4', poster: '/video/now-doing-ads.jpg', label: 'Ads as well', secs: 22 },
]

function Cta({ href, className = 'hm-btn', children }) {
  return href.startsWith('/') ? <Link className={className} to={href}>{children}</Link> : <a className={className} href={href}>{children}</a>
}

function RegionSwitch() {
  const { region } = useCopy()
  return (
    <p className="hm-region">
      {region === 'us' ? <a href="/?region=au">Australia</a> : <b aria-current="page">Australia</b>}
      <span aria-hidden="true">/</span>
      {region === 'us' ? <b aria-current="page">Rest of the world (US$)</b> : <a href="/us" onClick={() => chooseRegion('us')}>Rest of the world (US$)</a>}
    </p>
  )
}

function Header() {
  const { region, cta } = useCopy()
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <header className="hm-head">
      <div className="hm-wrap bar">
        <a className="hm-logo" href="#top" aria-label="On The Edge, home"><span>On The Edge</span></a>
        <nav className={open ? 'open' : ''} aria-label="Site">
          <a href="#samples" onClick={close}>Samples</a>
          <a href="#how" onClick={close}>How it works</a>
          <a href="#price" onClick={close}>Pricing</a>
          <a href="#work" onClick={close}>Work</a>
          <a href={region === 'au' ? '/seo-for-small-business' : '#seo'} onClick={close}>SEO</a>
          {region === 'au' ? <Link to="/free-ad" onClick={close}>Ads</Link> : <a href="#ads" onClick={close}>Ads</a>}
          <a href="#faq" onClick={close}>Questions</a>
          {region === 'au' && <a href="/guides">Guides</a>}
          <a href="#contact" onClick={close}>Contact</a>
          <RegionSwitch />
        </nav>
        {region === 'us'
          ? <a className="tel" href={`mailto:${EMAIL}`}>Email Matt</a>
          : <a className="tel" href={`tel:${PHONE}`}>{PHONE_SHOWN}</a>}
        <Cta className="hm-btn small" href={cta.href}>{cta.header}</Cta>
        <button className="menu" type="button" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}><i /><i /><i /></button>
      </div>
    </header>
  )
}

function HeroForm() {
  const [state, submit] = useForm('mgogwzrb')
  if (state.succeeded) return <p className="hform-done" role="status">Done. I&rsquo;ll text you in business hours to ask your trade and suburb.</p>
  return (
    <form className="hform" onSubmit={submit}>
      <input type="hidden" name="_subject" value="Free sample request (homepage, top)" />
      <label htmlFor="hm-mobile">Your mobile number</label>
      <div className="row">
        <input id="hm-mobile" name="mobile" type="tel" inputMode="tel" autoComplete="tel" required pattern="[0-9 +()]{8,20}" placeholder="04xx xxx xxx" />
        <button type="submit" className="hm-btn" disabled={state.submitting}>Get my free sample</button>
      </div>
      <p className="small">One box. I&rsquo;ll text you to ask your trade and suburb. Or text me on <a href={smsHref(TEXT_BODY)}>{PHONE_SHOWN}</a>, or <Link to="/free-sample">see how it works</Link>.</p>
    </form>
  )
}

// The American forms ask for an email address: a text to an Australian number costs the sender.
function UsForm({ id, subject, withBusiness }) {
  const [state, submit] = useForm('mgogwzrb')
  if (state.succeeded) {
    return <p className="hform-done" role="status">Done. I&rsquo;ll email you by the next US business day{withBusiness ? '.' : ' to ask your trade and city.'}</p>
  }
  return (
    <form className="hform" onSubmit={submit}>
      <input type="hidden" name="_subject" value={subject} />
      <input type="hidden" name="source" value="US page (ontheedge.app/us)" />
      {withBusiness && (
        <div className="field">
          <label htmlFor={`${id}-business`}>Your business name, trade and city</label>
          <input id={`${id}-business`} name="business" type="text" autoComplete="organization" required maxLength={200} />
        </div>
      )}
      <div className="field">
        <label htmlFor={`${id}-email`}>Your email address</label>
        <div className="row">
          <input id={`${id}-email`} name="email" type="email" inputMode="email" autoComplete="email" required placeholder="you@example.com" />
          <button type="submit" className="hm-btn" disabled={state.submitting}>See my homepage first</button>
        </div>
      </div>
      {state.errors && <p className="small" role="alert">That did not send. Please email me instead: <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>}
      <p className="small">{withBusiness
        ? 'I build it within two business days and email you the link. You owe nothing unless you keep it.'
        : <>One box. I&rsquo;m in Australia, so I reply by the next US business day. Or email me at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</>}</p>
    </form>
  )
}

function Hero() {
  const { region, hero, heroPhones } = useCopy()
  return (
    <section className="hm-hero" id="top">
      <div className="hm-wrap grid">
        <div className="copy">
          <h1>See your website before you pay.</h1>
          <div className="rule" aria-hidden="true" />
          <p className="lead">{hero.lead}</p>
          {region === 'us' ? <UsForm id="hm-top" subject="US homepage request (/us, top)" /> : <HeroForm />}
          <ul className="facts">{hero.facts.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
        {heroPhones ? (
          <div className="phones" aria-hidden="true">
            {heroPhones.map((name) => <div className="hm-phone" key={name}><img src={`/img/samples/${name}.webp`} width="390" height="844" alt="" /></div>)}
          </div>
        ) : (
          <div className="phones3d" aria-hidden="true">
            <img className="still" src="/video/hero-phones.jpg" width="888" height="688" alt="" />
            <video autoPlay muted loop playsInline preload="auto" poster="/video/hero-phones.jpg" width="888" height="688">
              <source src="/video/hero-phones.mp4" type="video/mp4" />
            </video>
          </div>
        )}
      </div>
    </section>
  )
}

// SEO, ads and guides in three rows, each with its own page. The short videos sit folded up underneath.
function More() {
  const { more } = useCopy()
  return (
    <section className="hm-ads hm-more" id="more">
      <div className="hm-wrap">
        <h2>More ways I can help</h2>
        <div className="rows">
          {more.map((m) => (
            <div className="row" id={m.id} key={m.id}>
              <h3>{m.name}</h3><p className="price">{m.price}</p>
              <p className="text">{m.text} <Cta className="link" href={m.href}>{m.cta}</Cta></p>
            </div>
          ))}
        </div>
        <Shorts />
      </div>
    </section>
  )
}

function Shorts() {
  return (
    <details className="hm-shorts" id="watch">
      <summary>Rather watch? Four videos, 30 seconds or less each</summary>
      <div>
        <div className="strip">
          {SHORTS.map((v) => (
            <figure key={v.src}>
              <video controls preload="none" playsInline poster={v.poster} src={v.src} aria-label={`${v.label}, a ${v.secs} second video with a voice-over`} />
              <figcaption>{v.label}<span>{v.secs} seconds</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </details>
  )
}

function Samples() {
  const { samples, samplesTitle, samplesIntro } = useCopy()
  return (
    <section className="hm-samples" id="samples">
      <div className="hm-wrap">
        <h2>{samplesTitle}</h2>
        <p className="intro">{samplesIntro}</p>
        <div className={samples.length === 7 ? 'strip seven' : 'strip'}>
          {samples.map((s) => (
            <a key={s.slug} href={s.href}>
              <div className="hm-phone"><img src={`/img/samples/${s.slug}.webp`} width="390" height="844" alt={s.alt} loading="lazy" decoding="async" /></div>
              <span>{s.trade}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function Proof() {
  const { proofIntro, ownWords, proofPictures = {} } = useCopy()
  return (
    <section className="hm-proof" id="what">
      <div className="hm-wrap">
        <h2>What every site gets</h2>
        <p className="intro">{proofIntro}</p>
        <div className="grid">
          {PROOF.map((item) => ({ ...item, ...proofPictures[item.img] })).map((m) => (
            <div className="item" key={m.img}>
              <div className="shot"><img src={`/img/proof/${m.img}.jpg`} width={m.w} height={m.h} alt={m.alt} loading="lazy" decoding="async" /></div>
              <h3>{m.words ? ownWords[0] : m.h3}</h3>
              <p>{m.words ? ownWords[1] : m.p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function How() {
  const { steps } = useCopy()
  return (
    <section className="hm-how" id="how">
      <div className="hm-wrap">
        <h2>How it works</h2>
        <ol>
          {steps.map(([t, d], i) => (
            <li key={t}><span className="n">{i + 1}</span><h3>{t}</h3><p>{d}</p></li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Pricing() {
  const { cta, price } = useCopy()
  return (
    <section className="hm-price" id="price">
      <div className="hm-wrap">
        <h2>Plain prices</h2>
        <p className="intro">{price.intro}</p>
        <div className="cols">
          <div className="main">
            <h3>Get Found</h3>
            <p className="fig"><span className="n">{price.monthly}</span><span className="per">{price.per}</span></p>
            <p className="sum">Plus {price.sum[0]} once, when your site goes live. That is <b>{price.sum[1]} for the first month</b> and <b>{price.sum[2]} for a full year</b>.</p>
            <ul>
              {price.list.map((x) => <li key={x}>{x}</li>)}
            </ul>
            <Cta className="hm-btn light" href={cta.href}>{cta.plan}</Cta>
            <p className="note">{price.note}</p>
          </div>
          <div className="others">
            {price.others.map((p) => (
              <div className="row" key={p.name}>
                <div className="top"><h3>{p.name}</h3><p className="price">{p.price}<span>{p.after}</span></p></div>
                <p>{p.text}</p>
                <Cta href={p.href} className="link">{p.cta}</Cta>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Work() {
  const { work, workIntro } = useCopy()
  const ext = (href) => (href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})
  return (
    <section className="hm-work" id="work">
      <div className="hm-wrap">
        <h2>Recent work</h2>
        <p className="intro">{workIntro}</p>
        {work.map((w, i) => (
          <article className={i % 2 ? 'feat flip' : 'feat'} key={w.key}>
            <a className="shots" href={w.href} {...ext(w.href)} aria-label={`Open ${w.name}`}>
              <div className="screen"><div className="dots" aria-hidden="true"><i /><i /><i /></div><img src={`/img/work/${w.key}-desk.jpg`} width="1200" height="750" alt={`${w.name} on a computer`} loading="lazy" decoding="async" /></div>
              <div className="hm-phone"><img src={`/img/work/${w.key}-phone.jpg`} width="390" height="844" alt={`${w.name} on a phone`} loading="lazy" decoding="async" /></div>
            </a>
            <div className="about">
              <small>{w.kind}</small>
              <h3>{w.name}</h3>
              <p>{w.text}</p>
              <a className="link" href={w.href} {...ext(w.href)}>{w.cta}</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

// The numbers from my own store (src/seo-proof.js): the headline figures, then two pairs of bars, each pair on its own scale.
function ProofCard({ p }) {
  return (
    <div className="pf-card">
      <dl className="pf-kpis">
        {p.kpis.map(([n, d]) => <div className="pf-kpi" key={n}><dt>{n}</dt><dd>{d}</dd></div>)}
      </dl>
      <figure className="pf-chart">
        <figcaption className="pf-chart-t">{p.chartTitle}</figcaption>
        {p.bars.map((b) => (
          <div className="pf-group" key={b.group}>
            <p className="pf-group-t">{b.group}</p>
            {[b.before, b.after].map(([label, n], i) => (
              <div className="pf-row" key={label}>
                <span className="pf-label">{label}</span>
                <span className="pf-track"><span className={i ? 'pf-bar' : 'pf-bar was'} aria-hidden="true" style={{ width: barWidth(n, b.max) }} /><span className="pf-val">{n}</span></span>
              </div>
            ))}
          </div>
        ))}
        <p className="pf-src">{p.source}</p>
      </figure>
    </div>
  )
}

// Everything on /us, where there is no separate SEO page: the card, Search Console, what I did and any screenshots.
function ProofFull({ p }) {
  return (
    <>
      <ProofCard p={p} />
      <h4 className="pf-sub">{p.scTitle}</h4>
      <p className="pf-when">{p.sc.when}</p>
      <dl className="pf-figs">{p.sc.figures.map(([n, d]) => <div key={d}><dt>{n}</dt><dd>{d}</dd></div>)}</dl>
      <p className="pf-sc-note">{p.scNote}</p>
      <h4 className="pf-sub">{p.stepsTitle}</h4>
      <dl className="pf-steps">{p.steps.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
      {PROOF_SHOTS.length > 0 && (
        <div className="pf-shots">
          {PROOF_SHOTS.map((s) => <ProofShot key={s.file} s={s} p={p} />)}
        </div>
      )}
      <p className="pf-note">{p.note}</p>
    </>
  )
}

// One screenshot, linked to the full-size file. Only files that exist in public/proof/ reach here (vite.config.js).
function ProofShot({ s, p }) {
  return (
    <figure className="pf-shot">
      <a href={`/proof/${s.file}`}><img src={`/proof/${s.file}`} width={s.w || undefined} height={s.h || undefined} alt={p.shots[s.file].alt} loading="lazy" decoding="async" /></a>
      <figcaption>{p.shots[s.file].caption}</figcaption>
    </figure>
  )
}

// The homepage graphs sit side by side on a computer. Columns follow the pictures' proportions and the row is no wider
// than the shortest picture allows, so both end up the same height and neither is stretched.
function HomeShots({ p }) {
  const shots = PROOF_SHOTS.filter((s) => HOME_SHOT_FILES.includes(s.file))
  if (!shots.length) return null
  const sized = shots.every((s) => s.w && s.h)
  const cols = shots.map((s) => `minmax(0, ${sized ? (s.w / s.h).toFixed(3) : 1}fr)`).join(' ')
  const max = sized ? `${Math.floor(Math.min(...shots.map((s) => s.h)) * shots.reduce((t, s) => t + s.w / s.h, 0)) + 28 * (shots.length - 1)}px` : 'none'
  return (
    <div className="pf-shots pf-shots-home" style={{ '--pf-cols': cols, '--pf-max': max }}>
      {shots.map((s) => <ProofShot key={s.file} s={s} p={p} />)}
    </div>
  )
}

// Australian homepage: the short version, next to the SEO row of "More ways I can help". The rest is on the SEO page.
function SeoProof() {
  const { proof } = useCopy()
  return (
    <section className="hm-seoproof" id="seo-proof">
      <div className="hm-wrap pf">
        <p className="pf-eyebrow">{proof.eyebrow}</p>
        <h2>{proof.title}</h2>
        <p className="pf-intro">{proof.intro}</p>
        <ProofCard p={proof} />
        <HomeShots p={proof} />
        <p className="pf-note">{proof.note}</p>
        <div className="pf-acts">
          <a className="hm-btn" href="#contact">{proof.cta}</a>
          <a className="pf-link" href="/seo-for-small-business#proof">{proof.more}</a>
        </div>
      </div>
    </section>
  )
}

function Seo() {
  const { seo, proof } = useCopy()
  return (
    <section className="hm-seo" id="seo">
      <div className="hm-wrap">
        <h2>More clicks without paying for ads</h2>
        <p className="intro">This is called SEO. I set up your website and Google profile so more people can find you when they search. You do not pay Google for those clicks.</p>
        <dl>{seo.list.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
        <div className="pf" id="seo-proof">
          <p className="pf-eyebrow">{proof.eyebrow}</p>
          <h3 className="pf-title">{proof.title}</h3>
          <p className="pf-intro">{proof.intro}</p>
          <ProofFull p={proof} />
        </div>
        <p className="note">{seo.note}</p>
        <a className="hm-btn" href={seo.href}>{seo.cta}</a>
      </div>
    </section>
  )
}

function Ads() {
  const { ads } = useCopy()
  return (
    <section className="hm-ads" id="ads">
      <div className="hm-wrap">
        <h2>Ads for your business</h2>
        <p className="intro">A website waits to be found. Ads go and find people. I make short videos and images for Facebook and Instagram, and the first video is free.</p>
        <div className="rows">
          {ads.list.map(([name, price, text]) => (
            <div className="row" key={name}><h3>{name}</h3><p className="price">{price}</p><p className="text">{text}</p></div>
          ))}
        </div>
        <p className="note">{ads.note}</p>
        <Cta href={ads.href}>{ads.cta}</Cta>
      </div>
    </section>
  )
}

function MobileBar() {
  const { region, cta } = useCopy()
  if (region === 'us') {
    return (
      <div className="hm-mbar two">
        <a className="main" href={cta.href}>{cta.header}</a>
        <a href={`mailto:${EMAIL}`}>Email</a>
      </div>
    )
  }
  return (
    <div className="hm-mbar">
      <Link className="main" to="/free-sample">Free sample</Link>
      <a href={smsHref(TEXT_BODY)}>Text</a>
      <a href={`tel:${PHONE}`}>Call</a>
    </div>
  )
}

function About() {
  const { about } = useCopy()
  return (
    <section className="hm-about" id="about">
      <div className="hm-wrap cols">
        <div className="text">
          <h2>Who you are dealing with</h2>
          <p><b>Matthew Logan</b> {about.text}</p>
          <p>{about.deal}</p>
        </div>
        <dl>
          {about.facts.map(([t, d, href]) => <div key={t}><dt>{t}</dt><dd>{href ? <a href={href}>{d}</a> : d}</dd></div>)}
        </dl>
      </div>
    </section>
  )
}

function Faq() {
  const { faqs } = useCopy()
  return (
    <section className="hm-faq" id="faq">
      <div className="hm-wrap">
        <h2>Things people ask first</h2>
        <div className="qs">
          {faqs.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function UsContact() {
  const { contactTitle, phoneShown } = useCopy()
  return (
    <section className="hm-contact" id="contact">
      <div className="hm-wrap">
        <h2>{contactTitle}</h2>
        <div className="ways">
          <div className="way primary still"><UsForm id="hm-start" subject="US homepage request (/us, contact)" withBusiness /></div>
          <div className="stack">
            <a className="way" href={`mailto:${EMAIL}`}><b>Email</b><span>{EMAIL}</span></a>
            <a className="way" href={`tel:${PHONE}`}><b>Call {phoneShown}</b><span>An Australian number, so your carrier may charge for it.</span></a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const { contactTitle } = useCopy()
  const [copied, setCopied] = useState(false)
  const copy = () => {
    const done = () => { setCopied(true); setTimeout(() => setCopied(false), 1800) }
    try { navigator.clipboard.writeText(PHONE_SHOWN).then(done, () => {}) } catch (e) { /* number stays visible to copy by hand */ }
  }
  return (
    <section className="hm-contact" id="contact">
      <div className="hm-wrap">
        <h2>{contactTitle}</h2>
        <div className="ways">
          <Link className="way primary" to="/free-sample"><b>Fill in the free sample form</b><span>One box: your mobile number. I reply within one business day.</span></Link>
          <a className="way" href={smsHref(TEXT_BODY)}><b>Text {PHONE_SHOWN}</b><span>Opens your messages on a phone.</span></a>
          <a className="way" href={`tel:${PHONE}`}><b>Call {PHONE_SHOWN}</b><span>Weekdays, 9am to 6pm Queensland time.</span></a>
          <a className="way" href={`mailto:${EMAIL}`}><b>Email</b><span>{EMAIL}</span></a>
        </div>
        <button className="copy" type="button" onClick={copy}>{copied ? 'Number copied' : 'On a computer? Copy my number'}</button>
      </div>
    </section>
  )
}

function FooterAu() {
  return (
    <>
      <ul>
        <li>Site</li>
        <li><Link to="/free-sample">Free sample</Link></li>
        <li><a href="#samples">Samples</a></li>
        <li><a href="#price">Pricing</a></li>
        <li><a href="#work">Work</a></li>
        <li><a href="/seo-for-small-business">SEO for small business</a></li>
        <li><Link to="/refer">Refer a business, get $250</Link></li>
      </ul>
      <ul>
        <li>Reach Matt</li>
        <li><a href={smsHref(TEXT_BODY)}>Text {PHONE_SHOWN}</a></li>
        <li><a href={`tel:${PHONE}`}>Call {PHONE_SHOWN}</a></li>
        <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
        <li><a href="/web-design-gold-coast">Web design on the Gold Coast</a></li>
        <li>Gold Coast, Queensland</li>
      </ul>
    </>
  )
}

function FooterUs() {
  const { phoneShown } = useCopy()
  return (
    <>
      <ul>
        <li>Site</li>
        <li><a href="#contact">See your homepage first</a></li>
        <li><a href="#samples">Samples</a></li>
        <li><a href="#price">Pricing</a></li>
        <li><a href="#work">Work</a></li>
        <li><a href="#faq">Questions</a></li>
      </ul>
      <ul>
        <li>Reach Matt</li>
        <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
        <li><a href={`tel:${PHONE}`}>{phoneShown} (Australia)</a></li>
        <li>Gold Coast, Queensland, Australia</li>
      </ul>
    </>
  )
}

function Footer() {
  const { region, footer } = useCopy()
  return (
    <footer className="hm-foot">
      <div className="hm-wrap">
        <div className="cols">
          <div>
            <a className="hm-logo on-dark" href="#top"><span>On The Edge</span></a>
            <p>{footer.tagline}</p>
            <RegionSwitch />
          </div>
          {region === 'us' ? <FooterUs /> : <FooterAu />}
          <ul>
            <li>The fine print</li>
            <li><Link to="/privacy">Privacy</Link></li>
            <li><Link to="/terms">Terms</Link></li>
            <li><a href="https://support.google.com/business/answer/7163406" target="_blank" rel="noreferrer">Working with a third party on Google</a></li>
          </ul>
        </div>
        {region === 'us' ? (
          <p className="trades">
            Rather do it yourself? The free guides are written for Australian businesses, but the steps are close to the same: <a href="/guides/google-business-profile-setup">set up your Google Business Profile</a>, <a href="/guides/facebook-page-setup">set up a Facebook page</a> and <a href="/guides/lower-your-bounce-rate">keep visitors on your website</a>.
          </p>
        ) : (
          <p className="trades">
            Websites for <a href="/websites-for-tradies">tradies</a>, <a href="/websites-for-driving-instructors">driving instructors</a>, <a href="/websites-for-mechanics">mechanics</a>, <a href="/websites-for-electricians">electricians</a>, <a href="/websites-for-plumbers">plumbers</a>, <a href="/websites-for-cleaners">cleaners</a>, <a href="/websites-for-hairdressers-and-barbers">hair salons and barbers</a>, <a href="/websites-for-landscapers">landscapers</a> and <a href="/websites-for-dog-groomers">dog groomers</a>. Free <a href="/guides">guides and videos</a>: <a href="/guides/google-business-profile-setup">set up your Google profile</a>, <a href="/guides/facebook-page-setup">set up a Facebook page</a>, <a href="/guides/how-to-build-a-website">build a website</a> and <a href="/guides/website-cost-australia">what a website costs</a>.
          </p>
        )}
        <p className="legal">{footer.legal}</p>
      </div>
    </footer>
  )
}

export default function App({ region = 'au' }) {
  const copy = region === 'us' ? US : AU
  useEffect(() => {
    document.title = copy.title
    // Covers arriving here from another page of the site; a fresh load is handled in the <head>.
    if (region === 'au') sendToRegion()
  }, [copy, region])
  return (
    <Copy.Provider value={copy}>
    <div className="hm">
      <Header />
      <main>
        <Hero />
        <Samples />
        <How />
        {region === 'us' && <Proof />}
        <Pricing />
        <Work />
        {region === 'au' && <Proof />}
        {region === 'us' ? <><Ads /><Seo /></> : <><SeoProof /><More /></>}
        <About />
        <Faq />
        {region === 'us' ? <UsContact /> : <Contact />}
      </main>
      <Footer />
      <MobileBar />
    </div>
    </Copy.Provider>
  )
}
