import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from '@formspree/react'
import './home.css'

const PHONE = '+61468825328'
const PHONE_SHOWN = '0468 825 328'
const EMAIL = 'ontheedgeai@ontheedgeau.com'
const TEXT_BODY = "Hi Matt, I'd like a free sample homepage. My business is "
const smsHref = (body) => `sms:${PHONE}?&body=${encodeURIComponent(body)}`

const SAMPLES = [
  { slug: 'pool-care', trade: 'Pool care', href: '/preview/showcase-pool-care.html' },
  { slug: 'driving-school', trade: 'Driving school' },
  { slug: 'mobile-mechanic', trade: 'Mechanic' },
  { slug: 'dog-groomer', trade: 'Dog groomer' },
  { slug: 'concreter', trade: 'Concreter' },
  { slug: 'removalist', trade: 'Removalist' },
  { slug: 'pest-control', trade: 'Pest control' },
  { slug: 'roofer', trade: 'Roofer' },
]

const WORK = [
  { key: 'gc-massage', name: 'Natalie Barton Remedial Massage', kind: 'Client site, Burleigh Waters, Gold Coast', text: 'A remedial massage therapist who works from a home studio and travels to clients. The first screen lets you pick studio or your place and see the price straight away, with one button to book and one to call.', href: '/clients/gc-massage/', cta: 'Open the site' },
  { key: 'genretro', name: 'Gen Retro Games', kind: 'Online store, my own', text: 'My own retro gaming store, built and run on Shopify: product pages, a games list, buying guides and checkout. It is where I test what actually gets people to buy.', href: 'https://genretrogames.com', cta: 'Visit the store' },
]

const WHY = [
  ['Your prices', 'A new customer wants to know what it costs without scrolling through months of posts.'],
  ['Your suburbs', 'They want to know you come to them before they bother messaging.'],
  ['One button', 'They want to call, text or book in one tap, while they are still comparing you with two others.'],
]

const TRADES = ['Driving schools', 'Mobile mechanics', 'Dog groomers', 'Cleaners', 'Hairdressers and barbers', 'Beauty and nails', 'Concreters', 'Roofers', 'Pest control', 'Removalists', 'Landscapers', 'Electricians', 'Plumbers', 'Carpenters', 'Car detailers', 'Tutors', 'Massage', 'Fencers']

const PROOF = [
  { img: 'call-bar', w: 780, h: 290, alt: 'A red tap-to-call bar showing a phone number, with Text us instead and What is it doing buttons beneath', h3: 'Tap to call from the first screen', p: 'The number is the biggest thing on the page and it dials when tapped. Texting is one tap too. No menus to open, no hunting for a contact page.' },
  { img: 'thumb-bar', w: 780, h: 140, alt: 'A bar fixed to the bottom of a phone screen with Book, Call and Text buttons', h3: 'Call, text and book under the thumb', p: 'On a phone the three buttons stay at the bottom of the screen wherever the visitor has scrolled. Book goes to whatever you already use.' },
  { img: 'owner-words', w: 780, h: 390, alt: "A headline reading Remedial massage, Gold Coast above a plain paragraph in the owner's words", h3: 'Written in your words, for your suburbs', p: 'The page says what you do, where, and what it costs, in plain sentences. Suburbs are named because that is what people search.' },
  { img: 'rating', w: 780, h: 130, alt: 'A line with a star reading Your Google rating and review count show here, linked to your Google listing', h3: 'Your Google rating on the page', p: 'The star rating and review count sit under the headline and link to your Google listing, so the proof is yours, not mine.' },
]

const STEPS = [
  ['You text your trade and suburb', 'Or fill in the free sample form. Nothing else is needed. I start from your Google listing and your Facebook page.'],
  ['I build your homepage, free', 'Within two business days you get a link. It opens a real homepage for your business on your phone.'],
  ['You tell me what to change', 'Or that you do not want it. If not, nothing is owed and the page comes down.'],
  ['It goes live on your own address', 'The domain is registered in your name. After that, you text me changes and I make them within two business days.'],
]

const OTHER_PLANS = [
  { name: 'Own it', price: '$999 once', after: 'first year of hosting included, then $29 a month', text: 'The same site, yours outright from day one: your domain, your files, your copyright. That is $999 for the whole first year, $248 less than paying monthly. No contract.', cta: 'See a free sample first', href: '/free-sample' },
  { name: 'Google Profile Fix', price: '$350 once', after: 'set up this week', text: 'Your Google Business Profile claimed and set up properly: categories, services, suburbs, photos, hours, plus a review QR code. Comes off the Get Found setup if you upgrade within 60 days.', cta: 'Ask about my profile', href: '#contact' },
  { name: 'Quick jobs', price: 'from $49', after: 'fixed price, agreed before I start', text: 'Facebook Page tune-up $149. Website rescue $149 per fix. Review engine $49 a month. Missed-call text-back $149 setup.', cta: 'Ask about a quick job', href: '#contact' },
]

const SAMPLE_ADS = [
  { id: 'mechanic', label: 'Mobile mechanic' },
  { id: 'groomer', label: 'Dog groomer' },
  { id: 'concreter', label: 'Concreter' },
  { id: 'cleaner', label: 'End of lease cleaner' },
  { id: 'driving', label: 'Driving school' },
  { id: 'pest', label: 'Pest control' },
]

const SHORTS = [
  { src: '/video/what-we-do.mp4', poster: '/video/what-we-do.jpg', label: 'What I do', secs: 30 },
  { src: '/social/video-12-how-it-works.mp4', poster: '/video/how-it-works.jpg', label: 'How it works', secs: 26 },
  { src: '/video/what-it-costs.mp4', poster: '/video/what-it-costs.jpg', label: 'What it costs', secs: 28 },
  { src: '/social/video-10-now-doing-ads.mp4', poster: '/video/now-doing-ads.jpg', label: 'Ads as well', secs: 22 },
]

const ADS = [
  { name: 'Ad Pack', price: '$249 once', text: 'Three short videos, three images and the wording for each, made for your business and sized for Facebook and Instagram. You run them yourself. I make the first video free so you can see it before you pay.', cta: 'Ask about an Ad Pack', href: '#contact' },
  { name: 'Ads Kickstart', price: '$399 once', text: 'The Ad Pack, plus I set up one lead campaign in your own ad account on your own card, check it at day 7 and day 14, then hand it over with notes on what to do next.', cta: 'Ask about Ads Kickstart', href: '#contact' },
  { name: 'Ads Care', price: '$249 a month', text: 'I look after your Facebook and Instagram ads every week, make two new ads a month and text you one line a month on what they brought in. No lock-in. Suits a budget of $20 a day or more.', cta: 'Ask about Ads Care', href: '#contact' },
]

const FAQS = [
  ['Do you only build for tradies?', 'Mostly trades and local services: mechanics, driving schools, groomers, concreters, cleaners, salons, massage. It suits any business whose customers find it on Google and then call or text.'],
  ['I already have a site. Can you fix it instead?', 'Yes. Website Rescue is $149 per fix, with the price agreed before I start. If the site is hacked or the platform is dead, I look first and quote after.'],
  ['Can you sort my Google listing on its own?', 'Yes, that is the $350 Google Profile Fix. If you take Get Found within 60 days, the $350 comes off the setup.'],
  ['How long does it take?', 'A free sample homepage in two business days. A full site live on your own domain about a week after you say yes, sooner if you send photos and prices quickly.'],
  ['Who owns the site and the domain?', 'The domain is registered in your name with your ABN from day one. On Get Found the files and copyright are yours after 12 monthly payments. Leave earlier and you keep the domain, and you can take the files by paying the rest of the 12 payments, never more than $948. On Own it they are yours from the start.'],
  ['Is there a contract?', "No lock-in. Cancel Get Found any time with 30 days' notice, and there is no exit fee. The monthly price is fixed for the first 12 months, and the domain stays yours. Own it has no term at all."],
]

function Cta({ href, className = 'hm-btn', children }) {
  return href.startsWith('/') ? <Link className={className} to={href}>{children}</Link> : <a className={className} href={href}>{children}</a>
}

function Header() {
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
          <a href="#ads" onClick={close}>Ads</a>
          <a href="#work" onClick={close}>Work</a>
          <a href="#faq" onClick={close}>Questions</a>
          <a href="/guides">Guides</a>
          <a href="#contact" onClick={close}>Contact</a>
        </nav>
        <a className="tel" href={`tel:${PHONE}`}>{PHONE_SHOWN}</a>
        <Link className="hm-btn small" to="/free-sample">Free sample</Link>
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

function Hero() {
  return (
    <section className="hm-hero" id="top">
      <div className="hm-wrap grid">
        <div className="copy">
          <h1>See your website before you pay.</h1>
          <div className="rule" aria-hidden="true" />
          <p className="lead">I build your homepage first, free, within two business days, with your real business details. Like it and it goes live for $299, then $79 a month with no lock-in. Do not like it and you owe nothing.</p>
          <HeroForm />
          <ul className="facts">
            <li>Websites for small businesses, Australia wide</li>
            <li>One person on the Gold Coast, so you deal with me</li>
            <li>ABN 30 257 537 267</li>
          </ul>
        </div>
        <div className="phones3d" aria-hidden="true">
          <img className="still" src="/video/hero-phones.jpg" width="888" height="688" alt="" />
          <video autoPlay muted loop playsInline preload="auto" poster="/video/hero-phones.jpg" width="888" height="688">
            <source src="/video/hero-phones.mp4" type="video/mp4" />
          </video>
        </div>
      </div>
    </section>
  )
}

function Shorts() {
  return (
    <section className="hm-shorts" id="watch">
      <div className="hm-wrap">
        <h2>The short version</h2>
        <p className="intro">Four videos, each under 30 seconds. Tap one and turn the sound on.</p>
        <div className="strip">
          {SHORTS.map((v) => (
            <figure key={v.src}>
              <video controls preload="none" playsInline poster={v.poster} src={v.src} aria-label={`${v.label}, a ${v.secs} second video with a voice-over`} />
              <figcaption>{v.label}<span>{v.secs} seconds</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

function Samples() {
  return (
    <section className="hm-samples" id="samples">
      <div className="hm-wrap">
        <h2>Eight trades, eight sample sites</h2>
        <p className="intro">Each one is a made-up business built to show the idea. Tap one to open it. Yours would carry your name, your suburbs and your prices.</p>
        <div className="strip">
          {SAMPLES.map((s) => (
            <a key={s.slug} href={s.href || `/preview/sample-${s.slug}.html`}>
              <div className="hm-phone"><img src={`/img/samples/${s.slug}.webp`} width="390" height="844" alt={`Sample homepage for a ${s.trade.toLowerCase()}`} loading="lazy" decoding="async" /></div>
              <span>{s.trade}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function Proof() {
  return (
    <section className="hm-proof" id="what">
      <div className="hm-wrap">
        <h2>What every site gets</h2>
        <div className="grid">
          {PROOF.map((m) => (
            <div className="item" key={m.img}>
              <div className="shot"><img src={`/img/proof/${m.img}.jpg`} width={m.w} height={m.h} alt={m.alt} loading="lazy" decoding="async" /></div>
              <h3>{m.h3}</h3>
              <p>{m.p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function How() {
  return (
    <section className="hm-how" id="how">
      <div className="hm-wrap">
        <h2>How it works</h2>
        <ol>
          {STEPS.map(([t, d], i) => (
            <li key={t}><span className="n">{i + 1}</span><h3>{t}</h3><p>{d}</p></li>
          ))}
        </ol>
        <div className="bubble"><b>You, to {PHONE_SHOWN}</b>Hi Matt, I'd like a free sample homepage. My business is Joe's Plumbing in Nerang.</div>
      </div>
    </section>
  )
}

function Pricing() {
  return (
    <section className="hm-price" id="price">
      <div className="hm-wrap">
        <h2>Plain prices</h2>
        <p className="intro">Fixed prices, no GST added, nothing to pay until you have seen your homepage.</p>
        <div className="cols">
          <div className="main">
            <h3>Get Found</h3>
            <p className="fig"><span className="n">$79</span><span className="per">a month, no lock-in</span></p>
            <p className="sum">Plus $299 once, when your site goes live. That is <b>$378 for the first month</b> and <b>$1,247 for a full year</b>.</p>
            <ul>
              <li>A site of up to five pages on a domain in your name</li>
              <li>Tap-to-call, a quote form and your Google rating up front</li>
              <li>Your Google Business Profile set up properly</li>
              <li>Hosting, security and small changes within two business days</li>
              <li>No real enquiry in 90 days and the monthly stops until one comes</li>
              <li>Cancel any time on 30 days' notice, with no exit fee</li>
            </ul>
            <Link className="hm-btn light" to="/free-sample">See a free sample first</Link>
            <p className="note">The domain is in your name from day one. The $79 is fixed for the first 12 months. After 12 monthly payments the files and copyright are yours. Leave earlier and you keep the domain, and taking the files with you never costs more than $948.</p>
          </div>
          <div className="others">
            {OTHER_PLANS.map((p) => (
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
  const ext = (href) => (href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})
  return (
    <section className="hm-work" id="work">
      <div className="hm-wrap">
        <h2>Recent work</h2>
        <p className="intro">Two live sites you can open and use. The sample sites above show what yours could look like for your trade.</p>
        {WORK.map((w, i) => (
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

function Why() {
  return (
    <section className="hm-why" id="why">
      <div className="hm-wrap cols">
        <div className="vid">
          <video controls preload="none" playsInline poster="/video/see-it-before-you-pay.jpg" src="/video/see-it-before-you-pay.mp4" aria-label="The offer explained in 27 seconds" />
          <p>The offer in 27 seconds.</p>
        </div>
        <div className="text">
          <h2>A Facebook page is not a website</h2>
          <p className="intro">A Facebook page is great for regulars. A new customer comparing three businesses is looking for three things, fast.</p>
          <ul>
            {WHY.map(([t, d]) => (<li key={t}><h3>{t}</h3><p>{d}</p></li>))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Guarantee() {
  return (
    <section className="hm-band" id="guarantee">
      <div className="hm-wrap cols">
        <h2>No enquiry in 90 days? The monthly fee stops.</h2>
        <div>
          <p>If your site and Google profile have not brought you a real enquiry within 90 days of going live, the $79 a month pauses until one comes. Your site stays online.</p>
          <p className="small">A real enquiry is a call of 60 seconds or more, a form or a Google message from a new customer. It is not a promise about Google rankings or a number of jobs.</p>
        </div>
      </div>
    </section>
  )
}

function Ads() {
  return (
    <section className="hm-ads" id="ads">
      <div className="hm-wrap">
        <div className="head">
          <div>
            <h2>Ads for your business</h2>
            <p className="intro">A website waits to be found. Ads go and find people. I make short videos and images for Facebook and Instagram, and I can set them up and run them for you.</p>
          </div>
          <div className="eg" aria-hidden="true">
            <img src="/img/ads/ad-video.jpg" width="540" height="960" alt="" loading="lazy" decoding="async" />
            <img src="/img/ads/ad-offer.png" width="540" height="540" alt="" loading="lazy" decoding="async" />
            <img src="/img/ads/ad-price.png" width="540" height="540" alt="" loading="lazy" decoding="async" />
          </div>
        </div>
        <p className="cap">Above: ads I made for On The Edge.</p>
        <div className="samples">
          <h3>Sample ads, by trade</h3>
          <p className="note">Each one is a sample for a made-up business, about 25 seconds, with sound. Yours uses your name, your prices and your own photos or clips.</p>
          <div className="strip">
            {SAMPLE_ADS.map((v) => (
              <figure key={v.id}>
                <video controls preload="none" playsInline poster={`/social/sample-ad-${v.id}.jpg`} src={`/social/sample-ad-${v.id}.mp4`} aria-label={`Sample ad for a made-up ${v.label.toLowerCase()}`} />
                <figcaption>{v.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
        <div className="rows">
          {ADS.map((a) => (
            <div className="row" key={a.name}>
              <h3>{a.name}</h3>
              <p className="price">{a.price}</p>
              <p className="text">{a.text}</p>
              <a className="link" href={a.href}>{a.cta}</a>
            </div>
          ))}
        </div>
        <ul className="rules">
          <li>The ad account and the card are yours. You pay Facebook directly for the ad spend, and my fee is separate.</li>
          <li>I do not promise a number of leads or sales. Nobody honestly can. I promise the work, and you see every ad before it runs.</li>
          <li>Fixed prices, no GST added.</li>
        </ul>
      </div>
    </section>
  )
}

function Trades() {
  return (
    <section className="hm-trades" id="trades">
      <div className="hm-wrap">
        <h2>Who I build for</h2>
        <p className="intro">Any business whose customers find it on Google and then call or text. If yours is not here, ask.</p>
        <ul>{TRADES.map((t) => <li key={t}>{t}</li>)}</ul>
      </div>
    </section>
  )
}

function Refer() {
  return (
    <section className="hm-refer">
      <div className="row">
        <div>
          <h2>Know a business with no website?</h2>
          <p>Send them my way. If they become a client, I pay you $250 once they have paid, and I tell them about the fee up front.</p>
        </div>
        <Link className="hm-btn" to="/refer">How referrals work</Link>
      </div>
    </section>
  )
}

function MobileBar() {
  return (
    <div className="hm-mbar">
      <Link className="main" to="/free-sample">Free sample</Link>
      <a href={smsHref(TEXT_BODY)}>Text</a>
      <a href={`tel:${PHONE}`}>Call</a>
    </div>
  )
}

function About() {
  return (
    <section className="hm-about" id="about">
      <div className="hm-wrap cols">
        <div className="text">
          <h2>Who you are dealing with</h2>
          <p><b>Matthew Logan</b> builds every site from the Gold Coast, for trades and small businesses anywhere in Australia. I started with free sample homepages for businesses that only had a Facebook page.</p>
          <p>That is still the deal: see it first, pay nothing unless you want it. Every site goes on a domain in your name, and small changes are done within two business days.</p>
        </div>
        <dl>
          <div><dt>Based</dt><dd>Gold Coast, Queensland</dd></div>
          <div><dt>Works with</dt><dd>Small businesses, Australia wide</dd></div>
          <div><dt>Size</dt><dd>One person, no staff</dd></div>
          <div><dt>Phone</dt><dd><a href={`tel:${PHONE}`}>{PHONE_SHOWN}</a></dd></div>
          <div><dt>ABN</dt><dd>30 257 537 267</dd></div>
        </dl>
      </div>
    </section>
  )
}

function Faq() {
  return (
    <section className="hm-faq" id="faq">
      <div className="hm-wrap">
        <h2>Things people ask first</h2>
        <div className="qs">
          {FAQS.map(([q, a]) => (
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

function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = () => {
    const done = () => { setCopied(true); setTimeout(() => setCopied(false), 1800) }
    try { navigator.clipboard.writeText(PHONE_SHOWN).then(done, () => {}) } catch (e) { /* number stays visible to copy by hand */ }
  }
  return (
    <section className="hm-contact" id="contact">
      <div className="hm-wrap">
        <h2>Tell me your trade and your suburb. I will do the rest.</h2>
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

function Footer() {
  return (
    <footer className="hm-foot">
      <div className="hm-wrap">
        <div className="cols">
          <div>
            <a className="hm-logo on-dark" href="#top"><span>On The Edge</span></a>
            <p>Websites for small businesses, Australia wide. You see yours before you pay.</p>
          </div>
          <ul>
            <li>Site</li>
            <li><Link to="/free-sample">Free sample</Link></li>
            <li><a href="#samples">Samples</a></li>
            <li><a href="#price">Pricing</a></li>
            <li><a href="#work">Work</a></li>
            <li><Link to="/refer">Refer a mate</Link></li>
          </ul>
          <ul>
            <li>Reach Matt</li>
            <li><a href={smsHref(TEXT_BODY)}>Text {PHONE_SHOWN}</a></li>
            <li><a href={`tel:${PHONE}`}>Call {PHONE_SHOWN}</a></li>
            <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            <li><a href="/web-design-gold-coast">Web design on the Gold Coast</a></li>
            <li>Gold Coast, Queensland</li>
          </ul>
          <ul>
            <li>The fine print</li>
            <li><Link to="/privacy">Privacy</Link></li>
            <li><Link to="/terms">Terms</Link></li>
            <li><a href="https://support.google.com/business/answer/7163406" target="_blank" rel="noreferrer">Working with a third party on Google</a></li>
          </ul>
        </div>
        <p className="trades">
          Websites for <a href="/websites-for-tradies">tradies</a>, <a href="/websites-for-driving-instructors">driving instructors</a>, <a href="/websites-for-mechanics">mechanics</a>, <a href="/websites-for-electricians">electricians</a>, <a href="/websites-for-plumbers">plumbers</a>, <a href="/websites-for-cleaners">cleaners</a>, <a href="/websites-for-hairdressers-and-barbers">hair salons and barbers</a>, <a href="/websites-for-landscapers">landscapers</a> and <a href="/websites-for-dog-groomers">dog groomers</a>. Free <a href="/guides">guides and videos</a>: <a href="/guides/google-business-profile-setup">set up your Google profile</a>, <a href="/guides/facebook-page-setup">set up a Facebook page</a>, <a href="/guides/how-to-build-a-website">build a website</a> and <a href="/guides/website-cost-australia">what a website costs</a>.
        </p>
        <p className="legal">Matthew Logan trading as On The Edge. ABN 30 257 537 267. Gold Coast, Queensland. No GST is added to any price.</p>
      </div>
    </footer>
  )
}

export default function App() {
  useEffect(() => {
    document.title = 'On The Edge: websites for Australian small businesses'
  }, [])
  return (
    <div className="hm">
      <Header />
      <main>
        <Hero />
        <Samples />
        <Shorts />
        <Why />
        <Proof />
        <How />
        <Pricing />
        <Guarantee />
        <Ads />
        <Work />
        <Trades />
        <About />
        <Faq />
        <Refer />
        <Contact />
      </main>
      <Footer />
      <MobileBar />
    </div>
  )
}
