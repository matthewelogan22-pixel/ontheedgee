// SEO proof: numbers from Matt's OWN online store, Gen Retro Games (genretrogames.com). It is his store, not a client.
// Shown on the Australian homepage (short), on /seo-for-small-business (in full, built by tools/seo-pages/build.mjs)
// and on /us (in full). Every number is copied from a Google or Shopify screen, with the date it was read.
// Do not round up, add numbers or change one without a new reading.
//   Shopify, 30 Oct 2026: 69 sessions in the last 30 days            dropship-lab/08-GEN-RETRO-ADS.md
//   Merchant Center overview, read 16 Dec 2026: 425 clicks, +888.4%,  dropship-lab/genretro-seo/guides-2026-12-16/google-2026-12-16.txt
//     ad clicks 0, cost $0.00
//   Search Console, 29-30 Nov (verified 30 Nov): 3 clicks, 270 impr.  dropship-lab/genretro-seo/SEO-LOG.md (3 Dec 2026 entry)
//   Search Console, 28 days to mid-December: 347 clicks, 19.3K impr., the same google-2026-12-16.txt and SEO-LOG.md (16 Dec)
//     average position 8.6; free games guide 115 clicks

// Screenshots: drop a file with one of these names into public/proof/ and it shows on the next build.
// Until a file is there, its picture and caption are left out of the page (vite.config.js checks at build time).
export const PROOF_SHOT_FILES = ['shopify-sessions.png', 'google-clicks.png']

export const PROOF_CHANGE = 888.4 // per cent, last 28 days against the 28 days before (Merchant Center)
// Google shows only the change, so the earlier bar is drawn from it: 1 / (1 + 8.884) of the later bar, in per cent (10.1).
export const BEFORE_SHARE = (100 * 100) / (100 + PROOF_CHANGE)

const steps = [
  ['Guides that answer real searches', 'Plain guides on the questions people were already typing into Google about the product.'],
  ['Search Console and a sitemap', 'Google Search Console set up, and the sitemap sent to Google, so it could find every page.'],
  ['Titles worth clicking', 'The titles and descriptions people see on Google, rewritten to match the words they search.'],
  ['Links between pages', 'Guides linked to each other and to the product page, so people and Google can find the next step.'],
]

const shots = {
  'shopify-sessions.png': { alt: 'Shopify report showing sessions over time for Gen Retro Games', caption: 'Sessions over time, from the Shopify admin of Gen Retro Games.' },
  'google-clicks.png': { alt: 'Google report showing clicks from Google for Gen Retro Games', caption: 'Clicks from Google for Gen Retro Games, from Google Merchant Center.' },
}

export const PROOF_AU = {
  eyebrow: 'My own store, not a client',
  title: 'Clicks from Google up 888% in 28 days, with $0 on ads',
  intro: 'Gen Retro Games is my own online store. I did its SEO myself, the same work I offer you. These are the numbers Google shows for it.',
  kpis: [['+888.4%', 'clicks from Google in the last 28 days, against the 28 days before'], ['$0', 'spent on ads. Ad clicks: 0']],
  chartTitle: 'Clicks from Google, 28 days',
  before: 'The 28 days before',
  after: 'Last 28 days',
  afterValue: '425 clicks',
  source: 'Google Merchant Center overview, read 16 Dec 2026: 425 total clicks in the last 28 days, +888.4%, ad clicks 0, cost $0.00. Google gives the change, not the earlier number, so the short bar is worked out from the +888.4%.',
  start: 'Where it started: on 30 Oct 2026, Shopify counted 69 visits to the whole store in the previous 30 days, from every source.',
  scTitle: 'Google Search Console',
  sc: [
    { when: 'First data, 29 to 30 Nov 2026', n: '3', unit: 'clicks', more: '270 times shown in Google' },
    { when: '28 days to mid-December 2026', n: '347', unit: 'clicks', more: '19.3K times shown in Google, average position 8.6' },
  ],
  scNote: 'Search Console was set up on 30 Nov 2026, so the first numbers cover only two days. One guide, on free games for the handheld the store sells, brought 115 of the 347 clicks.',
  stepsTitle: 'What I did',
  steps,
  shots,
  note: 'Results vary, and nobody can promise a Google ranking. This is one online shop. A local business has a different market, so its numbers will look different.',
  cta: 'Ask me about SEO',
  more: 'See what I did and the numbers',
}

export const PROOF_US = {
  ...PROOF_AU,
  intro: 'Gen Retro Games is my own online store in Australia. I did its SEO myself, the same work I offer you. These are the numbers Google shows for it.',
  source: 'Google Merchant Center overview, read Dec 16, 2026: 425 total clicks in the last 28 days, +888.4%, ad clicks 0, cost $0.00. Google gives the change, not the earlier number, so the short bar is worked out from the +888.4%.',
  start: 'Where it started: on Oct 30, 2026, Shopify counted 69 visits to the whole store in the previous 30 days, from every source.',
  sc: [
    { when: 'First data, Nov 29 to 30, 2026', n: '3', unit: 'clicks', more: '270 times shown in Google' },
    { when: '28 days to mid-December 2026', n: '347', unit: 'clicks', more: '19.3K times shown in Google, average position 8.6' },
  ],
  scNote: 'Search Console was set up on Nov 30, 2026, so the first numbers cover only two days. One guide, on free games for the handheld the store sells, brought 115 of the 347 clicks.',
  note: 'Results vary, and nobody can promise a Google ranking. This is one online store in Australia. A local business has a different market, so its numbers will look different.',
}
