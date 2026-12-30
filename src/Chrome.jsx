import { chooseRegion } from './region.js'
import './chrome.css'

// Header and footer shared by the smaller pages (free sample, free ad, referrals, terms and so on).
// The homepage and the generated pages have their own copies in the same look.
const PHONE = '+61468825328'
const PHONE_SHOWN = '0468 825 328'
const EMAIL = 'ontheedgeai@ontheedgeau.com'

export function SiteHead({ links = [['/examples', 'Examples'], ['/guides', 'Guides'], ['/#price', 'Pricing']], cta = ['/free-sample', 'Free sample'] }) {
  return (
    <header className="ch-head">
      <div className="ch-wrap">
        <a className="ch-logo" href="/"><span>On The Edge</span></a>
        <nav aria-label="Main">
          {links.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
          <a className="tel" href={`tel:${PHONE}`}>{PHONE_SHOWN}</a>
          {cta && <a className="ch-cta" href={cta[0]}>{cta[1]}</a>}
        </nav>
      </div>
    </header>
  )
}

export function SiteFoot({ smsBody = "Hi Matt, I'd like a free sample homepage. My business is ", note = '' }) {
  return (
    <footer className="ch-foot">
      <div className="ch-wrap">
        <div className="ch-cols">
          <div>
            <a className="ch-logo" href="/"><span>On The Edge</span></a>
            <p>Websites for small businesses, Australia wide. You see yours before you pay.</p>
          </div>
          <ul>
            <li className="h">Websites</li>
            <li><a href="/examples">All example sites</a></li>
            <li><a href="/websites-for-tradies">Websites by trade</a></li>
            <li><a href="/free-sample">Free sample website</a></li>
            <li><a href="/#price">Pricing</a></li>
          </ul>
          <ul>
            <li className="h">More</li>
            <li><a href="/free-ad">Free ad video</a></li>
            <li><a href="/seo-for-small-business">SEO for small business</a></li>
            <li><a href="/receptionist">Website and phone receptionist</a></li>
            <li><a href="/guides">Guides</a></li>
            <li><a href="/refer">Refer a business, get $250</a></li>
            <li><a href="/us" onClick={() => chooseRegion('us')}>Rest of the world (US$)</a></li>
          </ul>
          <ul>
            <li className="h">Reach Matt</li>
            <li><a href={`sms:${PHONE}?&body=${encodeURIComponent(smsBody)}`}>Text {PHONE_SHOWN}</a></li>
            <li><a href={`tel:${PHONE}`}>Call {PHONE_SHOWN}</a></li>
            <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
          </ul>
        </div>
        <p className="ch-legal">
          Matthew Logan trading as On The Edge. ABN 30 257 537 267. Gold Coast, Queensland. {note}
          <span>
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
            <a href="https://support.google.com/business/answer/7163406" target="_blank" rel="noreferrer">Working with a third party on Google</a>
          </span>
        </p>
      </div>
    </footer>
  )
}

// A plain reading page: dark heading, one column of text.
export function TextPage({ title, lede, actions, children, className = '' }) {
  return (
    <div className={`ch-page ${className}`}>
      <SiteHead />
      <div className="ch-hero">
        <div className="ch-wrap">
          <h1>{title}</h1>
          {lede && <p className="lede">{lede}</p>}
          {actions && <div className="ch-actions">{actions}</div>}
        </div>
      </div>
      <main className="ch-wrap ch-body">{children}</main>
      <SiteFoot />
    </div>
  )
}

// One part of a reading page: its heading on the left, its words on the right.
export function Part({ title, children }) {
  return (
    <section className="ch-part">
      <h2>{title}</h2>
      <div>{children}</div>
    </section>
  )
}
