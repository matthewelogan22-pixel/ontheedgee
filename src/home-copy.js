// The words on the homepage, once for Australia (/) and once for the United States (/us).
// App.jsx holds the layout; both versions use the same components.
import { US_PRICES, usd } from './region.js'
import { pricing } from './plans.js'
import { PROOF_AU, PROOF_US, STORE_NOW } from './seo-proof.js'
import { SIMPLE, US_SIMPLE } from './examples.js'

export const PHONE = '+61468825328'
export const EMAIL = 'ontheedgeai@ontheedgeau.com'

const au = pricing('au')
const us = pricing('us')

export const AU = {
  region: 'au',
  title: 'Websites for Tradies: See Yours Before You Pay | On The Edge',
  phoneShown: '0468 825 328',
  cta: { href: '/free-sample', header: 'Free sample', plan: 'See a free sample first' },
  hero: {
    lead: 'I build your homepage first, free, within two business days, with your real business details. Like it and a simple site goes live for $299, then $79 a month. Do not like it and you owe nothing.',
    facts: ['Nothing upfront on a monthly plan, and no lock-in', 'Your web address is in your name from day one', 'On the Gold Coast and happy to meet in person, or anywhere in the world by text', 'Matthew Logan, ABN 30 257 537 267'],
  },
  samplesTitle: 'See what you get for each price',
  samplesIntro: 'Open any of them and have a play. Get Found and Stand Out show made-up businesses, so you can see the work before you ask. Yours would carry your name, your suburbs and your prices.',
  examples: { simple: SIMPLE },
  steps: [
    ['You text your trade and suburb', 'Or fill in the free sample form. Nothing else is needed. I start from your Google listing and your Facebook page.'],
    ['I build your homepage, free', 'Within two business days you get a link. It opens a real homepage for your business on your phone.'],
    ['You tell me what to change', 'Or that you do not want it. If not, nothing is owed and the page comes down.'],
    ['It goes live on your own address', 'You buy the domain in your own name, usually under $30 a year, and I connect it. After that, you text me changes and I make them within two business days.'],
  ],
  proofIntro: 'A new customer is comparing you with two others. They want your prices, your suburbs and one button to tap. On a Facebook page they have to go looking for all three.',
  ownWords: ['Written in your words, for your suburbs', 'What you do, where, and what it costs, in plain sentences. Suburbs are named because people search for them.'],
  price: {
    ...au,
    // Take this line out once three clients have used it (the same offer is in pages/FreeSample.jsx)
    founders: 'My first three Get Found clients pay no $299 setup. In return I ask for an honest line about the work, and I say next to it that the setup was free.',
    others: [
      { name: 'Google Profile Fix', price: '$350 once', after: 'set up this week', text: 'Your Google Business Profile claimed and set up properly, plus a review QR code. It comes off the Get Found setup if you upgrade within 60 days.', cta: 'Ask about my profile', href: '#contact' },
      { name: 'Quick jobs', price: 'from $49', after: 'fixed price, agreed before I start', text: 'Facebook Page tune-up $149. Website rescue $149 per fix. Review engine $49 a month. Missed-call text-back $149 setup.', cta: 'Ask about a quick job', href: '#contact' },
    ],
  },
  workIntro: 'Three sites I designed and built. The store is live now. The other two are built and waiting to launch.',
  work: [
    { key: 'sleepeazi', film: 'sleepeazi', name: 'Sleep Eazi', kind: 'Adjustable beds, my dad’s business. Not live yet', text: 'My dad sells adjustable beds, mostly over the phone. I built him a new site made for ordering online. As you scroll, the bed goes through one night: head up to read, one side down, flat at midnight, up again in the morning.' },
    { key: 'genretro', shot: 'genretro-store.webp', name: 'Gen Retro Games', kind: 'Online store, my own. Live', text: 'My own retro gaming store, built and run on Shopify: product pages, a games list, buying guides and checkout. I did its SEO myself too.', results: STORE_NOW.au, href: 'https://genretrogames.com', cta: 'Visit the store' },
    { key: 'gc-massage', phones: [['natalie-about.webp', 'The About Nat page on a phone'], ['natalie-book.webp', 'Choosing a massage on a phone']], name: 'Natalie Barton Remedial Massage', kind: 'Massage therapist, Gold Coast. Not launched yet', text: 'Built around her own photos and her own story. You pick the massage, studio or your place, and how long, and see the price before you ask for a time. The phone number and prices are stand-ins until she confirms hers.', href: '/clients/gc-massage/', cta: 'Look around the site' },
  ],
  // The short list that replaces the long SEO, ads, videos and guides sections on the Australian page
  more: [
    { id: 'seo', name: 'More clicks without ads', price: 'fixed quote first', text: 'This is called SEO. I set up your Google profile, your titles and a page for each main job, so more people can find you. It takes months, and nobody can promise you first place.', cta: 'See how SEO works', href: '/seo-for-small-business' },
    { id: 'win-back', name: 'Bring past customers back', price: 'from $99 a month', text: 'I write a short text and email inviting past customers back, send it, and pass every reply to you. $199 for one campaign, or $99 a month for one every month, plus about 6c a text. It only goes to people who agreed to get offers from you, and every message has an opt-out.', cta: 'Ask about a win-back campaign', href: '#contact' },
    { id: 'guides', name: 'Do it yourself', price: 'free', text: 'Step-by-step guides with short videos: your Google profile, your Facebook page and building your own website. No email address needed.', cta: 'See all the guides', href: '/guides' },
  ],
  // Prices and wording match the three plans on /receptionist
  receptionist: {
    title: 'A receptionist for when you’re on a job',
    intro: 'It can answer your website and your phone while your hands are full, and help you keep up with quotes and unpaid invoices. It’s automated, and it tells people that first.',
    cta: 'Try the receptionist',
    list: [
      { name: 'Website receptionist', price: '$199 once', text: 'Answers questions on your website from your own prices and hours, takes the job details and passes them to you. Nothing to pay each month.', cta: 'Ask it something', href: '/receptionist#try' },
      { name: 'Phone receptionist', price: '$279 once', text: 'Picks up when you can’t, takes the same details and sends them to you in writing. You also pay a phone service each month, direct to them.', cta: 'See how it answers', href: '/receptionist#phone' },
      { name: 'Office Helper', price: '$349 once', text: 'Each weekday morning it lists the quotes to follow up and the invoices that are late, with the messages already written. It runs in your own Google account. Nothing to pay each month.', cta: 'See a morning list', href: '/receptionist#office' },
    ],
  },
  // Numbers from my own store (src/seo-proof.js): a short block before "More ways I can help"
  proof: PROOF_AU,
  seo: {
    list: [
      ['Your Google profile', 'Set up so you can show on Google Maps for what you do and where you work.'],
      ['Pages people search for', 'A clear page for each main job, with your real suburbs on it.'],
      ['Titles worth clicking', 'The line people see on Google, rewritten to say what you do, where, and why to call you.'],
      ['More reviews', 'A link and a QR code that go straight to your Google review form.'],
    ],
    note: 'It takes months, not days, and nobody can promise you first place. Your Google profile and pages for your suburbs already come with every plan. Already have a website? I look first, then give you one fixed price.',
    cta: 'See how SEO works',
    href: '/seo-for-small-business',
  },
  // Prices for all three ad packs are on /free-ad
  ads: {
    intro: 'Short videos and pictures for Facebook and Instagram, made from your own photos and prices. Your first video is free. Three videos and three pictures are $249 once.',
    cta: 'Watch the sample ads',
    href: '/free-ad',
    posting: 'I can post your job photos for you too: 12 posts a month on Facebook, Instagram and Google. $99 a month with a website plan, or $179 on its own.',
  },
  about: {
    text: 'builds every site from the Gold Coast, for trades and small businesses in Australia and around the world. I started with free sample homepages for businesses that only had a Facebook page.',
    deal: 'That is still the deal: see it first, pay nothing unless you want it.',
    promises: [
      ['Nothing upfront', 'On a monthly plan you pay the setup when your site goes live, not before.'],
      ['No lock-in', "It runs month to month. Leave with 30 days' notice and there is no exit fee."],
      ['Your name on the address', 'You buy the web address in your own name, so you keep it even if you leave me.'],
      ['A 90-day promise', 'If a monthly plan has not brought you a real enquiry within 90 days of going live, the monthly fee stops until one comes.'],
      ['The same person every time', 'I build it, I answer you, and I make your small changes within two business days.'],
    ],
    facts: [['Based', 'Gold Coast, Queensland'], ['Size', 'One person, no staff'], ['Phone', '0468 825 328', `tel:${PHONE}`], ['ABN', '30 257 537 267']],
  },
  faqs: [
    ['Do you only build for tradies?', 'Mostly trades and local services: mechanics, driving schools, groomers, concreters, cleaners, salons, massage. It suits any business whose customers find it on Google and then call or text.'],
    ['I already have a site. Can you fix it instead?', 'Yes. Website Rescue is $149 per fix, with the price agreed before I start. If the site is hacked or the platform is dead, I look first and quote after.'],
    ['Can you sort my Google listing on its own?', 'Yes, that is the $350 Google Profile Fix. If you take Get Found within 60 days, the $350 comes off the setup.'],
    ['Which of the three do I need?', `Get Found is enough if people mostly need your number, your prices and your suburbs. Take Stand Out if customers choose you on how your work looks. Custom is for a shop, bookings or something you have not seen anywhere else. You can start on Get Found and move up later: the $299 comes off the Stand Out setup if you move within 60 days.`],
    ['How long does it take?', 'A free sample homepage in two business days. A Get Found site is live on your own domain about a week after you say yes, and a Stand Out site about two weeks after. Sooner if you send photos and prices quickly. A Custom site has its date written in the quote.'],
    ['Who owns the site and the domain?', `You buy the domain in your own name with your ABN, usually under $30 a year, so it is yours from day one. I help you choose it and connect it. On Get Found and Stand Out the files and copyright are yours after 12 monthly payments. Leave earlier and you keep the domain, and you can take the files by paying the rest of the 12 payments, never more than ${au.early.found} on Get Found or ${au.early.stand} on Stand Out. If you pay once, or have a Custom site, they are yours once it is paid for.`],
    ['Can you answer my calls and messages when I’m on a job?', 'Yes. I set up an automated receptionist for your website ($199 once) or your phone ($279 once, plus a monthly phone service you pay direct). It answers from your own prices and hours, takes the job details and passes them to you. You still confirm the time and the price.'],
    ['Can you get me more clicks without ads?', 'Yes, that is SEO. I work on your Google profile, your page titles, your service pages and your reviews. It usually takes months, and nobody can promise you first place on Google. I show you the numbers from Google as we go.'],
    ['What is the 90-day promise?', 'If your site and Google profile have not brought you a real enquiry within 90 days of going live, the monthly fee pauses until one comes. That covers Get Found and Stand Out. Your site stays online. A real enquiry is a call of 60 seconds or more, a form or a Google message from a new customer. It is not a promise about Google rankings or a number of jobs.'],
    ['Is there a contract?', "No lock-in. Cancel Get Found or Stand Out any time with 30 days' notice, and there is no exit fee. The monthly price is fixed for the first 12 months, and the domain stays yours. Paying once has no term at all."],
  ],
  contactTitle: 'Tell me your trade and your suburb. I will do the rest.',
  footer: {
    tagline: 'Websites for small businesses in Australia and anywhere in the world. You see yours before you pay.',
    legal: 'Matthew Logan trading as On The Edge. ABN 30 257 537 267. Gold Coast, Queensland. No GST is added to any price.',
  },
}

const p = US_PRICES

export const US = {
  region: 'us',
  title: 'Websites for Small Businesses Anywhere in the World | On The Edge',
  phoneShown: '+61 468 825 328',
  cta: { href: '#contact', header: 'Get a sample', plan: 'See your homepage first' },
  hero: {
    lead: `I build your homepage first, within two business days, with your real business details. You only pay if you keep it: ${usd(p.setup)} when it goes live, then ${usd(p.monthly)} a month, and you can cancel any time.`,
    facts: ['Nothing upfront on a monthly plan, and no minimum term', 'Your web address is in your name from day one', 'For small businesses anywhere in the world, with prices in US dollars'],
  },
  samplesTitle: 'See what you get for each price',
  samplesIntro: 'Open any of them and have a play. Get Found and Stand Out show made-up businesses, so you can see the work before you ask. Yours would carry your name, your service area and your prices.',
  examples: { simple: US_SIMPLE },
  steps: [
    ['You tell me your trade and city', 'Use the form on this page. Nothing else is needed. I start from your Google listing and your Facebook page.'],
    ['I build your homepage first', 'Within two business days you get a link by email. It opens a real homepage for your business on your phone.'],
    ['You tell me what to change', 'Or that you do not want it. If not, you owe nothing and the page comes down.'],
    ['It goes live on your own address', 'You buy the domain in your own name, usually under $25 a year, and I connect it. After that, you email me changes and I make them within two business days.'],
  ],
  proofIntro: 'A new customer is comparing you with two others. They want your prices, your service area and one button to tap. On a Facebook page they have to go looking for all three.',
  ownWords: ['Written in your words, for your service area', 'What you do, where, and what it costs, in plain sentences. The cities you serve are named because people search for them.'],
  price: {
    ...us,
    others: [
      { name: 'Google Profile Fix', price: `${usd(p.profileFix)} once`, after: 'one fixed price', text: 'Your Google Business Profile claimed and set up properly, plus a review QR code. It comes off the Get Found setup if you upgrade within 60 days.', cta: 'Ask about my profile', href: '#contact' },
      { name: 'Quick jobs', price: `from ${usd(p.quickFrom)}`, after: 'fixed price, agreed before I start', text: `Facebook Page tune-up ${usd(p.facebookTuneup)}. Website rescue ${usd(p.rescue)} per fix. Review engine ${usd(p.reviewEngine)} a month.`, cta: 'Ask about a quick job', href: '#contact' },
    ],
  },
  workIntro: 'Three sites I designed and built. All three are Australian. The store is live now. The other two are built and waiting to launch.',
  work: [
    { key: 'sleepeazi', film: 'sleepeazi', name: 'Sleep Eazi', kind: 'Adjustable beds, my dad’s business, Australia. Not live yet', text: 'My dad sells adjustable beds, mostly over the phone. I built him a new site made for ordering online. As you scroll, the bed goes through one night: head up to read, one side down, flat at midnight, up again in the morning.' },
    { key: 'genretro', shot: 'genretro-store.webp', name: 'Gen Retro Games', kind: 'Online store, my own, Australia. Live', text: 'My own retro gaming store, built and run on Shopify: product pages, a games list, buying guides and checkout. I did its SEO myself too.', results: STORE_NOW.us, href: 'https://genretrogames.com', cta: 'Visit the store' },
    { key: 'gc-massage', phones: [['natalie-about.webp', 'The About Nat page on a phone'], ['natalie-book.webp', 'Choosing a massage on a phone']], name: 'Natalie Barton Remedial Massage', kind: 'Massage therapist, Gold Coast, Australia. Not launched yet', text: 'Built around her own photos and her own story. You pick the massage, studio or your place, and how long, and see the price before you ask for a time. The phone number and prices are stand-ins until she confirms hers.', href: '/clients/gc-massage/', cta: 'Look around the site' },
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
    note: `It takes months, not days, and nobody can promise you first place. Your Google Business Profile and pages for your service area already come with every plan. Already have a website? I look first, then give you one fixed price.`,
    cta: 'Ask about SEO for my business',
    href: '#contact',
  },
  ads: {
    intro: 'Short videos and pictures for Facebook and Instagram, made from your own photos and prices. Your first video is free.',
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
    promises: [
      ['Nothing upfront', 'On a monthly plan you pay the setup when your site goes live, not before.'],
      ['No lock-in', "It runs month to month. Leave with 30 days' notice and there is no exit fee."],
      ['Your name on the address', 'You buy the web address in your own name, so you keep it even if you leave me.'],
      ['A 90-day promise', 'If a monthly plan has not brought you a real inquiry within 90 days of going live, the monthly fee stops until one comes.'],
      ['The same person every time', 'I build it, I answer you, and I make your small changes within two business days.'],
    ],
    facts: [['Based', 'Gold Coast, Australia'], ['Size', 'One person, no staff'], ['Reply time', 'By your next business day'], ['Email', EMAIL, `mailto:${EMAIL}`]],
  },
  faqs: [
    ['Do you only build for contractors?', 'No. I build for contractors and local services: mechanics, driving schools, groomers, concrete, cleaning, salons, massage. It suits any business whose customers find it on Google and then call or text.'],
    ['You are in Australia. How does that work?', 'We do it all online and by email, so you do not need to catch me live. Time zones do not matter: I reply by your next business day. The site, your Google Business Profile and the domain in your name work the same wherever I am.'],
    ['I already have a site. Can you fix it instead?', `Yes. Website Rescue is ${usd(p.rescue)} per fix, with the price agreed before I start. If the site is hacked or the platform is dead, I look first and quote after.`],
    ['Can you fix my Google Business Profile on its own?', `Yes, that is the ${usd(p.profileFix)} Google Profile Fix. If you take Get Found within 60 days, the ${usd(p.profileFix)} comes off the setup.`],
    ['Which of the three do I need?', `Get Found is enough if people mostly need your number, your prices and your service area. Take Stand Out if customers choose you on how your work looks. Custom is for a shop, bookings or something you have not seen anywhere else. You can start on Get Found and move up later: the ${usd(p.setup)} comes off the Stand Out setup if you move within 60 days.`],
    ['How long does it take?', 'A sample homepage in two business days. A Get Found site is live on your own domain about a week after you say yes, and a Stand Out site about two weeks after. Sooner if you send photos and prices quickly. A Custom site has its date written in the quote.'],
    ['Who owns the site and the domain?', `You buy the domain in your own name, usually under $25 a year, so it is yours from day one. I help you choose it and connect it. On Get Found and Stand Out the files and copyright are yours after 12 monthly payments. Leave earlier and you keep the domain, and you can take the files by paying the rest of the 12 payments, never more than ${us.early.found} on Get Found or ${us.early.stand} on Stand Out. If you pay once, or have a Custom site, they are yours once it is paid for.`],
    ['Can you get me more clicks without ads?', 'Yes, that is SEO. I work on your Google Business Profile, your page titles, your service pages and your reviews. It usually takes months, and nobody can promise you first place on Google. I show you the numbers from Google as we go.'],
    ['What is the 90-day promise?', `If your site and Google profile have not brought you a real inquiry within 90 days of going live, the monthly fee pauses until one comes. That covers Get Found and Stand Out. Your site stays online. A real inquiry is a call of 60 seconds or more, a form or a Google message from a new customer. It is not a promise about Google rankings or a number of jobs.`],
    ['Is there a contract?', "There is no minimum term. Cancel Get Found or Stand Out any time with 30 days' notice, and there is no exit fee. The monthly price is fixed for the first 12 months, and the domain stays yours. Paying once has no term at all."],
  ],
  contactTitle: 'Tell me your trade and your city. I will do the rest.',
  footer: {
    tagline: 'Websites for small businesses anywhere in the world. You see yours before you pay.',
    legal: 'Matthew Logan trading as On The Edge, Gold Coast, Queensland, Australia. Australian business number 30 257 537 267. Prices on this page are in US dollars, for customers outside Australia.',
  },
}
