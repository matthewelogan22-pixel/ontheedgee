// SEO proof: numbers from Matt's OWN online store, Gen Retro Games (genretrogames.com). It is his store, not a client.
// Shown on the Australian homepage (short), on /seo-for-small-business (in full, built by tools/seo-pages/build.mjs)
// and on /us (in full). Every number is copied from a Shopify or Google screen, with the date it was read.
// Do not round up, add numbers or change one without a new reading. Never write "over 900%" without the exact figure.
//   Shopify admin, read 18 Dec 2026, last 30 days (18 Nov to 18 Dec) against the 30 days before (18 Oct to 17 Nov),
//   human sessions only, both periods after Shopify's 21 Sept 2026 change to how sessions are counted:
//     Sessions by referrer, Search · google: 422 against 36 (Shopify shows 1.1K%; exact +1,072%)
//     Sessions over time, 30 days: 769 against 104 (+639%). Not shown: the home page card below replaced it.
//   Shopify home page, Sessions card, read 18 Dec 2026 about 1:20pm, "Month to date, All channels": 723, +904%,
//     1 to 18 Dec against 1 to 18 Nov 2026. The 72 for November is the sum of the card's daily figures and matches +904%.
//   Same card read again 29 Dec 2026 about 10pm, 1 to 29 Dec against 1 to 29 Nov 2026: 1,414, shown as +1.3K%.
//     November: 72 to the 18th, plus 33 for the 19th to the 29th (2, 0, 3, 5, 5, 1, 2, 1, 1, 3, 10 on the card) = 105.
//     1,414 against 105 is +1,247%, just under what Shopify rounds to 1.3K%, so the page uses the lower, exact figure.
//   Google Search Console, read 18 Dec 2026, data 29 Nov to 16 Dec 2026 (none before 29 Nov):
//     470 clicks, 24.2K impressions, average CTR 1.9%, average position 8.3
//   Search Console, 28 days to mid-December (read 16 Dec 2026): free games guide 115 clicks
//     (dropship-lab/genretro-seo/guides-2026-12-16/google-2026-12-16.txt)
//   Google Merchant Center, read 16 Dec 2026: ad clicks 0, cost $0.00 (same file). Gen Retro DID spend a few dollars
//   on Pinterest ads in December, so say "$0 on Google ads", never "$0 on ads".
//   Google Merchant Center, read 18 Dec 2026, "Your performance on Google", last 28 days (19 Nov to 16 Dec 2026):
//     507 total clicks against 41 for 22 Oct to 18 Nov, shown as +1,136.6% (screenshot merchant-center-clicks-28d.png)

export const count = (n) => n.toLocaleString('en-US') // 1414 as 1,414

// ALL VISITS TO THE STORE: the one place for this figure, its dates and the screenshot that backs it.
// For a newer reading, change everything in this block and put the new PNG in public/proof/.
export const ALL_VISITS = {
  before: 105,
  after: 1414,
  change: '+1,247%',
  kpi: {
    au: '1,414 visits from 1 to 29 Dec, against 105 on the same days in November',
    us: '1,414 visits from Dec 1 to 29, against 105 on the same days in November',
  },
  labels: { au: ['1 to 29 Nov', '1 to 29 Dec'], us: ['Nov 1 to 29', 'Dec 1 to 29'] },
  source: {
    au: 'All visits: the Sessions card on the Shopify home page, read 29 Dec 2026, 1 to 29 Dec against 1 to 29 Nov. Shopify shows 1,414 and rounds the change to 1.3K%. The 105 for November adds up its daily figures, which makes it 1,247%.',
    us: 'All visits: the Sessions card on the Shopify home page, read Dec 29, 2026, Dec 1 to 29 against Nov 1 to 29. Shopify shows 1,414 and rounds the change to 1.3K%. The 105 for November adds up its daily figures, which makes it 1,247%.',
  },
  shot: 'shopify-home-sessions-1414.png',
  alt: 'Shopify home page card, Sessions over time: 1,414, up 1.3K%. The line of visits per day from 1 to 29 December 2026 climbs from 12 to its highest on 29 December, while the dotted line for 1 to 29 November 2026 stays at 10 or below.',
  caption: {
    au: 'Visits to my store, 1 to 29 December against 1 to 29 November. Shopify home page, 29 Dec 2026.',
    us: 'Visits to my store, December 1 to 29 against November 1 to 29. Shopify home page, Dec 29, 2026.',
  },
}

// Shown under Gen Retro Games in Recent work. Visits are the card above. Google is Search Console, read 26 Dec 2026,
// 29 Nov to 24 Dec: 702 clicks, 33.2K impressions (dropship-lab/genretro-seo/convert-2026-12-26/reports.txt).
const now = (visits, google, read) => ({
  figures: [[count(ALL_VISITS.after), `visits, ${visits}`], ['702', `clicks from Google, ${google}`], ['33.2K', 'times shown in Google, same dates']],
  source: `My own store, not a client. ${read} Results vary.`,
  cta: 'See the SEO results',
  href: '#seo-proof',
})
export const STORE_NOW = {
  au: now('1 to 29 Dec 2026', '29 Nov to 24 Dec', 'Shopify, read 29 Dec 2026. Google Search Console, read 26 Dec 2026.'),
  us: now('Dec 1 to 29, 2026', 'Nov 29 to Dec 24', 'Shopify, read Dec 29, 2026. Google Search Console, read Dec 26, 2026.'),
}

const GOOGLE_CLICKS_SHOT = 'merchant-center-clicks-28d.png'

// Screenshots in public/proof/, in page order. Remove a file and its picture and caption drop out on the next build
// (vite.config.js). The SEO page and /us show them all.
export const PROOF_SHOT_FILES = ['shopify-google-search-30d.png', ALL_VISITS.shot, GOOGLE_CLICKS_SHOT, 'search-console-clicks.png']
// The short homepage block shows only these two graphs of the change, side by side on a computer.
export const HOME_SHOT_FILES = [ALL_VISITS.shot, GOOGLE_CLICKS_SHOT]

// Bars: each pair (before, then after) has its own scale, where the bigger number fills the row, because the two
// pairs cover different dates. The value is printed at the end of each bar, so bars are measured against the track
// less 56px for it.
export const barWidth = (n, max) => `calc((100% - 56px) * ${(n / max).toFixed(4)})`
const bars = (labels, to) => [
  { group: 'Visits from Google search', before: ['The 30 days before', 36], after: [`30 days to ${to}`, 422] },
  { group: 'All visits to the store', before: [labels[0], ALL_VISITS.before], after: [labels[1], ALL_VISITS.after] },
].map((b) => ({ ...b, max: Math.max(b.before[1], b.after[1]) }))

const steps = [
  ['Guides that answer real searches', 'Plain guides on the questions people were already typing into Google about the product.'],
  ['Search Console and a sitemap', 'Google Search Console set up, and the sitemap sent to Google, so it could find every page.'],
  ['Titles worth clicking', 'The titles and descriptions people see on Google, rewritten to match the words they search.'],
  ['Links between pages', 'Guides linked to each other and to the product page, so people and Google can find the next step.'],
]

const alts = {
  'shopify-google-search-30d.png': 'Shopify chart of visits by where they came from. Google search: 422 in the last 30 days against 36 before, shown as up 1.1K%. Direct: 234 against 64. Pinterest: 45 against 0. Brave: 34 against 0. ChatGPT: 16 against 0.',
  [ALL_VISITS.shot]: ALL_VISITS.alt,
  [GOOGLE_CLICKS_SHOT]: 'Google Merchant Center card, Your performance on Google, last 28 days against the period before: 507 total clicks, up 1,136.6%. The line of clicks per day climbs from near zero in late November to its highest on 16 December 2026, while the dotted line for the period before stays near zero.',
  'search-console-clicks.png': 'Google Search Console chart for 29 November to 16 December 2026: 470 total clicks, 24.2K total impressions, average CTR 1.9% and average position 8.3, with daily clicks and impressions rising from zero.',
}
const shots = (captions) => Object.fromEntries(Object.entries(captions).map(([file, caption]) => [file, { alt: alts[file], caption }]))

export const PROOF_AU = {
  eyebrow: 'My own store, not a client',
  title: 'Visits from Google search: 36 to 422 in 30 days',
  intro: 'Gen Retro Games is my own online store. I did its SEO myself, the same work I offer you. These numbers come from its Shopify admin and from Google, read from 16 to 29 Dec 2026.',
  kpis: [
    ['+1,072%', 'visits from Google search: 36 to 422, the 30 days to 18 Dec against the 30 before'],
    [ALL_VISITS.change, ALL_VISITS.kpi.au],
    ['$0', 'spent on Google ads'],
  ],
  chartTitle: 'Visits to the store',
  bars: bars(ALL_VISITS.labels.au, '18 Dec'),
  source: `Shopify admin of Gen Retro Games. Visits from Google search: read 18 Dec 2026, 18 Nov to 18 Dec against 18 Oct to 17 Nov 2026, which Shopify rounds to 1.1K%. ${ALL_VISITS.source.au} Shopify calls visits "sessions". Google ads: Google Merchant Center, read 16 Dec 2026, shows 0 ad clicks and $0.00 cost.`,
  scTitle: 'Google Search Console',
  sc: { when: '29 Nov to 16 Dec 2026', figures: [['470', 'clicks'], ['24.2K', 'times shown in Google'], ['8.3', 'average position']] },
  scNote: 'Search Console was only set up at the end of November, so there is nothing earlier to compare with. One guide, on free games for the handheld the store sells, brought 115 clicks in the 28 days to mid-December.',
  stepsTitle: 'What I did',
  steps,
  shots: shots({
    'shopify-google-search-30d.png': 'Visits by where they came from, last 30 days against the 30 before. Shopify admin, Gen Retro Games, 18 Dec 2026.',
    [ALL_VISITS.shot]: ALL_VISITS.caption.au,
    [GOOGLE_CLICKS_SHOT]: 'Clicks from Google, 19 Nov to 16 Dec 2026 against the 28 days before. Google Merchant Center, 18 Dec 2026.',
    'search-console-clicks.png': 'Clicks and times shown on Google, 29 Nov to 16 Dec 2026. Google Search Console.',
  }),
  note: 'Results vary, and nobody can promise a Google ranking. This is one online shop. A local business has a different market, so its numbers will look different.',
  cta: 'Ask me about SEO',
  more: 'See what I did, with the screenshots',
}

export const PROOF_US = {
  ...PROOF_AU,
  intro: 'Gen Retro Games is my own online store in Australia. I did its SEO myself, the same work I offer you. These numbers come from its Shopify admin and from Google, read from Dec 16 to 29, 2026.',
  kpis: [[PROOF_AU.kpis[0][0], 'visits from Google search: 36 to 422, the 30 days to Dec 18 against the 30 before'], [ALL_VISITS.change, ALL_VISITS.kpi.us], PROOF_AU.kpis[2]],
  bars: bars(ALL_VISITS.labels.us, 'Dec 18'),
  source: `Shopify admin of Gen Retro Games. Visits from Google search: read Dec 18, 2026, Nov 18 to Dec 18 against Oct 18 to Nov 17, 2026, which Shopify rounds to 1.1K%. ${ALL_VISITS.source.us} Shopify calls visits "sessions". Google ads: Google Merchant Center, read Dec 16, 2026, shows 0 ad clicks and $0.00 cost.`,
  sc: { ...PROOF_AU.sc, when: 'Nov 29 to Dec 16, 2026' },
  shots: shots({
    'shopify-google-search-30d.png': 'Visits by where they came from, last 30 days against the 30 before. Shopify admin, Gen Retro Games, Dec 18, 2026.',
    [ALL_VISITS.shot]: ALL_VISITS.caption.us,
    [GOOGLE_CLICKS_SHOT]: 'Clicks from Google, Nov 19 to Dec 16, 2026 against the 28 days before. Google Merchant Center, Dec 18, 2026.',
    'search-console-clicks.png': 'Clicks and times shown on Google, Nov 29 to Dec 16, 2026. Google Search Console.',
  }),
  note: 'Results vary, and nobody can promise a Google ranking. This is one online store in Australia. A local business has a different market, so its numbers will look different.',
}
