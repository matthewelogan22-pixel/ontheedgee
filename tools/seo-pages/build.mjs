// Writes the static SEO pages and the per-route HTML shells, then the sitemap and the Vercel rewrites.
// Run: node tools/seo-pages/build.mjs   (then npm run build). Output files are committed.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { TRADES, HUB, GOLD_COAST, SEO_SERVICE, ROUTES, SHARED_FAQ, TIMING_FAQ, PRICE_LINE, STAND_LINE, HUB_SHOTS } from './content.mjs'
import { GUIDES as WEBSITE_GUIDES, GUIDES_INDEX } from './guides.mjs'
import { SETUP_GUIDES } from './guides-setup.mjs'
import { PROOF_AU, STORE_NOW, PROOF_SHOT_FILES, barWidth, count } from '../../src/seo-proof.js'
import { EXAMPLES, cover } from '../../src/examples.js'

const GUIDES = [...SETUP_GUIDES, ...WEBSITE_GUIDES]
// Length and transcript of each guide video. Written by brand/video/guides/make.py in the outreach repo.
const VIDEOS = JSON.parse(fs.readFileSync(new URL('./videos.json', import.meta.url), 'utf8'))

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const SITE = 'https://ontheedge.app'
const PHONE = '+61468825328'
const PHONE_SHOWN = '0468 825 328'
const SMS = (body) => `sms:${PHONE}?&body=${encodeURIComponent(body)}`
const TODAY = new Date().toISOString().slice(0, 10)

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const ld = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`

const PROVIDER = {
  '@type': 'ProfessionalService',
  '@id': `${SITE}/#business`,
  name: 'On The Edge',
  url: `${SITE}/`,
  telephone: '+61 468 825 328',
  founder: { '@type': 'Person', name: 'Matthew Logan' },
  address: { '@type': 'PostalAddress', addressLocality: 'Gold Coast', addressRegion: 'QLD', addressCountry: 'AU' },
  areaServed: { '@type': 'Country', name: 'Australia' },
}

function head({ title, desc, slug, extraLd = [], extraCss = [] }) {
  const url = `${SITE}/${slug}`
  return `<!doctype html>
<html lang="en-AU">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#17181a" />
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(desc)}" />
    <link rel="canonical" href="${url}" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="On The Edge" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(desc)}" />
    <meta property="og:image" content="${SITE}/og-image.png" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Red+Hat+Display:wght@500;700&family=Red+Hat+Text:wght@400;500;700&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="/src/seo/page.css" />${extraCss.map((href) => `\n    <link rel="stylesheet" href="${href}" />`).join('')}
    ${extraLd.map(ld).join('\n    ')}
    <script>window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };</script>
    <script defer src="/_vercel/insights/script.js"></script>
  </head>`
}

const HEADER = `
  <header class="sp-head">
    <div class="sp-wrap">
      <a class="sp-logo" href="/"><span>On The Edge</span></a>
      <nav aria-label="Main">
        <a href="/examples">Examples</a>
        <a href="/websites-for-tradies">Trades</a>
        <a href="/guides">Guides</a>
        <a href="/#price">Pricing</a>
        <a class="tel" href="tel:${PHONE}">${PHONE_SHOWN}</a>
        <a class="sp-btn sp-btn-sm" href="/free-sample">Free sample</a>
      </nav>
    </div>
  </header>`

function footer() {
  const tradeLinks = TRADES.map((t) => `<li><a href="/${t.slug}">${esc(t.short)}</a></li>`).join('')
  return `
  <footer class="sp-foot">
    <div class="sp-wrap">
      <div class="sp-foot-cols">
        <div>
          <a class="sp-logo" href="/"><span>On The Edge</span></a>
          <p>Websites for small businesses, Australia wide. You see yours before you pay.</p>
        </div>
        <ul><li class="h">Websites by trade</li><li><a href="/examples">All example sites</a></li><li><a href="/websites-for-tradies">All tradies</a></li>${tradeLinks}</ul>
        <ul><li class="h">Guides</li>${GUIDES.slice(0, 8).map((g) => `<li><a href="/${g.slug}">${esc(g.short)}</a></li>`).join('')}<li><a href="/guides">All ${GUIDES.length} guides</a></li></ul>
        <ul><li class="h">Reach Matt</li><li><a href="${SMS("Hi Matt, I'd like a free sample homepage. My business is ")}">Text ${PHONE_SHOWN}</a></li><li><a href="tel:${PHONE}">Call ${PHONE_SHOWN}</a></li><li><a href="/web-design-gold-coast">Gold Coast, Queensland</a></li><li><a href="/seo-for-small-business">SEO for small business</a></li><li><a href="/refer">Refer a business, get $250</a></li></ul>
      </div>
      <p class="sp-legal">Matthew Logan trading as On The Edge. ABN 30 257 537 267. Gold Coast, Queensland. No GST is added to any price. <a href="/privacy">Privacy</a> · <a href="/terms">Terms</a></p>
    </div>
  </footer>
  <div class="sp-bar"><a href="/free-sample">Free sample</a><a href="${SMS("Hi Matt, I'd like a free sample homepage. My business is ")}">Text</a><a href="tel:${PHONE}">Call</a></div>`
}

// show: key of the example site pictured beside the headline.
// priceFirst: the price and buttons come straight after the first line, so a phone shows them without scrolling.
function heroBlock({ h1, lead, crumbs, smsBody, show, priceFirst }) {
  const crumbHtml = crumbs.map(([href, label], i) => (i < crumbs.length - 1 ? `<a href="${href}">${esc(label)}</a>` : `<span aria-current="page">${esc(label)}</span>`)).join(' <span class="sep">/</span> ')
  const eg = show && EXAMPLES.find((e) => e.key === show)
  if (show && !eg) throw new Error(`no example site called ${show}`)
  const paras = lead.map((p, i) => `<p class="${i === 0 ? 'sp-lead' : 'sp-sub'}">${esc(p)}</p>`)
  const price = `<p class="sp-price-line">${eg ? 'Get Found plan: ' : ''}${esc(PRICE_LINE)}</p>`
  const [above, below] = priceFirst ? [[paras[0], price], paras.slice(1)] : [paras, [price]]
  return `
    <section class="sp-hero">
      <div class="sp-wrap">
        <nav class="sp-crumbs" aria-label="Breadcrumb">${crumbHtml}</nav>
        <div${eg ? ' class="sp-hero-show"' : ''}>
          <div>
            <h1>${esc(h1)}</h1>
            ${above.join('\n            ')}
            <div class="sp-ctas">
              <a class="sp-btn" href="/free-sample">Get my free sample homepage</a>
              <a class="sp-btn sp-btn-ghost" href="${SMS(smsBody)}">Text Matt on ${PHONE_SHOWN}</a>
            </div>
            ${below.join('\n            ')}
          </div>${eg ? `
          <a class="sp-eg-site" href="${eg.href}"><span class="pic"><img src="${cover(eg.key, 'desk')}" width="1100" height="688" alt="First screen of the ${esc(eg.name)} example website" fetchpriority="high" /></span><span class="cap"><span>${esc(eg.name)}, made up. ${STAND_LINE}</span><b>Open the example</b></span></a>` : ''}
        </div>
      </div>
    </section>`
}

const HOW = `
    <section class="sp-sec sp-how">
      <div class="sp-wrap">
        <h2>How it works</h2>
        <ol class="sp-steps">
          <li><b>Tell me your trade and suburb.</b> One text or the short form. I look up your business and your Google listing.</li>
          <li><b>I build your homepage, free.</b> Within two business days you get a link that opens a real homepage for your business on your phone.</li>
          <li><b>Like it, and it goes live.</b> On your own domain, which you buy in your name and I connect. After that you text me changes and I make them within two business days.</li>
        </ol>
      </div>
    </section>`

const PRICE = `
    <section class="sp-sec sp-price" id="price">
      <div class="sp-wrap sp-price-grid">
        <div>
          <h2>Plain prices</h2>
          <p class="sp-big"><span class="sp-flaps" aria-hidden="true"><i>$</i><i>7</i><i>9</i></span><span class="sp-vh">$79</span> a month on Get Found</p>
          <p>Plus $299 once, when your site goes live. That is $378 for the first month and $1,247 for a full year. No lock-in, no GST added. You buy your own domain, usually under $30 a year.</p>
        </div>
        <ul class="sp-ticks">
          <li>Up to five pages, built for phones first</li>
          <li>Tap-to-call and a quote form on every page</li>
          <li>Your Google Business Profile set up properly</li>
          <li>Hosting, security and small changes within two business days</li>
          <li>No real enquiry in 90 days and the monthly stops until one comes</li>
          <li>Rather own it outright? $999 once, then $29 a month</li>
        </ul>
        <div class="sp-also">
          <div><h3>Stand Out</h3><p>Animated, and built around your trade. $699 once when it goes live, then $129 a month.</p><a href="/examples#animated">See animated examples</a></div>
          <div><h3>Custom</h3><p>An online shop, bookings, 3D or film. From $4,500 once, with a fixed price in writing first.</p><a href="/examples#custom">How Custom works</a></div>
        </div>
      </div>
    </section>`

function faqBlock(title, items) {
  return `
    <section class="sp-sec sp-faq">
      <div class="sp-wrap">
        <h2>${esc(title)}</h2>
        ${items.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n        ')}
      </div>
    </section>`
}

const faqLd = (items) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) })
const crumbLd = (crumbs) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs.map(([href, label], i) => ({ '@type': 'ListItem', position: i + 1, name: label, item: `${SITE}${href === '/' ? '/' : href}` })) })
const serviceLd = (name, slug) => ({ '@context': 'https://schema.org', '@type': 'Service', name, serviceType: 'Website design', url: `${SITE}/${slug}`, provider: PROVIDER, areaServed: { '@type': 'Country', name: 'Australia' },
  offers: [
    { '@type': 'Offer', name: 'Get Found', price: '299', priceCurrency: 'AUD', description: '$299 when the site goes live, then $79 a month, no lock-in. Free sample homepage first.' },
    { '@type': 'Offer', name: 'Stand Out', price: '699', priceCurrency: 'AUD', description: 'An animated website. $699 when it goes live, then $129 a month, no lock-in. Free sample homepage first.' },
    { '@type': 'Offer', name: 'Custom', priceSpecification: { '@type': 'PriceSpecification', minPrice: '4500', priceCurrency: 'AUD' }, description: 'A custom website from $4,500 once, with the first year of hosting included.' },
  ] })

const CTA_BAND = `
    <section class="sp-band">
      <div class="sp-wrap">
        <h2>See your homepage before you pay anything</h2>
        <p>Tell me your business name and suburb. Within two business days you get a link to a homepage built for you.</p>
        <div class="sp-ctas"><a class="sp-btn sp-btn-light" href="/free-sample">Get my free sample homepage</a><a class="sp-btn sp-btn-ghost-light" href="tel:${PHONE}">Call ${PHONE_SHOWN}</a></div>
      </div>
    </section>`

// Longer sections shared by the trade pages, the tradies hub and the Gold Coast page.
const part = (s) => `<div class="sp-part"><h2>${inline(s.h2)}</h2><div>${s.body.map(block).join('\n        ')}</div></div>`
function moreBlock(t) {
  if (!t.more) return ''
  return `
    <section class="sp-sec">
      <div class="sp-wrap"><div class="sp-article">
        ${t.more.map(part).join('\n        ').replaceAll('class="sp-table"', 'class="sp-table fit"')}
        ${t.sources ? `<p class="sp-sources">Checked ${niceDate(t.updated)} against: ${t.sources.map(([l, u]) => `<a href="${u}" rel="noopener">${esc(l)}</a>`).join(', ')}.</p>` : ''}
      </div></div>
    </section>`
}

function tradePage(t) {
  const crumbs = [['/', 'Home'], ['/websites-for-tradies', 'Websites for tradies'], [`/${t.slug}`, t.short]]
  const faq = [...t.faq, ...SHARED_FAQ]
  const others = TRADES.filter((o) => o.slug !== t.slug).map((o) => `<li><a href="/${o.slug}">${esc(o.short)}</a></li>`).join('')
  const sample = t.example
    ? `<p class="sp-sample">${t.example.map((k) => EXAMPLES.find((e) => e.key === k)).map((e) => `<a href="${e.href}">${esc(e.name)}</a>`).join(' and ')} ${t.example.length > 1 ? 'are made-up businesses' : 'is a made-up business'}, built to show what yours could look like. <a href="/examples">See all my examples</a>.</p>`
    : t.sample
    ? `<p class="sp-sample">See an example: <a href="${t.sample.href}">a sample ${esc(t.sample.label)} website</a>. It is a made-up business, built to show what yours could look like.</p>`
    : `<p class="sp-sample">Want to see one for your business? <a href="/free-sample">Ask for a free sample homepage</a> and I will build it with your real details.</p>`
  // Longer trade pages: extra sections in the same blocks as the guides, with a picture of the sample beside the link.
  const shot = t.shot ? `<a class="sp-shot" href="${t.sample.href}"><img src="${t.shot.src}" width="390" height="844" alt="${esc(t.shot.alt)}" loading="lazy" decoding="async" /></a>` : ''
  const more = moreBlock(t)
  return `${head({ title: t.title, desc: t.desc, slug: t.slug, extraLd: [serviceLd(t.h1, t.slug), faqLd(faq), crumbLd(crumbs)] })}
  <body>${HEADER}
  <main>${heroBlock({ h1: t.h1, lead: t.lead, crumbs, smsBody: `Hi Matt, I'd like a free sample homepage. My business is `, show: t.example?.[0] })}
    <section class="sp-sec">
      <div class="sp-wrap sp-two">
        <h2>${esc(t.checksTitle)}</h2>
        <ul class="sp-checks">${t.checks.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
      </div>
    </section>
    <section class="sp-sec sp-alt">
      <div class="sp-wrap">
        <h2>${esc(t.featuresTitle)}</h2>
        <dl class="sp-feats">${t.features.map(([h, p]) => `<div><dt>${esc(h)}</dt><dd>${esc(p)}</dd></div>`).join('')}</dl>
        ${shot}${sample}
      </div>
    </section>${more}${HOW}${PRICE}${faqBlock(`Questions ${t.short.toLowerCase()} ask`, faq)}
    <section class="sp-sec sp-more">
      <div class="sp-wrap">
        <h2>Websites for other trades</h2>
        <ul class="sp-links">${others}<li><a href="/websites-for-tradies">All tradies</a></li></ul>
      </div>
    </section>${CTA_BAND}
  </main>${footer()}
  </body>
</html>
`
}

// A real site of Matt's own on the Gold Coast and tradie pages. The figures come from src/seo-proof.js.
function realSite() {
  const { figures } = STORE_NOW.au
  const clicks = figures.find(([, label]) => label.startsWith('clicks from Google'))
  if (!clicks) throw new Error('no Google clicks figure in seo-proof.js')
  return `
    <section class="sp-sec">
      <div class="sp-wrap sp-two">
        <h2>A real one you can open</h2>
        <div><p>Gen Retro Games is my own online store, not a client. I built it and did its SEO: ${esc(clicks[0])} ${esc(clicks[1])} 2026. Results vary.</p>
        <p><a href="https://genretrogames.com" rel="noopener">Visit the store</a> or <a href="/#work">see more of my work</a>.</p></div>
      </div>
    </section>`
}

function hubPage(h) {
  const crumbs = [['/', 'Home'], [`/${h.slug}`, 'Websites for tradies']]
  const faq = [...h.faq, ...SHARED_FAQ, ...TIMING_FAQ]
  const tradeList = TRADES.map((t) => `<li><a href="/${t.slug}"><b>${esc(t.short)}</b><span>${esc(t.checks[0])}</span></a></li>`).join('')
  const shots = HUB_SHOTS.map((key) => EXAMPLES.find((e) => e.key === key)).map((e) => `<li><a href="${e.href}"><span class="pic"><img src="${cover(e.key, 'desk')}" width="1100" height="688" alt="First screen of the ${esc(e.name)} example website" loading="lazy" decoding="async" /></span><b>${esc(e.trade)}</b><small>${esc(e.name)}</small></a></li>`).join('')
  return `${head({ title: h.title, desc: h.desc, slug: h.slug, extraLd: [serviceLd('Websites for tradies', h.slug), faqLd(faq), crumbLd(crumbs)] })}
  <body>${HEADER}
  <main>${heroBlock({ h1: h.h1, lead: h.lead, crumbs, smsBody: `Hi Matt, I'd like a free sample homepage. My business is `, show: 'builder', priceFirst: true })}${realSite()}
    <section class="sp-sec">
      <div class="sp-wrap">
        <h2>What every tradie website needs</h2>
        <dl class="sp-feats">${h.musts.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>
      </div>
    </section>
    <section class="sp-sec sp-alt">
      <div class="sp-wrap">
        <h2>Websites by trade</h2>
        <ul class="sp-trades">${tradeList}</ul>
        <p class="sp-note">On the Gold Coast? <a href="/web-design-gold-coast">See how I work locally</a>.</p>
      </div>
    </section>
    <section class="sp-sec">
      <div class="sp-wrap">
        <h2>Open one on your phone</h2>
        <p class="sp-note">These are made-up businesses, built to show what yours could look like. There is also a <a href="/preview/sample-pest-control.html">pest control sample</a>, and <a href="/examples">all my examples are here</a>.</p>
        <ul class="sp-shots">${shots}</ul>
      </div>
    </section>${moreBlock(h)}${HOW}${PRICE}${faqBlock('Questions tradies ask', faq)}${CTA_BAND}
  </main>${footer()}
  </body>
</html>
`
}

function goldCoastPage(g) {
  const crumbs = [['/', 'Home'], [`/${g.slug}`, 'Web design Gold Coast']]
  const faq = [...g.faq, ...SHARED_FAQ, ...TIMING_FAQ]
  const local = { ...PROVIDER, '@context': 'https://schema.org', description: g.desc, areaServed: [{ '@type': 'City', name: 'Gold Coast' }, { '@type': 'Country', name: 'Australia' }] }
  return `${head({ title: g.title, desc: g.desc, slug: g.slug, extraLd: [local, faqLd(faq), crumbLd(crumbs)] })}
  <body>${HEADER}
  <main>${heroBlock({ h1: g.h1, lead: g.lead, crumbs, smsBody: `Hi Matt, I'm on the Gold Coast and I'd like a free sample homepage. My business is `, show: 'roofer', priceFirst: true })}${realSite()}
    <section class="sp-sec">
      <div class="sp-wrap">
        <h2>What you get</h2>
        <dl class="sp-feats">${g.points.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>
      </div>
    </section>
    <section class="sp-sec sp-alt">
      <div class="sp-wrap sp-two">
        <h2>Anywhere on the Gold Coast</h2>
        <div><p>${g.areas.map(esc).join(', ')}, and every suburb in between. Not on the Gold Coast? I build for businesses all over Australia.</p>
        <p>See <a href="/websites-for-tradies">websites for tradies</a>, or browse by trade: ${TRADES.map((t) => `<a href="/${t.slug}">${esc(t.short.toLowerCase())}</a>`).join(', ')}.</p></div>
      </div>
    </section>
    <figure class="sp-fig"><img src="/img/burleigh-heads-960.jpg" width="960" height="643" alt="The beach and Norfolk pines at Burleigh Heads on the Gold Coast" loading="lazy" decoding="async" /><figcaption>Burleigh Heads. Photo: <a href="https://commons.wikimedia.org/w/index.php?curid=35488852" rel="noopener">Nick Pitsas, CSIRO</a>, <a href="https://creativecommons.org/licenses/by/3.0/" rel="noopener">CC BY 3.0</a></figcaption></figure>${moreBlock(g)}${HOW}${PRICE}${faqBlock('Questions Gold Coast businesses ask', faq)}${CTA_BAND}
  </main>${footer()}
  </body>
</html>
`
}

// Proof from Matt's own store (src/seo-proof.js), same markup as the homepage's (src/App.jsx) and the same
// styles (src/seo-proof.css). Screenshots are marked so vite.config.js can leave out any file not in public/proof/.
function proofSection(p, smsBody) {
  const shots = PROOF_SHOT_FILES.map((file) => `
          <!--proof-shot:${file}--><figure class="pf-shot"><a href="/proof/${file}"><img src="/proof/${file}" alt="${esc(p.shots[file].alt)}" loading="lazy" decoding="async" /></a><figcaption>${esc(p.shots[file].caption)}</figcaption></figure><!--/proof-shot-->`).join('')
  const bars = p.bars.map((b) => `
            <div class="pf-group"><p class="pf-group-t">${esc(b.group)}</p>${[b.before, b.after].map(([label, n], i) => `
              <div class="pf-row"><span class="pf-label">${esc(label)}</span><span class="pf-track"><span class="${i ? 'pf-bar' : 'pf-bar was'}" aria-hidden="true" style="width:${barWidth(n, b.max)}"></span><span class="pf-val">${count(n)}</span></span></div>`).join('')}
            </div>`).join('')
  return `
    <section class="sp-sec sp-alt" id="proof">
      <div class="sp-wrap pf">
        <h2>${esc(p.title)}</h2>
        <p class="pf-intro">${esc(p.intro)}</p>
        <div class="pf-card">
          <dl class="pf-kpis">${p.kpis.map(([n, d]) => `<div class="pf-kpi"><dt>${esc(n)}</dt><dd>${esc(d)}</dd></div>`).join('')}</dl>
          <figure class="pf-chart">
            <figcaption class="pf-chart-t">${esc(p.chartTitle)}</figcaption>${bars}
            <p class="pf-src">${esc(p.source)}</p>
          </figure>
        </div>
        <h3 class="pf-sub">${esc(p.scTitle)}</h3>
        <p class="pf-when">${esc(p.sc.when)}</p>
        <dl class="pf-figs">${p.sc.figures.map(([n, d]) => `<div><dt>${esc(n)}</dt><dd>${esc(d)}</dd></div>`).join('')}</dl>
        <p class="pf-sc-note">${esc(p.scNote)}</p>
        <h3 class="pf-sub">${esc(p.stepsTitle)}</h3>
        <dl class="pf-steps">${p.steps.map(([t, d]) => `<div><dt>${esc(t)}</dt><dd>${esc(d)}</dd></div>`).join('')}</dl>
        <!--proof-shots--><div class="pf-shots">${shots}
        </div><!--/proof-shots-->
        <p class="pf-note">${esc(p.note)}</p>
        <div class="pf-acts"><a class="sp-btn" href="${SMS(smsBody)}">${esc(p.cta)}</a><a class="pf-link" href="tel:${PHONE}">Or call ${PHONE_SHOWN}</a></div>
      </div>
    </section>`
}

// The SEO service page: its own buttons, because a visitor here wants their Google results looked at, not a sample homepage.
function seoPage(s) {
  const crumbs = [['/', 'Home'], [`/${s.slug}`, s.short]]
  const service = { '@context': 'https://schema.org', '@type': 'Service', name: 'SEO for small business', serviceType: 'Search engine optimisation', description: s.desc, url: `${SITE}/${s.slug}`, provider: PROVIDER, areaServed: { '@type': 'Country', name: 'Australia' } }
  const related = s.related.map((x) => GUIDES.find((g) => g.slug === x)).map((g) => `<li><a href="/${g.slug}"><b>${esc(g.h1)}</b><span>${esc(g.blurb)}</span></a></li>`).join('')
  const feats = (rows) => `<dl class="sp-feats">${rows.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>`
  return `${head({ title: s.title, desc: s.desc, slug: s.slug, extraLd: [service, faqLd(s.faq), crumbLd(crumbs)], extraCss: ['/src/seo-proof.css'] })}
  <body>${HEADER}
  <main>
    <section class="sp-hero">
      <div class="sp-wrap">
        <nav class="sp-crumbs" aria-label="Breadcrumb"><a href="/">Home</a> <span class="sep">/</span> <span aria-current="page">${esc(s.short)}</span></nav>
        <h1>${esc(s.h1)}</h1>
        ${s.lead.map((p, i) => `<p class="${i === 0 ? 'sp-lead' : 'sp-sub'}">${esc(p)}</p>`).join('\n        ')}
        <div class="sp-ctas">
          <a class="sp-btn" href="${SMS(s.sms)}">Text me your website</a>
          <a class="sp-btn sp-btn-ghost" href="tel:${PHONE}">Call ${PHONE_SHOWN}</a>
        </div>
        <p class="sp-price-line">No website yet? Text me your business name instead.</p>
      </div>
    </section>${proofSection(PROOF_AU, s.sms)}
    <section class="sp-sec">
      <div class="sp-wrap">
        <h2>${esc(s.workTitle)}</h2>
        ${feats(s.work)}
      </div>
    </section>
    <section class="sp-sec sp-alt">
      <div class="sp-wrap"><div class="sp-article">
        <h2>${esc(s.compareTitle)}</h2>
        ${block({ table: s.compare }).replace('class="sp-table"', 'class="sp-table fit"')}
        <p>${esc(s.compareNote)}</p>
        <h2>${esc(s.truthTitle)}</h2>
        ${s.truth.map((p) => `<p>${esc(p)}</p>`).join('')}
        <p class="sp-sources">From Google: <a href="https://developers.google.com/search/docs/fundamentals/do-i-need-seo" rel="noopener">Do you need an SEO?</a></p>
      </div></div>
    </section>
    <section class="sp-sec">
      <div class="sp-wrap">
        <h2>${esc(s.priceTitle)}</h2>
        ${feats(s.prices)}
      </div>
    </section>${faqBlock('Questions people ask about SEO', s.faq)}
    <section class="sp-sec sp-alt">
      <div class="sp-wrap">
        <h2>Rather do it yourself?</h2>
        <ul class="sp-guides">${related}</ul>
      </div>
    </section>
    <section class="sp-band">
      <div class="sp-wrap">
        <h2>Want me to look at how you show up on Google?</h2>
        <p>Text me your website or business name. I will tell you what I would fix and what it costs before any work starts.</p>
        <div class="sp-ctas"><a class="sp-btn sp-btn-light" href="${SMS(s.sms)}">Text ${PHONE_SHOWN}</a><a class="sp-btn sp-btn-ghost-light" href="tel:${PHONE}">Call ${PHONE_SHOWN}</a></div>
      </div>
    </section>
  </main>${footer()}
  </body>
</html>
`
}

// ---------- guides ----------
const inline = (s) => esc(s)
  .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
  .replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, '<a href="$2">$1</a>')

const clock = (sec) => `${Math.floor(sec / 60)}:${String(Math.round(sec % 60)).padStart(2, '0')}`

function videoBlock(g) {
  const v = VIDEOS[g.video]
  return `
    <section class="sp-sec sp-video">
      <div class="sp-wrap">
        <h2>Watch how it is done (${clock(v.seconds)})</h2>
        <video controls preload="none" playsinline width="1280" height="720" poster="/video/guides/${g.video}.jpg" aria-label="${esc(v.title)}">
          <source src="/video/guides/${g.video}.mp4" type="video/mp4" />
          <track kind="captions" src="/video/guides/${g.video}.vtt" srclang="en-AU" label="English" default />
        </video>
        <details class="sp-transcript"><summary>Read the words instead (${clock(v.seconds)})</summary>${v.lines.map((l) => `<p>${esc(l)}</p>`).join('')}<p class="note">Computer voice. Businesses shown are made up.</p></details>
      </div>
    </section>`
}

const videoLd = (g) => {
  const v = VIDEOS[g.video]
  return { '@context': 'https://schema.org', '@type': 'VideoObject', name: v.title, description: v.desc, thumbnailUrl: [`${SITE}/video/guides/${g.video}.jpg`], uploadDate: `${g.published}T09:00:00+10:00`,
    duration: `PT${Math.floor(v.seconds / 60)}M${Math.round(v.seconds % 60)}S`, contentUrl: `${SITE}/video/guides/${g.video}.mp4`, inLanguage: 'en-AU', transcript: v.lines.join(' '), publisher: { '@id': `${SITE}/#business` } }
}

function block(b) {
  if (typeof b === 'string') return `<p>${inline(b)}</p>`
  if (b.h3) return `<h3>${inline(b.h3)}</h3>`
  if (b.ul) return `<ul>${b.ul.map((x) => `<li>${inline(x)}</li>`).join('')}</ul>`
  if (b.ol) return `<ol>${b.ol.map((x) => `<li>${inline(x)}</li>`).join('')}</ol>`
  if (b.box) return `<div class="sp-box"><p class="sp-box-t">${inline(b.box.title)}</p><ul>${b.box.items.map((x) => `<li>${inline(x)}</li>`).join('')}</ul></div>`
  if (b.example) {
    const e = b.example
    return `<div class="sp-eg"><p class="sp-eg-t">${esc(e.title)}</p>${e.rows.map(([n, d, p]) => `<div class="sp-eg-row"><b>${esc(n)}</b><em>${esc(p)}</em><span>${esc(d)}</span></div>`).join('')}${e.note ? `<p class="sp-eg-note">${esc(e.note)}</p>` : ''}</div>`
  }
  if (b.table) {
    const t = b.table
    return `<div class="sp-table"><table><thead><tr>${t.head.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${t.rows.map((r) => `<tr>${r.map((c, i) => (i === 0 ? `<th scope="row">${esc(c)}</th>` : `<td>${esc(c)}</td>`)).join('')}</tr>`).join('')}</tbody></table></div>`
  }
  throw new Error('unknown block ' + JSON.stringify(b))
}

const textOf = (g) => [...g.intro, ...g.sections.flatMap((s) => [s.h2, ...s.body.flatMap((b) => (typeof b === 'string' ? [b] : b.h3 ? [b.h3] : b.ul || b.ol || (b.box ? b.box.items : b.example ? b.example.rows.flat() : b.table ? b.table.rows.flat() : [])))]), ...g.faq.flat()].join(' ')
const readMins = (g) => Math.max(2, Math.round(textOf(g).split(/\s+/).length / 220))
const niceDate = (iso) => new Date(iso + 'T00:00:00Z').toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

function guidePage(g) {
  const crumbs = [['/', 'Home'], ['/guides', 'Guides'], [`/${g.slug}`, g.short]]
  const article = {
    '@context': 'https://schema.org', '@type': 'Article', headline: g.h1, description: g.desc, url: `${SITE}/${g.slug}`, mainEntityOfPage: `${SITE}/${g.slug}`,
    datePublished: g.published, dateModified: g.updated || g.published, inLanguage: 'en-AU', image: `${SITE}/og-image.png`,
    author: { '@type': 'Person', name: 'Matthew Logan', jobTitle: 'Web designer', worksFor: { '@id': `${SITE}/#business` } },
    publisher: { '@id': `${SITE}/#business`, '@type': 'Organization', name: 'On The Edge', url: `${SITE}/` },
  }
  const related = g.related.map((s) => GUIDES.find((x) => x.slug === s)).map((x) => `<li><a href="/${x.slug}"><b>${esc(x.h1)}</b><span>${esc(x.blurb)}</span></a></li>`).join('')
  const sections = g.sections.map(part).join('\n        ')
  const check = g.checklist ? block({ box: { title: 'Quick checklist', items: g.checklist } }) : ''
  return `${head({ title: g.title, desc: g.desc, slug: g.slug, extraLd: [article, ...(g.video ? [videoLd(g)] : []), faqLd(g.faq), crumbLd(crumbs)] }).replace('<meta property="og:type" content="website" />', '<meta property="og:type" content="article" />')}
  <body>${HEADER}
  <main>
    <section class="sp-hero sp-guide-hero">
      <div class="sp-wrap">
        <nav class="sp-crumbs" aria-label="Breadcrumb"><a href="/">Home</a> <span class="sep">/</span> <a href="/guides">Guides</a> <span class="sep">/</span> <span aria-current="page">${esc(g.short)}</span></nav>
        <h1>${esc(g.h1)}</h1>
        <p class="sp-byline">By <b>Matthew Logan</b>, web designer on the Gold Coast · <time datetime="${g.updated || g.published}">${niceDate(g.updated || g.published)}</time> · ${readMins(g)} min read</p>
        ${g.intro.map((p, i) => `<p class="${i === 0 ? 'sp-lead' : 'sp-sub'}">${inline(p)}</p>`).join('\n        ')}
      </div>
    </section>${g.video ? videoBlock(g) : ''}
    <section class="sp-sec">
      <div class="sp-wrap"><article class="sp-article">
        ${sections}
        ${check}
        ${g.sources ? `<p class="sp-sources">Checked ${niceDate(g.updated || g.published)} against: ${g.sources.map(([l, u]) => `<a href="${u}" rel="noopener">${esc(l)}</a>`).join(', ')}.</p>` : ''}
      </article></div>
    </section>${faqBlock('Questions people ask', g.faq)}
    <section class="sp-sec sp-alt">
      <div class="sp-wrap">
        <h2>Read next</h2>
        <ul class="sp-guides">${related}</ul>
        <p class="sp-sample">Websites by trade: ${TRADES.map((t) => `<a href="/${t.slug}">${esc(t.short.toLowerCase())}</a>`).join(', ')}. <a href="/guides">All guides</a>.</p>
      </div>
    </section>${CTA_BAND}
  </main>${footer()}
  </body>
</html>
`
}

const guideList = (list) => list.map((g) => `<li><a href="/${g.slug}"><b>${esc(g.h1)}</b><span>${esc(g.blurb)}</span></a></li>`).join('')

function guidesIndex(ix) {
  const crumbs = [['/', 'Home'], ['/guides', 'Guides']]
  const list = { '@context': 'https://schema.org', '@type': 'CollectionPage', name: ix.h1, url: `${SITE}/guides`, description: ix.desc,
    hasPart: GUIDES.map((g) => ({ '@type': 'Article', headline: g.h1, url: `${SITE}/${g.slug}` })) }
  return `${head({ title: ix.title, desc: ix.desc, slug: ix.slug, extraLd: [list, crumbLd(crumbs)] })}
  <body>${HEADER}
  <main>
    <section class="sp-hero">
      <div class="sp-wrap">
        <nav class="sp-crumbs" aria-label="Breadcrumb"><a href="/">Home</a> <span class="sep">/</span> <span aria-current="page">Guides</span></nav>
        <h1>${esc(ix.h1)}</h1>
        ${ix.lead.map((p, i) => `<p class="${i === 0 ? 'sp-lead' : 'sp-sub'}">${inline(p)}</p>`).join('\n        ')}
      </div>
    </section>
    <section class="sp-sec">
      <div class="sp-wrap">
        <h2>Start here: three jobs to do yourself</h2>
        <ul class="sp-vids">${GUIDES.filter((g) => g.video).map((g) => `<li><a href="/${g.slug}"><img src="/video/guides/${g.video}.jpg" width="1280" height="720" alt="" loading="lazy" decoding="async" /><b>${esc(g.h1)}</b><span>${clock(VIDEOS[g.video].seconds)} video and full steps</span></a></li>`).join('')}</ul>
      </div>
    </section>
    <section class="sp-sec">
      <div class="sp-wrap">
        <h2>Costs, reviews and getting found</h2>
        <ul class="sp-guides">${guideList(SETUP_GUIDES.filter((g) => !g.video))}</ul>
      </div>
    </section>
    <section class="sp-sec">
      <div class="sp-wrap">
        <h2>Get more from your website</h2>
        <ul class="sp-guides">${guideList(WEBSITE_GUIDES)}</ul>
      </div>
    </section>
    <section class="sp-sec sp-alt">
      <div class="sp-wrap">
        <h2>Websites by trade</h2>
        <ul class="sp-links">${TRADES.map((t) => `<li><a href="/${t.slug}">${esc(t.short)}</a></li>`).join('')}<li><a href="/websites-for-tradies">All tradies</a></li></ul>
      </div>
    </section>${CTA_BAND}
  </main>${footer()}
  </body>
</html>
`
}

// Static 404 page: Vercel serves dist/404.html with a 404 status for any address nothing else matches.
function notFoundPage() {
  return `<!doctype html>
<html lang="en-AU">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex" />
    <title>Page not found | On The Edge</title>
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Red+Hat+Display:wght@500;700&family=Red+Hat+Text:wght@400;500;700&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="/src/seo/page.css" />
  </head>
  <body>${HEADER}
  <main>
    <section class="sp-hero">
      <div class="sp-wrap">
        <h1>That page isn't here</h1>
        <p class="sp-lead">The link may be old or mistyped. Here is where most people are headed:</p>
        <ul class="sp-links">
          <li><a href="/">Home</a></li>
          <li><a href="/free-sample">Get a free sample homepage</a></li>
          <li><a href="/websites-for-tradies">Websites for tradies</a></li>
          <li><a href="/guides">Guides</a></li>
          <li><a href="tel:${PHONE}">Call ${PHONE_SHOWN}</a></li>
        </ul>
      </div>
    </section>
  </main>${footer()}
  </body>
</html>
`
}

// Per-route shells for the React pages: same as index.html, with the route's own title, description and canonical.
function routeShell(r, base) {
  const url = `${SITE}/${r.path}`
  let html = base
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(r.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(r.desc)}" />`)
    .replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`)
    .replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`)
    .replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(r.title)}" />`)
    .replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${esc(r.desc)}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${esc(r.title)}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${esc(r.desc)}" />`)
  if (!html.includes(`href="${url}"`)) throw new Error(`canonical not replaced for ${r.path}`)
  if (!r.hreflang) html = html.replace(/ *<!-- \/ and \/us only[^\n]*\n(?: *<link rel="alternate" hreflang[^\n]*\n)+/, '')
  if (html.includes('hreflang') !== Boolean(r.hreflang)) throw new Error(`hreflang lines wrong for ${r.path}`)
  if (r.lang) html = html.replace('<html lang="en-AU">', `<html lang="${r.lang}">`)
  if (r.image) html = html.replace(/(<meta (?:property="og:image"|name="twitter:image") content=")[^"]*"/g, (_, tag) => `${tag}${SITE}/${r.image}"`)
  if (r.noscript) {
    html = html.replace(/<noscript>[\s\S]*<\/noscript>/, () => `<noscript>${r.noscript}</noscript>`)
      .replace(/"description": "[^"]*"/, () => `"description": ${JSON.stringify(r.desc)}`)
  }
  return html
}

const written = []
function write(rel, content) {
  const file = path.join(ROOT, rel)
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, content.replace(/\r?\n/g, '\n'))
  written.push(rel)
}

for (const t of TRADES) write(`${t.slug}/index.html`, tradePage(t))
write(`${HUB.slug}/index.html`, hubPage(HUB))
write(`${GOLD_COAST.slug}/index.html`, goldCoastPage(GOLD_COAST))
write(`${SEO_SERVICE.slug}/index.html`, seoPage(SEO_SERVICE))
write('404.html', notFoundPage())
write(`${GUIDES_INDEX.slug}/index.html`, guidesIndex(GUIDES_INDEX))
for (const g of GUIDES) write(`${g.slug}/index.html`, guidePage(g))
const base = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').replace(/\r\n/g, '\n')
for (const r of ROUTES) write(`${r.path}/index.html`, routeShell(r, base))

// Vite entries + Vercel rewrites + sitemap
const staticSlugs = [HUB.slug, ...TRADES.map((t) => t.slug), GOLD_COAST.slug, SEO_SERVICE.slug, GUIDES_INDEX.slug, ...GUIDES.map((g) => g.slug)]
const routeSlugs = ROUTES.map((r) => r.path)
const allSlugs = [...staticSlugs, ...routeSlugs]
fs.writeFileSync(path.join(ROOT, 'tools/seo-pages/entries.json'), JSON.stringify(allSlugs, null, 2) + '\n')

const vercelPath = path.join(ROOT, 'vercel.json')
const vercel = JSON.parse(fs.readFileSync(vercelPath, 'utf8'))
// No trailingSlash setting: /clients/gc-massage/ uses relative links and must keep its trailing slash.
// No catch-all: every React route has its own rewrite, so an unknown address gets 404.html with a real 404 status.
delete vercel.trailingSlash
vercel.rewrites = [
  ...allSlugs.map((s) => ({ source: `/${s}`, destination: `/${s}/index.html` })),
  { source: '/portfolio', destination: '/portfolio/index.html' },
  { source: '/examples/:site', destination: '/examples/:site.html' },
]
fs.writeFileSync(vercelPath, JSON.stringify(vercel, null, 2) + '\n')

// lastmod: guides use their own published/updated date; everything else the date its content last changed.
const SITE_LASTMOD = '2026-12-15'
const urls = [['/', 'weekly', '1.0', '2026-12-29'], ['/examples', 'monthly', '0.8', '2026-12-29'], ['/us', 'weekly', '0.9', '2026-12-29'], ['/websites-for-tradies', 'monthly', '0.9', HUB.updated], ...TRADES.map((t) => [`/${t.slug}`, 'monthly', '0.8', t.updated]), ['/web-design-gold-coast', 'monthly', '0.8', '2026-12-17'], [`/${SEO_SERVICE.slug}`, 'monthly', '0.8', '2026-12-18'],
  ['/guides', 'weekly', '0.8', GUIDES.map((g) => g.updated || g.published).sort().at(-1)], ...GUIDES.map((g) => [`/${g.slug}`, 'monthly', '0.7', g.updated || g.published]),
  ['/free-sample', 'monthly', '0.8'], ['/free-ad', 'monthly', '0.6'], ['/receptionist', 'monthly', '0.8', '2026-12-30'], ['/review-card', 'monthly', '0.6'], ['/refer', 'monthly', '0.6'], ['/privacy', 'yearly', '0.3'], ['/terms', 'yearly', '0.3', '2026-12-17']]
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([u, f, p, d]) => `  <url>\n    <loc>${SITE}${u}</loc>\n    <lastmod>${d || SITE_LASTMOD}</lastmod>\n    <changefreq>${f}</changefreq>\n    <priority>${p}</priority>\n  </url>`).join('\n')}
</urlset>
`
fs.writeFileSync(path.join(ROOT, 'public/sitemap.xml'), sitemap)
console.log(`wrote ${written.length} pages, entries.json, vercel.json (${vercel.rewrites.length} rewrites), sitemap (${urls.length} urls)`)
