import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from '@formspree/react'
import { AU, US, EMAIL, PHONE } from './home-copy.js'
import { chooseRegion, sendToRegion } from './region.js'
import { HOME_SHOT_FILES, barWidth } from './seo-proof.js'
import TradeBoard from './TradeBoard.jsx'
import ExampleWall from './ExampleWall.jsx'
import { AdStrip } from './SampleAds.jsx'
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
  ['Tap to call from the first screen', 'The number is the biggest thing on the page and it dials when tapped. Texting is one tap too.'],
  ['Call, text and book under the thumb', 'The three buttons stay at the bottom of the phone screen. Book goes to whatever you already use.'],
  null, // the owner's own words, which differ between the two versions (src/home-copy.js)
  ['Your Google rating on the page', 'Your stars and review count sit under the headline and link to your Google listing.'],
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
          <a href="#samples" onClick={close}>Examples</a>
          <a href="#how" onClick={close}>How it works</a>
          <a href="#price" onClick={close}>Pricing</a>
          <a href="#work" onClick={close}>Work</a>
          <a href={region === 'au' ? '/seo-for-small-business' : '#seo'} onClick={close}>SEO</a>
          {region === 'au' ? <Link to="/free-ad" onClick={close}>Ads</Link> : <a href="#ads" onClick={close}>Ads</a>}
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

function HeroForm({ id = 'hm-mobile', subject = 'Free sample request (homepage, top)', how = true }) {
  const [state, submit] = useForm('mgogwzrb')
  if (state.succeeded) return <p className="hform-done" role="status">Done. I&rsquo;ll text you in business hours to ask your trade and suburb.</p>
  return (
    <form className="hform" onSubmit={submit}>
      <input type="hidden" name="_subject" value={subject} />
      <label htmlFor={id}>Your mobile number</label>
      <div className="row">
        <input id={id} name="mobile" type="tel" inputMode="tel" autoComplete="tel" required pattern="[0-9 +()]{8,20}" placeholder="04xx xxx xxx" />
        <button type="submit" className="hm-btn" disabled={state.submitting}>Get my free sample</button>
      </div>
      {state.errors && <p className="small" role="alert">That didn&rsquo;t send. Text me instead on <a href={smsHref(TEXT_BODY)}>{PHONE_SHOWN}</a>.</p>}
      <p className="small">One box. I&rsquo;ll text you to ask your trade and suburb. {how && <>Or text me on <a href={smsHref(TEXT_BODY)}>{PHONE_SHOWN}</a>, or <Link to="/free-sample">see how it works</Link>.</>}</p>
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
  const { region, hero } = useCopy()
  return (
    <section className="hm-hero" id="top">
      <div className="grid">
        <h1>See your website before you pay.</h1>
        <TradeBoard />
        <div className="body">
          <p className="lead">{hero.lead}</p>
          {region === 'us' ? <UsForm id="hm-top" subject="US homepage request (/us, top)" /> : <HeroForm />}
          <ul className="facts">{hero.facts.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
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
        <div className="three">
          {more.map((m) => (
            <div id={m.id} key={m.id}>
              <h3>{m.name}</h3>
              <p className="price">{m.price}</p>
              <p className="text">{m.text}</p>
              <Cta className="link" href={m.href}>{m.cta}</Cta>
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
  const { region, samplesTitle, samplesIntro, examples, price } = useCopy()
  return (
    <section className="hm-samples" id="samples">
      <div className="hm-wrap">
        <h2>{samplesTitle}</h2>
        <p className="intro">{samplesIntro}</p>
        <ExampleWall examples={examples} tiers={price.tiers} us={region === 'us'} />
      </div>
    </section>
  )
}

function Proof() {
  const { proofIntro, ownWords } = useCopy()
  return (
    <section className="hm-proof" id="what">
      <div className="hm-wrap">
        <div className="copy">
          <h2>What every site gets</h2>
          <p className="intro">{proofIntro}</p>
          <dl>{PROOF.map((x) => x || ownWords).map(([h, p]) => <div key={h}><dt>{h}</dt><dd>{p}</dd></div>)}</dl>
        </div>
        <div className="pic"><img src="/img/examples/first-screen.webp" width="780" height="1560" alt="An example roofer's website on a phone. The phone number and rating are on the first screen, with Call, Book and Text buttons along the bottom" loading="lazy" decoding="async" /></div>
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
            <li key={t}><i className="flap" aria-hidden="true">{i + 1}</i><h3>{t}</h3><p>{d}</p></li>
          ))}
        </ol>
      </div>
    </section>
  )
}

// On phones the detail under a plan sits behind a tap; on a computer the button is hidden and the detail always shows (home.css).
function Fold({ children }) {
  const [open, setOpen] = useState(false)
  return <button type="button" className="fold" aria-expanded={open} onClick={() => setOpen(!open)}>{children}</button>
}

function Pricing() {
  const { price } = useCopy()
  return (
    <section className="hm-price" id="price">
      <div className="hm-wrap">
        <h2>Plain prices</h2>
        <p className="intro">{price.intro}</p>
        {price.founders && <p className="founders">{price.founders}</p>}
        <div className="tiers">
          {price.tiers.map((t) => (
            <article className={t.pick ? 'tier pick' : 'tier'} key={t.name}>
              <h3>{t.name}{t.pick && <span className="tag">Recommended</span>}</h3>
              <p className="what">{t.what} <a href={t.see[0]}>{t.see[1]}</a></p>
              <p className="fig">
                <span className="from">{t.from ? 'from' : ''}</span>
                <span className="flaps" role="img" aria-label={t.figure}>{[...t.figure].map((x, i) => <i className={x === ',' ? 'flap thin' : 'flap'} aria-hidden="true" key={i}>{x}</i>)}</span>
                <span className="per">{t.per}</span>
              </p>
              <p className="sum">{t.sum}</p>
              <Cta className={t.pick ? 'hm-btn' : 'hm-btn light'} href={t.href}>{t.cta}</Cta>
              <Fold>What you get</Fold>
              <dl>{t.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
              <p className="best"><b>Best for</b> {t.best}</p>
            </article>
          ))}
        </div>
        <div className="all">
          <div>
            <h3>On all three</h3>
            <ul>{price.all.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <Fold>Leaving, the 90-day promise, what you own and other costs</Fold>
          <dl>{price.terms.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </div>
        <div className="others">
          {price.others.map((p) => (
            <div className="row" key={p.name}>
              <h3>{p.name}</h3>
              <p className="price">{p.price}<span>{p.after}</span></p>
              <p>{p.text}</p>
              <Cta href={p.href} className="link">{p.cta}</Cta>
            </div>
          ))}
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
      </div>
      {work.map((w, i) => (
        <article className={i % 2 ? 'feat flip' : 'feat'} key={w.key}>
          <a className="shot" href={w.href} {...ext(w.href)} aria-label={`Open ${w.name}`}>
            <img src={`/img/work/${w.key}-desk.jpg`} width="1200" height="750" alt={`${w.name} on a computer`} loading="lazy" decoding="async" />
          </a>
          <div className="about">
            <p className="kind">{w.kind}</p>
            <h3>{w.name}</h3>
            <p>{w.text}</p>
            <a className="link" href={w.href} {...ext(w.href)}>{w.cta}</a>
          </div>
        </article>
      ))}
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
        <h2>{proof.title}</h2>
        <p className="pf-intro">{proof.intro}</p>
        <ProofCard p={proof} />
        <div className="pf-end">
          <HomeShots p={proof} />
          <div>
            <p className="pf-note">{proof.note}</p>
            <div className="pf-acts">
              <a className="hm-btn" href="#contact">{proof.cta}</a>
              <a className="pf-link" href="/seo-for-small-business#proof">{proof.more}</a>
            </div>
          </div>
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

// Four sample ads playing in a row. The American page has no ads page of its own, so its prices sit under the row.
function Ads() {
  const { ads } = useCopy()
  return (
    <section className="hm-adband" id="ads">
      <div className="hm-wrap">
        <div className="top">
          <h2>Ads for your business</h2>
          <div>
            <p>{ads.intro}</p>
            <Cta href={ads.href}>{ads.cta}</Cta>
          </div>
        </div>
        <AdStrip ids={['mechanic', 'groomer', 'detailer', 'couch']} to={ads.href.startsWith('/') ? ads.href : null} />
        <p className="made-up">Sample ads for made-up businesses.</p>
        {ads.posting && <p className="posting">{ads.posting} <Link to="/free-ad#posting">See how posting works</Link></p>}
        {ads.list && (
          <>
            <dl>
              {ads.list.map(([name, price, text]) => (
                <div key={name}><dt>{name}<b>{price}</b></dt><dd>{text}</dd></div>
              ))}
            </dl>
            <p className="note">{ads.note}</p>
          </>
        )}
      </div>
    </section>
  )
}

// The bar steps aside while a sign-up form is on the screen, so it never covers the box or the button.
function MobileBar() {
  const { region, cta } = useCopy()
  const bar = useRef(null)
  useEffect(() => {
    const seen = new Set()
    const io = new IntersectionObserver((list) => {
      list.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)))
      bar.current?.classList.toggle('away', seen.size > 0)
    })
    document.querySelectorAll('.hform .hm-btn').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [region])
  if (region === 'us') {
    return (
      <div className="hm-mbar two" ref={bar}>
        <a className="main" href={cta.href}>{cta.header}</a>
        <a href={`mailto:${EMAIL}`}>Email</a>
      </div>
    )
  }
  return (
    <div className="hm-mbar" ref={bar}>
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
      <div className="hm-wrap deal">
        <h3>My side of the deal</h3>
        <div>
          <dl>{about.promises.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
          <p>It is all in writing. <Link to="/terms">Read the terms</Link></p>
        </div>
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
      <div className="hm-wrap cols">
        <h2>{contactTitle}</h2>
        <UsForm id="hm-start" subject="US homepage request (/us, contact)" withBusiness />
        <div className="ways">
          <a className="way" href={`mailto:${EMAIL}`}><b>{EMAIL}</b><span>Email me</span></a>
        </div>
        <div className="ways">
          <a className="way" href={`tel:${PHONE}`}><b>Call {phoneShown}</b><span>An Australian number, so your carrier may charge for it.</span></a>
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
      <div className="hm-wrap cols">
        <div>
          <h2>{contactTitle}</h2>
          <a className="big" href={`tel:${PHONE}`}>{PHONE_SHOWN}</a>
          <p className="hours">Weekdays, 9am to 6pm Queensland time.</p>
          <button className="copy" type="button" onClick={copy}>{copied ? 'Number copied' : 'On a computer? Copy my number'}</button>
        </div>
        <div className="ways">
          <HeroForm id="hm-mobile-end" subject="Free sample request (homepage, bottom)" how={false} />
          <a className="way" href={smsHref(TEXT_BODY)}><b>Text me</b><span>Opens your messages on a phone.</span></a>
          <a className="way" href={`mailto:${EMAIL}`}><b>Email me</b><span>{EMAIL}</span></a>
        </div>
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
        <li><a href="/examples">All example sites</a></li>
        <li><a href="#price">Pricing</a></li>
        <li><a href="#work">Work</a></li>
        <li><a href="/seo-for-small-business">SEO for small business</a></li>
        <li><a href="#faq">Questions</a></li>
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
        <li><a href="/examples">All example sites</a></li>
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
        <About />
        {region === 'us' && <Proof />}
        <Pricing />
        <Work />
        {region === 'au' && <Proof />}
        {region === 'us' ? <><Ads /><Seo /></> : <><Ads /><SeoProof /><More /></>}
        <Faq />
        {region === 'us' ? <UsContact /> : <Contact />}
      </main>
      <Footer />
      <MobileBar />
    </div>
    </Copy.Provider>
  )
}
