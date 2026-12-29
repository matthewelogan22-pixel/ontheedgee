// The simple (Get Found) sample for each trade, from the finished build-v3 templates in ontheedge-outreach.
//
//   node tools/examples/trades.mjs                  writes public/preview/sample-<slug>.html for the trades below
//   node tools/examples/trades.mjs --laptop <dir>   writes <dir>/<key>/index.html for every template, to open at a meeting
//
// The sample gets the same note and box as the other samples (note.mjs), and loses its floating "Sample site by" badge,
// which said the same thing and could sit over a price.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { addNote } from './note.mjs'

const FROM = 'C:/Users/matth/ontheedge-outreach/portfolio/src/build-v3'

// key: folder in build-v3. slug: file name on the site; none means the site already has a simple sample for that trade.
// extra: the working tool on the page that a plain Get Found site doesn't include.
export const TRADES = [
  { key: 'plumber', slug: 'plumber', extra: 'hot water price calculator and missed-call text' },
  { key: 'electrician', slug: 'electrician', extra: 'price calculator and missed-call text' },
  { key: 'mechanic-workshop', slug: 'workshop', extra: 'drop-off booking and service reminders' },
  { key: 'smash-repair', slug: 'smash-repair', extra: 'photo quote tool' },
  { key: 'builder-renovator', slug: 'builder', extra: 'job planner' },
  { key: 'painter', slug: 'painter', extra: 'price calculator' },
  { key: 'landscaping', slug: 'landscaper', extra: 'price calculator' },
  { key: 'cleaning', slug: 'cleaner', extra: 'price calculator' },
  { key: 'aircon-solar', slug: 'aircon', extra: 'booking tool' },
  { key: 'locksmith', slug: 'locksmith', extra: 'price calculator' },
  { key: 'cafe', slug: 'cafe', extra: 'order-ahead tool' },
  { key: 'hair-beauty', slug: 'hair', extra: 'booking tool' },
  { key: 'health-clinic', slug: 'clinic', extra: 'booking tool' },
  { key: 'dentist', slug: 'dentist', extra: 'online booking and check-in forms' },
  { key: 'roofer', extra: 'price calculator' },
  { key: 'removalist', extra: 'price calculator' },
  { key: 'pest-control', extra: 'inspection reminder' },
  { key: 'dog-groomer', extra: 'booking tool' },
  { key: 'driving-school', extra: 'booking tool' },
  { key: 'mobile-mechanic', extra: 'missed-call text' },
]

const HIDE = '<style>.concept-badge{display:none!important}</style>\n'

export function sample({ key, slug, extra }, options = {}) {
  let html = readFileSync(join(FROM, key, `sample-${key}.html`), 'utf8')
  html = html.replace('</head>', `${HIDE}</head>`)
  if (slug) {
    const url = `https://ontheedge.app/preview/sample-${slug}.html`
    if (html.includes('property="og:url"')) html = html.replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
    else {
      const title = /<title>([^<]*)/.exec(html)[1], about = /<meta name="description" content="([^"]*)/.exec(html)[1]
      html = html.replace('<meta name="robots"', `<meta property="og:type" content="website">\n<meta property="og:site_name" content="On The Edge">\n<meta property="og:title" content="${title}">\n<meta property="og:description" content="${about}">\n<meta property="og:url" content="${url}">\n<meta name="robots"`)
    }
  }
  // On a phone the Call bar sits over the bottom of the page. Some templates leave room for it on the body, others in their footer.
  const barRoom = !/body\s*\{[^}]*padding-bottom/.test(html)
  return addNote(html, { plan: 'Get Found', extra, barRoom, ...options })
}

const at = process.argv.indexOf('--laptop')
for (const t of TRADES) {
  if (at > 0) {
    const dir = join(process.argv[at + 1], t.key)
    mkdirSync(dir, { recursive: true })
    writeFileSync(join(dir, 'index.html'), sample(t, { meeting: true }))
  } else if (t.slug) writeFileSync(`public/preview/sample-${t.slug}.html`, sample(t))
}
console.log(at > 0 ? `${TRADES.length} laptop copies` : `${TRADES.filter((t) => t.slug).length} samples`)
