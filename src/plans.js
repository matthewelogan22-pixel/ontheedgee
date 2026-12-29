// The three website plans. Change a number here and the pricing section, its totals and the questions follow.
// Totals (first month, first year, the most it costs to take the files early) are worked out, never typed.
import { US_PRICES, usd } from './region.js'

const AU_PLANS = {
  found: { setup: 299, monthly: 79, own: 999, ownMonthly: 29 },
  stand: { setup: 699, monthly: 129, own: 1999, ownMonthly: 39 },
  custom: { from: 4500, care: 99 },
}
// Same numbers in US dollars. Get Found comes from US_PRICES, which other pages use as well.
const US_PLANS = {
  found: { setup: US_PRICES.setup, monthly: US_PRICES.monthly, own: US_PRICES.own, ownMonthly: US_PRICES.ownMonthly },
  stand: AU_PLANS.stand,
  custom: AU_PLANS.custom,
}

// Every animated example is a Stand Out site, so the pictures of them carry this price.
export const STAND_PRICE = `${usd(AU_PLANS.stand.setup)}, then ${usd(AU_PLANS.stand.monthly)} a month`

const early = (p) => usd(12 * p.monthly)
const monthly = (p) => ({
  setup: usd(p.setup),
  figure: usd(p.monthly),
  per: `a month, plus ${usd(p.setup)} once when it goes live`,
  sum: `${usd(p.setup + p.monthly)} for the first month, ${usd(p.setup + 12 * p.monthly)} for a full year. No lock-in.`,
})
// The two ways to pay, shown side by side above the example sites.
const ways = (p) => [
  { label: 'Own it', big: usd(p.own), unit: 'once', note: `First year of hosting included, then ${usd(p.ownMonthly)} a month` },
  { label: 'Or pay monthly', big: usd(p.monthly), unit: 'a month', note: `Plus ${usd(p.setup)} when it goes live. No lock-in.` },
]
const own = (p) => `${usd(p.own)} once with the first year included, then ${usd(p.ownMonthly)} a month`

export function pricing(region) {
  const us = region === 'us'
  const { found, stand, custom } = us ? US_PLANS : AU_PLANS
  const enquiry = us ? 'inquiry' : 'enquiry'
  const domain = us ? '$25' : '$30' // what a web address usually costs a year. The customer buys it on every plan.
  const seeFirst = us ? { cta: 'See your homepage first', href: '#contact' } : { cta: 'See a free sample first', href: '/free-sample' }
  return {
    intro: us
      ? 'Three kinds of website, in US dollars. On every one, you see your homepage before you pay anything. You buy your own web address, usually under $25 a year.'
      : 'Three kinds of website, in Australian dollars with no GST added. On every one, you see your homepage before you pay anything. You buy your own web address, usually under $30 a year.',
    tiers: [
      {
        name: 'Get Found', what: 'A clear, simple website with your services, prices, photos and contact details.', see: ['#simple', 'See simple examples'], ...monthly(found), ...seeFirst,
        gets: 'Clean and simple, in your colours. Up to 5 pages, live about a week after you say yes.', ways: ways(found),
        rows: [
          ['Pages', 'Up to 5'],
          ['Design', 'Clean and simple, in your colours'],
          ['Small changes', 'Up to 30 minutes a month'],
          ['Goes live', 'About a week after you say yes'],
          ['Own it instead', own(found)],
        ],
        best: 'A business that only has a Facebook page and needs to be found.',
      },
      {
        name: 'Stand Out', pick: true, what: 'Everything in Get Found, plus animation built around your trade.', see: ['#animated', 'See animated examples'], ...monthly(stand), ...seeFirst,
        gets: 'Pictures and words move as people scroll. Up to 8 pages, live about two weeks after you say yes.', ways: ways(stand),
        rows: [
          ['Pages', 'Up to 8'],
          ['Design', 'Animated: pictures and words move as people scroll'],
          ['Small changes', 'Up to 1 hour a month'],
          ['Goes live', 'About two weeks after you say yes'],
          ['Own it instead', own(stand)],
        ],
        best: 'Work that sells on looks: builders, salons, cafes, landscapers, gyms.',
      },
      {
        name: 'Custom', what: 'Designed from a blank page around what you want.', see: ['#custom', 'How Custom works'], from: true, figure: usd(custom.from), per: 'once, with the first year included',
        sum: 'A fixed price in writing first. Half once you like your homepage, half when the site goes live.', cta: 'Tell me what you want', href: '#contact',
        gets: 'Designed from a blank page: an online shop, bookings, 3D or film. Live on the date in your quote.',
        ways: [
          { label: 'Own it', big: `From ${usd(custom.from)}`, unit: 'once', note: `First year of hosting included, then ${usd(custom.care)} a month` },
          { label: 'How you pay', note: 'A fixed price in writing first. Half once you like your homepage, half when the site goes live.' },
        ],
        rows: [
          ['Pages', 'As many as the job needs'],
          ['Design', '3D, film, an online shop, bookings or a quote calculator'],
          ['Small changes', 'Up to 2 hours a month'],
          ['Goes live', 'On the date in your quote'],
          ['After the first year', `${usd(custom.care)} a month, or take the files and host it yourself`],
        ],
        best: 'A business that sells online, or wants a site nobody else has.',
      },
    ],
    all: [
      'Your own web address connected to the site',
      'Tap-to-call, a quote form and your Google rating up front',
      'Your Google Business Profile set up properly',
      'Hosting, security and small changes within two business days',
    ],
    terms: [
      ['Leaving', "Cancel Get Found or Stand Out any time on 30 days' notice, with no exit fee. The monthly price is fixed for the first 12 months."],
      ['The 90-day promise', `On Get Found and Stand Out, no real ${enquiry} in 90 days and the monthly stops until one comes.`],
      ['What you own', `After 12 monthly payments the files are yours. Leave earlier and you keep the domain. Taking the files too never costs more than ${early(found)} on Get Found or ${early(stand)} on Stand Out. With Own it and Custom they are yours once the site is paid for.`],
      ['Other costs', `Your web address (domain), usually under ${domain} a year. You buy it in your own name and pay the company that registers it, so it is always yours. If you want an online shop or booking software, that company bills you directly. I tell you the cost before you decide.`],
    ],
    early: { found: early(found), stand: early(stand) },
    figures: { found: usd(found.monthly), stand: usd(stand.monthly), custom: usd(custom.from) },
  }
}
