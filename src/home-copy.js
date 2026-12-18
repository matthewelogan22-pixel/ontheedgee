// The words on the homepage, once for Australia (/) and once for the United States (/us).
// App.jsx holds the layout; both versions use the same components.
import { US_PRICES, usd } from './region.js'
import { PROOF_AU, PROOF_US } from './seo-proof.js'

export const PHONE = '+61468825328'
export const EMAIL = 'ontheedgeai@ontheedgeau.com'

const sample = (slug, trade, file = `sample-${slug}`) => ({ slug, trade, href: `/preview/${file}.html`, alt: `Sample homepage for a ${trade.toLowerCase()}` })
// The American copies are built from the Australian ones by tools/us-samples/build.mjs
const usSample = (name, trade, what) => ({ slug: `us-${name}`, trade, href: `/preview/us-${name}.html`, alt: `Sample homepage for ${what}` })

export const AU = {
  region: 'au',
  title: 'Websites for Tradies: See Yours Before You Pay | On The Edge',
  phoneShown: '0468 825 328',
  cta: { href: '/free-sample', header: 'Free sample', plan: 'See a free sample first' },
  hero: {
    lead: 'I build your homepage first, free, within two business days, with your real business details. Like it and it goes live for $299, then $79 a month with no lock-in. Do not like it and you owe nothing.',
    facts: ['Websites for small businesses in Australia and anywhere in the world', 'One person on the Gold Coast, and happy to meet in person', 'ABN 30 257 537 267'],
  },
  samplesTitle: 'Eight trades, eight sample sites',
  samplesIntro: 'Each one is a made-up business built to show the idea. Tap one to open it. Yours would carry your name, your suburbs and your prices.',
  samples: [
    sample('pool-care', 'Pool care', 'showcase-pool-care'),
    sample('driving-school', 'Driving school'),
    sample('mobile-mechanic', 'Mechanic'),
    sample('dog-groomer', 'Dog groomer'),
    sample('concreter', 'Concreter'),
    sample('removalist', 'Removalist'),
    sample('pest-control', 'Pest control'),
    sample('roofer', 'Roofer'),
  ],
  steps: [
    ['You text your trade and suburb', 'Or fill in the free sample form. Nothing else is needed. I start from your Google listing and your Facebook page.'],
    ['I build your homepage, free', 'Within two business days you get a link. It opens a real homepage for your business on your phone.'],
    ['You tell me what to change', 'Or that you do not want it. If not, nothing is owed and the page comes down.'],
    ['It goes live on your own address', 'The domain is registered in your name. After that, you text me changes and I make them within two business days.'],
  ],
  proofIntro: 'A new customer is comparing you with two others. They want your prices, your suburbs and one button to tap. On a Facebook page they have to go looking for all three.',
  ownWords: ['Written in your words, for your suburbs', 'What you do, where, and what it costs, in plain sentences. Suburbs are named because people search for them.'],
  price: {
    intro: 'Fixed prices in Australian dollars, no GST added, nothing to pay until you have seen your homepage.',
    monthly: '$79',
    per: 'a month, no lock-in',
    sum: ['$299', '$378', '$1,247'],
    list: [
      'A site of up to five pages on a domain in your name',
      'Tap-to-call, a quote form and your Google rating up front',
      'Your Google Business Profile set up properly',
      'Hosting, security and small changes within two business days',
      'No real enquiry in 90 days and the monthly stops until one comes',
      "Cancel any time on 30 days' notice, with no exit fee",
    ],
    note: 'The $79 is fixed for the first 12 months. After 12 monthly payments the files are yours. Leave earlier and you keep the domain. Taking the files too never costs more than $948.',
    others: [
      { name: 'Own it', price: '$999 once', after: 'first year of hosting included, then $29 a month', text: 'The same site, yours outright from day one: domain, files and copyright. $248 less than paying monthly for the first year.', cta: 'See a free sample first', href: '/free-sample' },
      { name: 'Google Profile Fix', price: '$350 once', after: 'set up this week', text: 'Your Google Business Profile claimed and set up properly, plus a review QR code. It comes off the Get Found setup if you upgrade within 60 days.', cta: 'Ask about my profile', href: '#contact' },
      { name: 'Quick jobs', price: 'from $49', after: 'fixed price, agreed before I start', text: 'Facebook Page tune-up $149. Website rescue $149 per fix. Review engine $49 a month. Missed-call text-back $149 setup.', cta: 'Ask about a quick job', href: '#contact' },
    ],
  },
  workIntro: 'Two live sites you can open and use. The samples above show what yours could look like for your trade.',
  work: [
    { key: 'gc-massage', name: 'Natalie Barton Remedial Massage', kind: 'Client site, Burleigh Waters, Gold Coast', text: 'A remedial massage therapist who works from a home studio and travels to clients. The first screen lets you pick studio or your place and see the price straight away, with one button to book and one to call.', href: '/clients/gc-massage/', cta: 'Open the site' },
    { key: 'genretro', name: 'Gen Retro Games', kind: 'Online store, my own', text: 'My own retro gaming store, built and run on Shopify: product pages, a games list, buying guides and checkout. It is where I test what actually gets people to buy.', href: 'https://genretrogames.com', cta: 'Visit the store' },
  ],
  // The short list that replaces the long SEO, ads, videos and guides sections on the Australian page
  more: [
    { id: 'seo', name: 'More clicks without ads', price: 'fixed quote first', text: 'This is called SEO. I set up your Google profile, your titles and a page for each main job, so more people can find you. It takes months, and nobody can promise you first place.', cta: 'See how SEO works', href: '/seo-for-small-business' },
    { id: 'ads', name: 'Facebook and Instagram ads', price: 'from $249 once', text: 'Three short videos, three images and the wording, ready to run. The first video is free. You pay Facebook for the ad spend on your own card.', cta: 'See sample ads and get a free one', href: '/free-ad' },
    { id: 'win-back', name: 'Bring past customers back', price: 'from $99 a month', text: 'You already have a list of people who have paid you before. I write a short text and email that brings them back, send it from your business name and pass every reply straight to you. $199 for one campaign, or $99 a month for one every month. Texts cost about 6c each, at cost. Only customers from the last two years, and every message has an opt-out.', cta: 'Ask about a win-back campaign', href: '#contact' },
    { id: 'guides', name: 'Do it yourself', price: 'free', text: 'Step-by-step guides with short videos: your Google profile, your Facebook page and building your own website. No email address needed.', cta: 'See all the guides', href: '/guides' },
  ],
  // Numbers from my own store (src/seo-proof.js): a short block before "More ways I can help"
  proof: PROOF_AU,
  seo: {
    list: [
      ['Your Google profile', 'Set up so you can show on Google Maps for what you do and where you work.'],
      ['Pages people search for', 'A clear page for each main job, with your real suburbs on it.'],
      ['Titles worth clicking', 'The line people see on Google, rewritten to say what you do, where, and why to call you.'],
      ['More reviews', 'A link and a QR code that go straight to your Google review form.'],
    ],
    note: 'It takes months, not days, and nobody can promise you first place. Your Google profile and pages for your suburbs already come with the $79 plan. Already have a website? I look first, then give you one fixed price.',
    cta: 'See how SEO works',
    href: '/seo-for-small-business',
  },
  ads: {
    list: [
      ['Ad Pack', '$249 once', 'Three short videos, three images and the wording, ready for you to run.'],
      ['Ads Kickstart', '$399 once', 'The Ad Pack, plus I set up one campaign in your own ad account.'],
      ['Ads Care', '$249 a month', 'I look after your ads every week. No lock-in.'],
    ],
    note: 'You pay Facebook for the ad spend on your own card. My fee is separate, and no GST is added.',
    cta: 'See sample ads and get a free one',
    href: '/free-ad',
  },
  about: {
    text: 'builds every site from the Gold Coast, for trades and small businesses in Australia and around the world. I started with free sample homepages for businesses that only had a Facebook page.',
    deal: 'That is still the deal: see it first, pay nothing unless you want it.',
    facts: [['Based', 'Gold Coast, Queensland'], ['Size', 'One person, no staff'], ['Phone', '0468 825 328', `tel:${PHONE}`], ['ABN', '30 257 537 267']],
  },
  faqs: [
    ['Do you only build for tradies?', 'Mostly trades and local services: mechanics, driving schools, groomers, concreters, cleaners, salons, massage. It suits any business whose customers find it on Google and then call or text.'],
    ['I already have a site. Can you fix it instead?', 'Yes. Website Rescue is $149 per fix, with the price agreed before I start. If the site is hacked or the platform is dead, I look first and quote after.'],
    ['Can you sort my Google listing on its own?', 'Yes, that is the $350 Google Profile Fix. If you take Get Found within 60 days, the $350 comes off the setup.'],
    ['How long does it take?', 'A free sample homepage in two business days. A full site live on your own domain about a week after you say yes, sooner if you send photos and prices quickly.'],
    ['Who owns the site and the domain?', 'The domain is registered in your name with your ABN from day one. On Get Found the files and copyright are yours after 12 monthly payments. Leave earlier and you keep the domain, and you can take the files by paying the rest of the 12 payments, never more than $948. On Own it they are yours from the start.'],
    ['Can you get me more clicks without ads?', 'Yes, that is SEO. I work on your Google profile, your page titles, your service pages and your reviews. It usually takes months, and nobody can promise you first place on Google. I show you the numbers from Google as we go.'],
    ['What is the 90-day promise?', 'If your site and Google profile have not brought you a real enquiry within 90 days of going live, the $79 a month pauses until one comes. Your site stays online. A real enquiry is a call of 60 seconds or more, a form or a Google message from a new customer. It is not a promise about Google rankings or a number of jobs.'],
    ['Is there a contract?', "No lock-in. Cancel Get Found any time with 30 days' notice, and there is no exit fee. The monthly price is fixed for the first 12 months, and the domain stays yours. Own it has no term at all."],
  ],
  contactTitle: 'Tell me your trade and your suburb. I will do the rest.',
  footer: {
    tagline: 'Websites for small businesses in Australia and anywhere in the world. You see yours before you pay.',
    legal: 'Matthew Logan trading as On The Edge. ABN 30 257 537 267. Gold Coast, Queensland. No GST is added to any price.',
  },
}

const p = US_PRICES
const firstYear = p.setup + 12 * p.monthly
const yearOfMonthly = usd(12 * p.monthly)

export const US = {
  region: 'us',
  title: 'Websites for Small Businesses Anywhere in the World | On The Edge',
  phoneShown: '+61 468 825 328',
  cta: { href: '#contact', header: 'Get a sample', plan: 'See your homepage first' },
  hero: {
    lead: `I build your homepage first, within two business days, with your real business details. You only pay if you keep it: ${usd(p.setup)} when it goes live, then ${usd(p.monthly)} a month, and you can cancel any time.`,
    facts: ['For small businesses anywhere in the world, not just Australia', 'One person on the Gold Coast, Australia, so you deal with me', 'Prices in US dollars, and the domain is in your name'],
  },
  // First screens of three American samples, in place of the Australian phone video
  heroPhones: ['us-mobile-mechanic', 'us-roofer', 'us-dog-groomer'],
  samplesTitle: 'Seven trades, seven sample sites',
  samplesIntro: 'Each one is a made-up business built to show the idea. Tap one to open it. Yours would carry your name, your service area and your prices.',
  samples: [
    usSample('pool-service', 'Pool service', 'a pool service company'),
    usSample('mobile-mechanic', 'Mechanic', 'a mobile mechanic'),
    usSample('dog-groomer', 'Dog groomer', 'a dog groomer'),
    usSample('concrete', 'Concrete', 'a concrete contractor'),
    usSample('movers', 'Movers', 'a moving company'),
    usSample('pest-control', 'Pest control', 'a pest control company'),
    usSample('roofer', 'Roofer', 'a roofing company'),
  ],
  steps: [
    ['You tell me your trade and city', 'Use the form on this page. Nothing else is needed. I start from your Google listing and your Facebook page.'],
    ['I build your homepage first', 'Within two business days you get a link by email. It opens a real homepage for your business on your phone.'],
    ['You tell me what to change', 'Or that you do not want it. If not, you owe nothing and the page comes down.'],
    ['It goes live on your own address', 'The domain is registered in your name. After that, you email me changes and I make them within two business days.'],
  ],
  proofIntro: 'A new customer is comparing you with two others. They want your prices, your service area and one button to tap. On a Facebook page they have to go looking for all three.',
  // Proof pictures taken from the American samples, replacing the ones in App.jsx
  proofPictures: {
    'call-bar': { img: 'us-call-bar' },
    'thumb-bar': { img: 'us-thumb-bar' },
    'owner-words': { img: 'us-owner-words', h: 353, alt: "A moving company's headline reading Careful moves, quoted in writing, above a plain paragraph that names Sacramento" },
    rating: { img: 'us-rating' },
  },
  ownWords: ['Written in your words, for your service area', 'What you do, where, and what it costs, in plain sentences. The cities you serve are named because people search for them.'],
  price: {
    intro: 'Fixed prices in US dollars, and nothing to pay until you have seen your homepage.',
    monthly: usd(p.monthly),
    per: 'a month, cancel any time',
    sum: [usd(p.setup), usd(p.setup + p.monthly), usd(firstYear)],
    list: [
      'A site of up to five pages on a domain in your name',
      'Tap-to-call, a quote form and your Google rating up front',
      'Your Google Business Profile set up properly',
      'Hosting, security and small changes within two business days',
      'No real inquiry in 90 days and the monthly stops until one comes',
      "Cancel any time on 30 days' notice, with no exit fee",
    ],
    note: `The ${usd(p.monthly)} is fixed for the first 12 months. After 12 monthly payments the files are yours. Leave earlier and you keep the domain. Taking the files too never costs more than ${yearOfMonthly}.`,
    others: [
      { name: 'Own it', price: `${usd(p.own)} once`, after: `first year of hosting included, then ${usd(p.ownMonthly)} a month`, text: `The same site, yours outright from day one: domain, files and copyright. ${usd(firstYear - p.own)} less than paying monthly for the first year.`, cta: 'See your homepage first', href: '#contact' },
      { name: 'Google Profile Fix', price: `${usd(p.profileFix)} once`, after: 'one fixed price', text: 'Your Google Business Profile claimed and set up properly, plus a review QR code. It comes off the Get Found setup if you upgrade within 60 days.', cta: 'Ask about my profile', href: '#contact' },
      { name: 'Quick jobs', price: `from ${usd(p.quickFrom)}`, after: 'fixed price, agreed before I start', text: `Facebook Page tune-up ${usd(p.facebookTuneup)}. Website rescue ${usd(p.rescue)} per fix. Review engine ${usd(p.reviewEngine)} a month.`, cta: 'Ask about a quick job', href: '#contact' },
    ],
  },
  workIntro: 'Two live sites you can open and use. Both are Australian. The samples above show what yours could look like for your trade.',
  work: [
    { key: 'gc-massage', name: 'Natalie Barton Remedial Massage', kind: 'Massage therapist, Gold Coast, Australia', text: 'A massage therapist who works from a home studio and travels to clients. The first screen lets you pick studio or your place and see the price right away, with one button to book and one to call.', href: '/clients/gc-massage/', cta: 'Open the site' },
    { key: 'genretro', name: 'Gen Retro Games', kind: 'Online store, my own, Australia', text: 'My own retro gaming store, built and run on Shopify: product pages, a games list, buying guides and checkout. It is where I test what actually gets people to buy.', href: 'https://genretrogames.com', cta: 'Visit the store' },
  ],
  // Numbers from my own store (src/seo-proof.js), shown in full inside the SEO section
  proof: PROOF_US,
  seo: {
    list: [
      ['Your Google Business Profile', 'Set up so you can show on Google Maps for what you do and where you work.'],
      ['Pages people search for', 'A clear page for each main job, with the cities you serve on it.'],
      ['Titles worth clicking', 'The line people see on Google, rewritten to say what you do, where, and why to call you.'],
      ['More reviews', 'A link and a QR code that go straight to your Google review form.'],
    ],
    note: `It takes months, not days, and nobody can promise you first place. Your Google Business Profile and pages for your service area already come with the ${usd(p.monthly)} plan. Already have a website? I look first, then give you one fixed price.`,
    cta: 'Ask about SEO for my business',
    href: '#contact',
  },
  ads: {
    list: [
      ['Ad Pack', `${usd(p.adPack)} once`, 'Three short videos, three images and the wording, ready for you to run.'],
      ['Ads Kickstart', `${usd(p.adsKickstart)} once`, 'The Ad Pack, plus I set up one campaign in your own ad account.'],
      ['Ads Care', `${usd(p.adsCare)} a month`, 'I look after your ads every week. Cancel any time.'],
    ],
    note: 'You pay Facebook for the ad spend on your own card. My fee is separate.',
    cta: 'Ask for the free first video',
    href: '#contact',
  },
  about: {
    text: 'builds every site from the Gold Coast, Australia, for small businesses anywhere in the world. Everything happens online and by email, so it works the same in New York, London or Auckland.',
    deal: 'The deal is simple: see your homepage first, and pay nothing unless you want it.',
    facts: [['Based', 'Gold Coast, Australia'], ['Size', 'One person, no staff'], ['Reply time', 'By your next business day'], ['Email', EMAIL, `mailto:${EMAIL}`]],
  },
  faqs: [
    ['Do you only build for contractors?', 'No. I build for contractors and local services: mechanics, driving schools, groomers, concrete, cleaning, salons, massage. It suits any business whose customers find it on Google and then call or text.'],
    ['You are in Australia. How does that work?', 'We do it all online and by email, so you do not need to catch me live. Time zones do not matter: I reply by your next business day. The site, your Google Business Profile and the domain in your name work the same wherever I am.'],
    ['I already have a site. Can you fix it instead?', `Yes. Website Rescue is ${usd(p.rescue)} per fix, with the price agreed before I start. If the site is hacked or the platform is dead, I look first and quote after.`],
    ['Can you fix my Google Business Profile on its own?', `Yes, that is the ${usd(p.profileFix)} Google Profile Fix. If you take Get Found within 60 days, the ${usd(p.profileFix)} comes off the setup.`],
    ['How long does it take?', 'A sample homepage in two business days. A full site live on your own domain about a week after you say yes, sooner if you send photos and prices quickly.'],
    ['Who owns the site and the domain?', `The domain is registered in your name from day one. On Get Found the files and copyright are yours after 12 monthly payments. Leave earlier and you keep the domain, and you can take the files by paying the rest of the 12 payments, never more than ${yearOfMonthly}. On Own it they are yours from the start.`],
    ['Can you get me more clicks without ads?', 'Yes, that is SEO. I work on your Google Business Profile, your page titles, your service pages and your reviews. It usually takes months, and nobody can promise you first place on Google. I show you the numbers from Google as we go.'],
    ['What is the 90-day promise?', `If your site and Google profile have not brought you a real inquiry within 90 days of going live, the ${usd(p.monthly)} a month pauses until one comes. Your site stays online. A real inquiry is a call of 60 seconds or more, a form or a Google message from a new customer. It is not a promise about Google rankings or a number of jobs.`],
    ['Is there a contract?', "There is no minimum term. Cancel Get Found any time with 30 days' notice, and there is no exit fee. The monthly price is fixed for the first 12 months, and the domain stays yours. Own it has no term at all."],
  ],
  contactTitle: 'Tell me your trade and your city. I will do the rest.',
  footer: {
    tagline: 'Websites for small businesses anywhere in the world. You see yours before you pay.',
    legal: 'Matthew Logan trading as On The Edge, Gold Coast, Queensland, Australia. Australian business number 30 257 537 267. Prices on this page are in US dollars, for customers outside Australia.',
  },
}
