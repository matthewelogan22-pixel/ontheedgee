// Content for the static SEO pages (trade pages, hub, Gold Coast page).
// Rules: true statements only, no invented reviews, numbers or clients; no em dashes; Matt's first-person voice.

import { US_PRICES, usd } from '../../src/region.js'
import { pricing } from '../../src/plans.js'

export const PRICE_LINE = '$299 when it goes live, then $79 a month. No lock-in.'
// Every animated example is a Stand Out site, so its picture carries this price.
export const STAND_LINE = 'Stand Out plan, $699 then $129 a month'

export const SHARED_FAQ = [
  ['What does it cost?', 'Get Found is $299 once when your site goes live, then $79 a month with no lock-in. That covers up to five pages, tap-to-call, a quote form, your Google Business Profile set up, hosting, and small changes within two business days. If you would rather own it outright, Own It is $999 once with the first year of hosting included, then $29 a month. Stand Out is an animated site for $699 once, then $129 a month. Custom sites start from $4,500. No GST is added. You buy your own domain, usually under $30 a year.'],
  ['Do I pay anything before I see it?', 'No. I build your homepage first, free, within two business days, using your real business details. You look at it on your phone. If you like it, it goes live. If you do not, you owe nothing.'],
  ['Who owns the domain?', 'You do. You buy it in your own name, usually under $30 a year, and I help you connect it. Cancel the monthly plan whenever you like and the domain stays yours.'],
  ['What if it does not bring in any work?', 'If your site has not brought a real enquiry within 90 days of going live, the monthly fee stops until one comes.'],
]

// Two more answers for the Gold Coast and tradie pages. Same facts as src/home-copy.js and terms/.
export const TIMING_FAQ = [
  ['How long does it take?', 'A sample homepage in two business days. A Get Found site is live on your own domain about a week after you say yes, and a Stand Out site about two weeks after. Sooner if you send photos and prices quickly.'],
  ['How do I cancel?', "Any time, on 30 days' notice. The domain is in your name and stays yours."],
]

export const TRADES = [
  {
    slug: 'websites-for-driving-instructors',
    short: 'Driving instructors',
    title: 'Driving School Websites, Free Homepage First | On The Edge',
    desc: 'A driving school website that shows your prices, packages and suburbs, with booking in a tap. See your homepage free first. $299 when live, then $79 a month.',
    h1: 'Websites for driving instructors',
    lead: [
      'Learners, and the parents paying for the lessons, look you up on their phone before they book. They want to know three things quickly: what a lesson costs, whether you cover their suburb, and how to book.',
      'I build websites for driving instructors that answer all three on the first screen. I build your homepage first, free, so you can see it before you pay anything.',
    ],
    checksTitle: 'What learners and parents check before they book',
    checks: [
      'The price of a single lesson, a package, and a test-day package',
      'Whether you pick up from their suburb, school or work',
      'Auto or manual, and the car they will sit the test in',
      'How to book a time without a phone call during school hours',
      'Your Google rating and what other learners say',
      'Your instructor accreditation',
    ],
    featuresTitle: 'What goes on a driving school website',
    features: [
      ['Booking in a tap', 'Learners pick a time that suits and send you a request with their name, number and pick-up suburb. If you already use a booking app, the Book button goes straight to it.'],
      ['Prices and packages in plain view', 'Single lessons, lesson packs and test-day packages, at the prices you set. Parents comparing instructors can see it all without asking.'],
      ['Your suburbs, listed clearly', 'The suburbs, schools and test centres you cover, so a learner knows at a glance that you come to them.'],
      ['Call and Text buttons that stay on screen', 'On a phone, a bar along the bottom keeps Call and Text one tap away, wherever they scroll.'],
      ['Your Google rating up top', 'Your star rating sits on the first screen, where a nervous learner looks for it.'],
    ],
    sample: { href: '/preview/sample-driving-school.html', label: 'driving school' },
    updated: '2026-12-17',
    shot: { src: '/img/samples/driving-school.webp', alt: 'First screen of a sample driving school website on a phone' },
    more: [
      { h2: 'What a price list can look like', body: [
        'Learners compare price, suburb and the next free time. A short list they can read without zooming does more than a paragraph about your passion for road safety.',
        { example: { title: 'Example only. The prices are made up, yours go here.', rows: [
          ['Single lesson, 60 minutes', 'Auto. Pick-up from home, school or work in your area.', '$80'],
          ['Five-lesson pack', 'Five 60-minute lessons, used within six months.', '$380'],
          ['Test-day package', 'A 45-minute warm-up, the car for the test, and a lift home.', '$210'],
        ], note: 'Add your cancellation rule in one line underneath, so nobody is surprised.' } },
      ] },
      { h2: 'Answer the logbook question once', body: [
        'Parents often ask how lessons count. In Queensland, an hour with an accredited driver trainer counts as three hours in the logbook, for up to 10 hours of lessons. That is 30 of the 100 hours. A trip at night can count as triple time or as night hours, but not both.',
        'Other states have their own rules, so your page should explain yours. Two or three lines in plain words save you the phone call, and give Google a useful page to show.',
      ] },
      { h2: 'Searches worth writing for', body: [
        'Each of these deserves its own line or section on your site, with the real suburbs you drive to:',
        { ul: ['driving lessons, plus a suburb', 'automatic or manual driving instructor near me', 'driving test package, plus the test centre', 'refresher driving lessons for adults', 'driving lessons for nervous learners', 'overseas licence conversion lessons'] },
        'Only list what you really teach. A page for a suburb you never drive to brings calls you have to turn down.',
      ] },
      { h2: 'A booking platform or your own site', body: [
        { table: { head: ['', 'Booking platform', 'Your own site'], rows: [
          ['Who else is on it', 'Other instructors near you', 'Only you'],
          ['Who sets the rules', 'The platform', 'You'],
          ['Good for', 'Filling gaps when you are new', 'People searching for your name or suburb'],
        ] } },
        'You do not have to pick one. Keep the platform for quiet weeks and send everyone else to your own site. Facebook is still good for photos of learners who passed, if they are happy for you to post them.',
      ] },
      { h2: 'What I need from you', body: [
        { ol: ['Your business name and the suburbs you cover.', 'Your prices, or a photo of your price list.', 'One photo of you with the car. A phone photo in daylight is fine.', 'How you take bookings now: text, phone or an app.'] },
        'That is enough for the free homepage. If you are not sure what to write, send me a text the way you would explain it to a parent.',
      ] },
    ],
    sources: [['Queensland Government, learner logbook', 'https://www.qld.gov.au/transport/licensing/getting/learner-logbook']],
    faq: [
      ['I get bookings through Facebook and a booking app. Do I need a website?', 'Keep both. Booking apps and marketplaces charge a commission on every lesson, and Facebook pages rarely show up when someone searches "driving instructor near me". Your own site is what Google shows for that search, and learners who find you there book you directly.'],
      ['Can it show my test-day package and logbook lessons?', 'Yes. Each package gets its own line with what is included and the price, in your words.'],
      ['I run a school with several instructors. Does it still suit?', 'Yes. Each instructor can have a short profile with their car, their suburbs and auto or manual, so learners pick the right person first time.'],
    ],
  },
  {
    slug: 'websites-for-mechanics',
    short: 'Mechanics',
    title: 'Mobile Mechanic Websites, Free Homepage First | On The Edge',
    desc: 'A mechanic website that says what you fix, where you are or which suburbs you cover, and gets the call. See your homepage free first. $299, then $79 a month.',
    h1: 'Websites for mobile mechanics and workshops',
    lead: [
      'When a car will not start or a warning light comes on, people search on their phone and call the first mechanic who looks close, open and trustworthy. Your site has a few seconds to show what you fix and where you are.',
      'I build websites for workshops and mobile mechanics that put your phone number, your services and your suburbs on the first screen. Your homepage is built first, free, so you see it before you pay.',
    ],
    checksTitle: 'What drivers check before they call a mechanic',
    checks: [
      'Whether you are open now, or can come out today',
      'What you work on: logbook services, brakes, diesel, auto electrical, roadworthy or safety certificates',
      'Where the workshop is, or which suburbs you drive to',
      'A rough price for a standard service',
      'That a logbook service with you keeps their new-car warranty',
      'Your Google rating',
    ],
    featuresTitle: 'What goes on a mechanic website',
    features: [
      ['"What\'s it doing?" for mobile mechanics', 'Customers tap what the car is doing, such as not starting, a noise or a warning light, and send it to you before you head out. You arrive knowing what to bring.'],
      ['Open-now and directions for workshops', 'Your hours, whether you are open right now, and a tap for directions to the roller door.'],
      ['Book a service', 'A short form for the car, the service and a preferred day. It lands in your messages, not a spreadsheet.'],
      ['Your services in plain words', 'Logbook servicing, brakes, tyres, batteries, air con, pre-purchase inspections, roadworthies: whatever you do, listed the way customers search for it.'],
      ['A big phone number', 'Tap-to-call in the header and a Call and Text bar on phones.'],
    ],
    example: ['mechanic'],
    updated: '2026-12-17',
    more: [
      { h2: 'Mobile or workshop: what changes', body: [
        { table: { head: ['', 'Mobile mechanic', 'Workshop'], rows: [
          ['First line', 'Your car, fixed in your driveway', 'Where you are and when you open'],
          ['Main button', 'Tell me what it is doing', 'Book a service'],
          ['Location', 'The suburbs you drive to', 'Address, map and parking'],
          ['Google profile', 'Service area, home address hidden', 'Street address showing'],
        ] } },
        'Do both? The homepage can ask "come to you, or bring it in?" and send people the right way.',
      ] },
      { h2: 'The message that saves a wasted trip', body: [
        'Half the job is knowing what you are driving to. The form on your site can ask for exactly what you would ask on the phone:',
        { ul: ['Make, model, year and rego', 'What it is doing: will not start, a noise, a warning light, overheating', 'Where the car is, and if there is room to work on it', 'Whether it can be driven', 'A photo of the dash, if a light is on'] },
        'It arrives as a text or an email, so you can answer between jobs.',
      ] },
      { h2: 'What a price list can look like', body: [
        { example: { title: 'Example only. The prices are made up, yours go here.', rows: [
          ['Logbook service', 'Four-cylinder petrol. Oil, filter and the checks in your book.', 'from $280'],
          ['Pre-purchase inspection', 'Written report and photos the same day.', '$220'],
          ['Call-out and diagnosis', 'Comes off the bill if you go ahead with the repair.', '$110'],
        ], note: 'A "from" price is fine. No price at all sends people to the next result.' } },
        'More on this in my guide to [listing prices and service areas](/guides/prices-and-service-areas).',
      ] },
      { h2: 'Searches worth writing for', body: [
        { ul: ['mobile mechanic, plus a suburb', 'car will not start, mechanic near me', 'logbook service, plus a make of car', 'pre-purchase car inspection', 'brake pads replaced at home', 'roadworthy or safety certificate, plus a suburb'] },
        'Each job you want more of gets its own section, in those words. Leave out the ones you do not do.',
      ] },
      { h2: 'Put your licence number where people look', body: [
        'In New South Wales and Western Australia, a motor repair business needs a licence, and that includes mobile repairers. If you hold one, the number goes near the top of the page and in the footer. Trade qualifications and insurance can sit beside it.',
      ] },
      { h2: 'What I need from you', body: [
        { ol: ['Your business name, and the suburbs you cover or your address.', 'The jobs you want more of, and the ones you would rather skip.', 'Your usual prices, even rough ones.', 'Two or three photos: you, the van or workshop, and a job in progress.'] },
        'That is enough for the free homepage. I work out the rest from your Google listing and your Facebook page.',
      ] },
    ],
    sources: [['NSW Government, motor vehicle repairer licence', 'https://www.nsw.gov.au/business-and-economy/running-a-business/industry-specific-business-requirements/working-as-a-motor-vehicle-repairer/motor-vehicle-repairer-licence'], ['WA Government, motor vehicle repair business licence', 'https://www.wa.gov.au/government/multi-step-guides/motor-vehicle-repair-business-licence']],
    faq: [
      ['I am mobile with no workshop. Can I still show up on Google Maps?', 'Yes. Google lets businesses that travel to customers set a service area and hide their home address. Setting up your Google Business Profile that way is part of Get Found.'],
      ['I only want certain jobs. Can the site filter people out?', 'Yes. The site can say what you do not work on, such as trucks, tyres or body work, so those calls never reach you.'],
      ['Can customers book a service online?', 'Yes. They choose the service and a day, and the request comes to you by text or email. You confirm the time.'],
    ],
  },
  {
    slug: 'websites-for-electricians',
    example: ['electrician'],
    short: 'Electricians',
    title: 'Electrician Websites, Free Homepage First | On The Edge',
    desc: 'An electrician website with your licence number, the jobs you do and the suburbs you cover, built for the phone. See your homepage free first. $299, then $79 a month.',
    h1: 'Websites for electricians',
    lead: [
      'Most people who need a sparky search on their phone, look at two or three sites and call the one that looks licensed, local and easy to reach.',
      'I build websites for electricians that show your licence, your jobs and your suburbs straight away, with a call button that never scrolls away. Your homepage comes first, free, before you pay a cent.',
    ],
    checksTitle: 'What customers look for before they call an electrician',
    checks: [
      'Your electrical contractor licence number',
      'The jobs you do: switchboards, safety switches, lights and power points, ceiling fans, smoke alarms, EV chargers, air con',
      'Whether you take urgent or after-hours call-outs',
      'The suburbs you cover',
      'Photos of real jobs and your Google rating',
      'An easy way to get a quote',
    ],
    featuresTitle: 'What goes on an electrician website',
    features: [
      ['Your licence where customers look', 'Your licence number in the header area and footer, so the first question is answered before it is asked.'],
      ['One button per job', 'Customers tap the job they need and it opens a text to you with the job already written. Fewer back-and-forth messages before you quote.'],
      ['An urgent call button, if you do call-outs', 'A clear "power off or sparking? Call now" line for the jobs that cannot wait. Leave it off if you do not do after-hours work.'],
      ['Photos of your work', 'Switchboards, lighting jobs and installs from your own phone. Real photos beat stock pictures.'],
      ['Your suburbs and your rating', 'A plain list of the areas you cover and your Google stars near the top.'],
    ],
    updated: '2026-12-17',
    more: [
      { h2: 'Your licence number has to be on there', body: [
        'A website counts as advertising, so your licence details are more than a nice touch.',
        { ul: ['**Queensland:** the Electrical Safety Office says to include your registered name and electrical contractor licence number on your advertising, and lists websites, flyers, vehicle signs and radio. They have to be easy to read.', '**New South Wales:** the licence holder\'s name (or their registered business name) and licence number must be shown in all advertising, and you cannot advertise electrical wiring of any value without a current contractor licence.', '**Other states** have their own rules, so check with your regulator.'] },
        'I put your licence name and number in the first screen and again at the bottom of every page. In Queensland your Facebook posts do not have to repeat them if they link to a website that shows them.',
      ] },
      { h2: 'What a price list can look like', body: [
        'You cannot price every job unseen, but a few common ones with a clear starting point stop people ringing three sparkies just to get a rough idea.',
        { example: { title: 'Example only. The prices are made up, yours go here.', rows: [
          ['Call-out and first half hour', 'Weekdays, within 20 km.', '$140'],
          ['Ceiling fan, supplied by you', 'Existing wiring, standard ceiling.', 'from $160'],
          ['Safety switch', 'One circuit, supplied and tested.', 'from $220'],
          ['Switchboard upgrade', 'Send a photo for a price.', 'quote'],
        ], note: 'Show prices with GST already in them. If a call-out fee goes on top, show the total as clearly as the first price.' } },
      ] },
      { h2: 'Photos that save you a trip', body: [
        'Most jobs can be half quoted from pictures. The Text button on your site can ask for the right ones:',
        { ul: ['The switchboard, with the door open', 'The light, fan or power point to be replaced', 'Where the new one should go', 'The ceiling height, and whether there is roof space', 'For an EV charger, the car park and how far it is from the switchboard'] },
        'Tell people to take photos only, and to leave covers on. If something is hot, buzzing or sparking, the page tells them to keep clear and call.',
      ] },
      { h2: 'Searches worth writing for', body: [
        { ul: ['electrician, plus a suburb', 'emergency electrician near me', 'ceiling fan installation', 'switchboard upgrade cost', 'smoke alarm installation, plus a suburb', 'EV charger installation at home', 'power point not working'] },
        'Pick the jobs you like and that pay. Each one can have its own short section, with what is involved and a price or a quote button.',
      ] },
      { h2: 'What I need from you', body: [
        { ol: ['Your business name, licence name and licence number.', 'The suburbs you cover and whether you do after-hours work.', 'The five jobs you want more of.', 'A handful of photos from your phone. Neat switchboards are good ones.'] },
        'That is enough for the free homepage.',
      ] },
    ],
    sources: [
      ['Electrical Safety Office Queensland, licences and advertising', 'https://www.worksafe.qld.gov.au/news-and-events/newsletters/esafe-newsletters/esafe-editions/esafe-electrical/2024-newsletters/april-2024/understanding-qbcc-and-electrical-workers-licences-and-advertising'],
      ['NSW Government, building trade advertisements', 'https://www.nsw.gov.au/business-and-economy/running-a-business/advertising-laws-and-your-business/building-trade-advertisements'],
      ['business.gov.au, displaying prices', 'https://business.gov.au/legal/fair-trading/display-prices'],
    ],
    faq: [
      ['Can customers send me photos of the job?', 'Yes. The Text button opens a message to you, so they can attach photos of the switchboard or fitting straight away.'],
      ['I mainly do commercial work. Is this for me?', 'It suits sole traders and small crews who get work from local searches. If most of your work comes from builders and tenders, a site still helps them check you out, and the same price applies.'],
      ['Can the site say I am licensed if I work under a company?', 'Yes, and it should show the name the licence is in. If you trade under a different name, I put both on the page so customers can look you up.'],
    ],
  },
  {
    slug: 'websites-for-plumbers',
    example: ['plumber'],
    short: 'Plumbers',
    title: 'Plumber Websites, Free Homepage First | On The Edge',
    desc: 'A plumber website built for urgent calls: your licence, the jobs you do, your suburbs and a call button that stays on screen. See it free first. $299, then $79 a month.',
    h1: 'Websites for plumbers',
    lead: [
      'A burst pipe or a cold shower sends people straight to their phone. They call whoever looks local, licensed and available, often within a minute of searching.',
      'I build websites for plumbers that make the call easy: your number on every screen, the jobs you do, your licence and your suburbs. I build your homepage first, free, so you can see it before you decide.',
    ],
    checksTitle: 'What customers check before they call a plumber',
    checks: [
      'Whether you do emergency call-outs, and when',
      'The jobs you do: blocked drains, hot water, leaking taps and toilets, gas fitting, renovations',
      'Your plumbing licence number',
      'The suburbs you cover',
      'Whether you charge a call-out fee',
      'Your Google rating and photos of real jobs',
    ],
    featuresTitle: 'What goes on a plumber website',
    features: [
      ['Emergency first', 'If you do after-hours work, a clear emergency line with a call button sits at the top. If you do not, it stays off.'],
      ['Jobs listed the way people search', 'Blocked drains, hot water repairs and replacements, leaking taps, gas fitting. Each with a one-tap quote request.'],
      ['Your licence and insurance', 'Shown where customers look, so you do not have to answer it on every call.'],
      ['Call and Text, always in reach', 'A bar along the bottom of the phone screen with Call and Text, so nobody has to scroll back up.'],
      ['Suburbs and rating near the top', 'Your areas in plain words and your Google stars on the first screen.'],
    ],
    updated: '2026-12-17',
    more: [
      { h2: 'The licence details your website must show', body: [
        'Your website is advertising, and the building regulators treat it that way.',
        { ul: ['**Queensland:** the QBCC says your website, Facebook page and hipages profile must show the name your licence is in, say you are QBCC licensed, and give the number. An ad with only a trading name will most likely break the rules.', '**New South Wales:** the licence holder\'s name (or their registered business name) and licence number must be in all advertising, and you cannot advertise plumbing, draining or gas fitting of any value without a current contractor licence.', '**Other states** have their own rules, so check with your regulator.'] },
        'So if you trade under a business name but the licence is in your own name, both go on the page. I set that up from the start.',
      ] },
      { h2: 'What a price list can look like', body: [
        'The first question on every plumbing call is "what is your call-out fee?". Answer it on the page and the calls you get are from people who are fine with it.',
        { example: { title: 'Example only. The prices are made up, yours go here.', rows: [
          ['Call-out, weekdays', 'Includes the first 30 minutes.', '$130'],
          ['Call-out, nights and weekends', 'Includes the first 30 minutes.', '$240'],
          ['Blocked drain', 'Machine clear, one access point.', 'from $220'],
          ['Hot water replacement', 'Send a photo of the old unit and its label.', 'quote'],
        ], note: 'Show prices with GST already in them, and say what would make the job cost more.' } },
      ] },
      { h2: 'Help people while the water is running', body: [
        'Someone with a burst pipe is standing in water with a phone in one hand. A short "do this first" list near the call button helps them and shows you know the job:',
        { ol: ['Turn the water off at the meter.', 'If water is near power points or lights, stay out of it and turn the power off at the switchboard if you can reach it safely.', 'Call, and say what is leaking and where the meter is.'] },
        'You can word it your own way. If you do not take emergency work, leave it off, and the page can say when you can usually get there instead.',
      ] },
      { h2: 'Searches worth writing for', body: [
        { ul: ['plumber, plus a suburb', 'emergency plumber near me', 'blocked drain, plus a suburb', 'hot water system replacement', 'leaking toilet repair', 'gas fitter near me', 'tap dripping'] },
        'Drains and hot water usually deserve their own section each, because people search for the problem and not the trade.',
      ] },
      { h2: 'What I need from you', body: [
        { ol: ['Your business name, the name on your licence, and the number.', 'The suburbs you cover, and your hours.', 'Your call-out fee, if you are happy to show it.', 'A few photos: you, the van, and a tidy finished job.'] },
        'That is enough for the free homepage.',
      ] },
    ],
    sources: [
      ['QBCC, advertising', 'https://www.qbcc.qld.gov.au/running-business/advertising'],
      ['NSW Government, building trade advertisements', 'https://www.nsw.gov.au/business-and-economy/running-a-business/advertising-laws-and-your-business/building-trade-advertisements'],
      ['business.gov.au, displaying prices', 'https://business.gov.au/legal/fair-trading/display-prices'],
    ],
    faq: [
      ['Should I show prices?', 'Many plumbers show a call-out fee or a "from" price for common jobs like a hot water replacement, and quote the rest. It is your call. The site can show either, or just "free quotes".'],
      ['Can I keep my existing phone number and email?', 'Yes. The site uses your current number and email. Nothing changes for your customers except that they can find you.'],
      ['I do gas as well. Can it show both licences?', 'Yes. Each licence can sit next to the work it covers, so gas customers see the gas licence and drain customers see the plumbing one.'],
    ],
  },
  {
    slug: 'websites-for-cleaners',
    example: ['cleaner'],
    short: 'Cleaners',
    title: 'Cleaning Business Websites, Free Homepage First | On The Edge',
    desc: 'A cleaning business website where customers tick what they need and send you the list, so you can quote fast. See your homepage free first. $299, then $79 a month.',
    h1: 'Websites for cleaning businesses',
    lead: [
      'People hiring a cleaner want to know what is included, roughly what it costs, and whether you can trust someone in their home. If your page only says "message us for a quote", many will move on to one that shows more.',
      'I build websites for cleaners that show your services and prices clearly and let customers send you exactly what they need. Your homepage is built first, free, so you see it before you pay.',
    ],
    checksTitle: 'What customers check before they book a cleaner',
    checks: [
      'What a regular clean includes, and what costs extra (ovens, windows, carpets)',
      'A rough price by home size, or your hourly rate',
      'End-of-lease cleans and whether you offer a bond-back re-clean',
      'That you are insured, and police-checked if you are',
      'The suburbs you cover and how soon you can start',
      'Your Google rating',
    ],
    featuresTitle: 'What goes on a cleaning business website',
    features: [
      ['Tick what you need', 'Customers tick the rooms and extras they want and send you the list by text. You have the details before you quote.'],
      ['Prices by home size', 'A simple "from" price for a two, three or four bedroom home, or your hourly rate, whichever way you price.'],
      ['End-of-lease section', 'What your end-of-lease clean covers, so renters can compare it with what their agent expects.'],
      ['Trust details up front', 'Insurance, police checks and how long you have been cleaning, in your words.'],
      ['Regular cleans', 'Weekly or fortnightly options, so one-off customers can become regulars.'],
    ],
    updated: '2026-12-17',
    more: [
      { h2: 'What a price list can look like', body: [
        'Cleaning is hard to price unseen, so show a starting price by home size and say what changes it.',
        { example: { title: 'Example only. The prices are made up, yours go here.', rows: [
          ['Regular clean, 2 bed 1 bath', 'Fortnightly. Kitchen, bathroom, floors and dusting.', 'from $120'],
          ['Regular clean, 4 bed 2 bath', 'Fortnightly. Same list, more of it.', 'from $190'],
          ['End-of-lease clean, 2 bed', 'Oven, inside cupboards and windows. Carpets quoted separately.', 'from $380'],
        ], note: 'Then one line on what costs extra: pets, blinds, a first clean after a long gap.' } },
      ] },
      { h2: 'The message that lets you quote in one go', body: [
        'One "how much for a clean?" text can take five replies to answer. Your site can collect the answers first:',
        { ul: ['Bedrooms, bathrooms and the suburb', 'One-off, weekly, fortnightly or end-of-lease', 'When it was last cleaned properly', 'Extras: oven, windows, inside the fridge, carpets', 'Pets, parking and how you get in', 'The date it has to be done by'] },
        'They tick boxes, it arrives as one text, and you send one price.',
      ] },
      { h2: 'End-of-lease cleans: renters can choose you', body: [
        'In Queensland, the tenancy authority (RTA) says tenants can clean the place themselves, hire a professional, or do a bit of both. A property manager can recommend a cleaner, but cannot make a tenant use the one they pick.',
        'So renters can shop around, often in a hurry and on a phone. A section that says what is included, what a re-clean covers, and how soon you can come is what they compare.',
      ] },
      { h2: 'Give people a reason to let you in', body: [
        'You are asking to be alone in someone\'s house. Say these things plainly, if they are true for you:',
        { ul: ['You are insured, and for what', 'You have a current police check', 'The same person comes each time', 'What happens with keys and alarm codes', 'What you do if something gets broken or missed'] },
        'A photo of you beats a stock photo of rubber gloves.',
      ] },
      { h2: 'Searches worth writing for', body: [
        { ul: ['house cleaner, plus a suburb', 'end of lease or bond cleaning, plus a suburb', 'regular cleaner near me', 'oven cleaning', 'Airbnb cleaner, plus a suburb', 'office cleaning for small offices'] },
        'Only the jobs you want. If you would rather have regulars than one-offs, the page can lead with that.',
      ] },
      { h2: 'What I need from you', body: [
        { ol: ['Your business name and the suburbs you cover.', 'What you charge now, by the hour or by the job.', 'What is included in a normal clean, and what is extra.', 'A photo of you, and any before and after photos you are allowed to share.'] },
        'That is enough for the free homepage.',
      ] },
    ],
    sources: [['Residential Tenancies Authority Queensland, vacating a rental property', 'https://www.rta.qld.gov.au/podcast/vacating-a-rental-property']],
    faq: [
      ['Can customers get a price online?', 'They can see your "from" prices and send you exactly what they need in one message. You reply with the final quote.'],
      ['I am nearly booked out. Is a website still worth it?', 'It can help you choose. Put your prices up front, name the suburbs you want, and ask for regular cleans first. The people who do not fit will not message.'],
      ['I also do office cleaning. Can that go on the site?', 'Yes. Home and commercial cleaning can each have their own section or page.'],
    ],
  },
  {
    slug: 'websites-for-hairdressers-and-barbers',
    example: ['hair', 'barber'],
    short: 'Hairdressers and barbers',
    title: 'Hair Salon and Barber Websites, Free Homepage First | On The Edge',
    desc: 'A salon or barber website with your services, prices, hours and your Fresha, Timely or Square booking link. See your homepage free first. $299, then $79 a month.',
    h1: 'Websites for hair salons and barbers',
    lead: [
      'Clients searching for a new hairdresser or barber want to see your work, your prices and how to book, usually in that order. A booking page on its own shows the times but not much else.',
      'I build websites for salons and barbershops that show your services, prices and hours and put your booking link behind one button. I build your homepage first, free, so you can see it before you pay.',
    ],
    checksTitle: 'What clients check before they book a salon or barber',
    checks: [
      'Photos of your cuts, colours or fades',
      'Prices, and how long each service takes',
      'Opening hours, and whether you take walk-ins',
      'How to book online without calling',
      'Where to park',
      'Your Google rating',
    ],
    featuresTitle: 'What goes on a salon or barber website',
    features: [
      ['Your booking link, kept', 'If you use Fresha, Timely, Square or another booking app, the Book button goes straight to it. You keep taking bookings the same way.'],
      ['Services with prices and times', 'Cuts, colours, treatments or fades with what each costs and how long it takes, so clients book the right slot.'],
      ['Hours, walk-ins and parking', 'Your opening hours, whether walk-ins are welcome, and where to park, all on the first screen.'],
      ['A gallery of your work', 'Photos from your own phone or Instagram, laid out so they load fast.'],
      ['Book, Call and Text bar', 'Along the bottom of the phone screen, always in reach.'],
    ],
    updated: '2026-12-17',
    more: [
      { h2: 'What a price list can look like', body: [
        'The price list is the part most people came for. Put it in words on the page, not in a photo of the board on the wall, so it can be read on a phone and picked up by Google.',
        { example: { title: 'Example only. The prices are made up, yours go here.', rows: [
          ['Women\'s cut and blow wave', 'About 60 minutes. Longer for thick hair.', 'from $85'],
          ['Half head of foils', 'About 2 hours, toner included.', 'from $160'],
          ['Skin fade', 'About 40 minutes.', '$45'],
          ['Kids under 12', 'Weekdays before 3 pm.', '$28'],
        ], note: 'Say what "from" depends on: length, thickness, or who does the cut.' } },
      ] },
      { h2: 'Card fees: check your old price list', body: ['Since 1 October 2026, businesses in Australia cannot add a surcharge for paying by eftpos, Visa, Mastercard or American Express. If your website, booking page or front counter still says "1.5% card fee", take it off.', 'You can still charge more on weekends or public holidays, but customers have to be told clearly before they book. One line above the price list does it, such as "A 15% surcharge applies on Sundays", with your own number and day.'] },
      { h2: 'Answer the questions people are shy about', body: [
        'A new client is a bit nervous. The site can settle that before they walk in:',
        { ul: ['How much notice you need to cancel, and whether you take a deposit', 'Whether a colour needs a patch test or a consult first', 'What happens if they are not happy with the cut or colour', 'Whether you do curly hair, textured hair, or beards', 'Whether kids, prams and wheelchairs can get in easily', 'Quiet appointments, if you offer them'] },
        'Only what is true for your shop. Short answers are fine.',
      ] },
      { h2: 'Searches worth writing for', body: [
        { ul: ['hairdresser, plus a suburb', 'barber near me open now', 'balayage, plus a suburb', 'curly hair specialist near me', 'skin fade, plus a suburb', 'kids haircut near me', 'walk in barber'] },
        'If you are known for one thing, give it its own section with your own photos. "Balayage in Robina" is easier to be found for than "hairdresser".',
      ] },
      { h2: 'What I need from you', body: [
        { ol: ['Your shop name, address and hours.', 'Your price list. A photo of the board is enough for me to type it up.', 'Your booking link, if you have one.', 'Six to ten photos of your work that clients are happy for you to use.'] },
        'That is enough for the free homepage.',
      ] },
    ],
    sources: [
      ['Australian Small Business Ombudsman, card surcharging fact sheet', 'https://www.asbfeo.gov.au/sites/default/files/2026-09/Card%20surcharging%20key%20messages%20and%20fact%20sheet%20only.pdf'],
      ['business.gov.au, displaying prices', 'https://business.gov.au/legal/fair-trading/display-prices'],
    ],
    faq: [
      ['I already use Fresha (or Timely, or Square). Why do I need a website?', 'Keep it. Your booking link sits behind the Book button. The website is what Google shows when someone searches "hairdresser near me" or "barber near me", and it shows your work, prices and hours before they book.'],
      ['Can it show my Instagram?', 'Yes. Your best photos go on the site itself, which loads faster than an embedded feed, with a link to your Instagram.'],
      ['I rent a chair. Can I have my own site?', 'Yes. It can have your name, your prices and your own booking link, and say which salon you work from. Check with the salon owner before you use their name or photos.'],
    ],
  },
  {
    slug: 'websites-for-landscapers',
    example: ['landscaper'],
    short: 'Landscapers',
    title: 'Landscaping Websites, Free Homepage First | On The Edge',
    desc: 'A landscaping website that shows your finished jobs, the work you take on and your suburbs, with a quick quote request. See it free first. $299, then $79 a month.',
    h1: 'Websites for landscapers and gardeners',
    lead: [
      'Landscaping is sold on photos. Before someone asks for a quote on a retaining wall, a new lawn or a full backyard, they want to see what you have built and know you work in their area.',
      'I build websites for landscapers and gardeners that lead with your finished jobs and make a quote request quick. Your homepage is built first, free, so you see it before you pay anything.',
    ],
    checksTitle: 'What customers check before they ask a landscaper for a quote',
    checks: [
      'Photos of finished jobs, ideally before and after',
      'The work you take on: design, paving, retaining walls, turf, irrigation, garden maintenance',
      'The suburbs you cover',
      'How the quote process works, and whether quotes are free',
      'Whether you do regular maintenance as well as one-off jobs',
      'Your Google rating',
    ],
    featuresTitle: 'What goes on a landscaping website',
    features: [
      ['Your jobs, front and centre', 'Before and after photos of your own work, the thing that sells landscaping.'],
      ['The jobs you do, drawn clearly', 'Each type of job with a simple drawing and a line on what it involves, so customers can point to what they want.'],
      ['Quote request with photos', 'Customers describe the job and text you photos of the yard, so your first visit is a quote, not a fact-finding trip.'],
      ['Maintenance plans', 'If you mow, prune and tidy on a schedule, a section for regular maintenance turns one-off jobs into ongoing work.'],
      ['Suburbs and rating', 'Where you work and your Google stars near the top.'],
    ],
    updated: '2026-12-17',
    more: [
      { h2: 'Say which work you are licensed for', body: [
        'Mowing and planting are one thing. Building is another, and customers do not always know the difference. In Queensland, the QBCC\'s structural landscaping licence covers decking, fences, pergolas, retaining walls that do not need engineering certification, paving that cars will not drive on, and garden drainage.',
        { ul: ['**If you hold it,** your website has to show the name it is in, that you are QBCC licensed, and the number.', '**If you do not,** and you advertise building work, the page has to say so. The QBCC gives the wording: "Only work valued at $3,300 or less."', '**Outside Queensland,** check with your own state\'s regulator, because the limits and licences are different.'] },
        'I build the right line into the page, so a customer comparing three quotes can see where you stand.',
      ] },
      { h2: 'Show one job properly', body: [
        'Thirty loose photos do less than one job told well. For each job you are proud of, the site can show:',
        { ol: ['The yard before you started, even a bad photo.', 'What the owner wanted fixed.', 'What you built, with the materials and the size.', 'How long it took.', 'The finished job, taken from the same spot as the first photo.'] },
        'Three of those is a good start. Ask the owner first, and leave out house numbers and anything that shows the address.',
      ] },
      { h2: 'What a price guide can look like', body: [
        'You cannot price a backyard without seeing it, but you can tell people what sort of money they are talking about.',
        { example: { title: 'Example only. The prices are made up, yours go here.', rows: [
          ['Turf, laid', 'Old grass out, soil levelled, new turf down.', 'from $35 a m²'],
          ['Garden tidy', 'Half a day, two people, green waste gone.', 'from $420'],
          ['Regular maintenance', 'Fortnightly mow, edge and weed.', 'from $85 a visit'],
          ['Retaining wall', 'Depends on height, length and access.', 'site visit'],
        ], note: 'Show prices with GST already in them. A starting price also saves you quoting jobs that were never going to happen.' } },
      ] },
      { h2: 'A quote request that tells you enough', body: [
        'Your site can ask for the things you would ask on the phone anyway:',
        { ul: ['The suburb', 'Rough size of the area, even in steps', 'Three photos: one wide, one of the access, one of the problem spot', 'Whether a machine can get in, and how wide the gate is', 'A budget range, if they have one', 'When they want it done'] },
        'You can knock back the wrong jobs from the couch and spend your site visits on the right ones.',
      ] },
      { h2: 'Searches worth writing for', body: [
        { ul: ['landscaper, plus a suburb', 'retaining wall builder near me', 'turf laying, plus a suburb', 'garden clean up', 'lawn mowing, plus a suburb', 'backyard makeover ideas for small yards', 'paving contractor near me'] },
        'Building work and garden care bring different customers, so I keep them in separate sections.',
      ] },
    ],
    sources: [
      ['QBCC, structural landscaping licence', 'https://www.qbcc.qld.gov.au/node/1056'],
      ['QBCC, advertising', 'https://www.qbcc.qld.gov.au/running-business/advertising'],
      ['business.gov.au, displaying prices', 'https://business.gov.au/legal/fair-trading/display-prices'],
    ],
    faq: [
      ['I do not have many photos. Is that a problem?', 'Start with what you have on your phone, even five or six good jobs. New photos can be added any time as part of the small changes the monthly plan covers.'],
      ['Can it show my landscape design work separately?', 'Yes. Design and construction can have their own section, with maintenance on another.'],
      ['Can I turn garden maintenance work on and off?', 'Yes. If your round is full, text me and that section says you are not taking new regulars, or comes off until you are. That is a small change, so it is part of the monthly plan.'],
    ],
  },
  {
    slug: 'websites-for-dog-groomers',
    short: 'Dog groomers',
    title: 'Dog Grooming Websites, Free Homepage First | On The Edge',
    desc: 'A dog grooming website where owners pick their dog\'s size and see the price, then book. Salon or mobile van. See your homepage free first. $299, then $79 a month.',
    h1: 'Websites for dog groomers',
    lead: [
      'Dog owners want to know what a groom will cost for their dog, what is included, and when you can fit them in. Most grooming pages make them message to find out.',
      'I build websites for dog groomers, salon or mobile, that show prices by size and make booking easy. I build your homepage first, free, so you can see it before you pay.',
    ],
    checksTitle: 'What dog owners check before they book a groomer',
    checks: [
      'The price for their dog\'s size or breed',
      'What a full groom includes: wash, clip, nails, ears',
      'Whether you are a salon or a mobile van that comes to them',
      'How you handle nervous or older dogs',
      'When your next free appointment is',
      'Your Google rating and photos of dogs you have groomed',
    ],
    featuresTitle: 'What goes on a dog grooming website',
    features: [
      ['Pick a size, see the price', 'Owners tap small, medium, large or giant and see your price for that size straight away.'],
      ['What is included', 'A plain list of what a full groom, a wash and tidy, or a puppy groom covers.'],
      ['Booking', 'A short request with the dog\'s name, breed and a preferred day, or your booking app if you use one.'],
      ['Before and after photos', 'Happy dogs from your own camera roll, which owners love to scroll.'],
      ['Mobile van details', 'If you come to them, the suburbs you cover and what you need on the day, such as power and water.'],
    ],
    sample: { href: '/preview/sample-dog-groomer.html', label: 'dog groomer' },
    updated: '2026-12-17',
    shot: { src: '/img/samples/dog-groomer.webp', alt: 'First screen of a sample dog grooming website on a phone' },
    more: [
      { h2: 'What a price list can look like', body: [
        'Size is the easiest way for owners to find their dog. Add a couple of breeds to each size, because plenty of people are not sure what counts as medium.',
        { example: { title: 'Example only. The prices are made up, yours go here.', rows: [
          ['Small, up to 10 kg', 'Maltese, shih tzu, mini poodle. Full groom.', 'from $80'],
          ['Medium, 10 to 25 kg', 'Cocker, staffy, cavoodle. Full groom.', 'from $100'],
          ['Large, 25 to 40 kg', 'Labrador, groodle. Full groom.', 'from $130'],
          ['Nails only', 'Any size, no booking on Saturdays.', '$20'],
        ], note: 'Then one line on what costs more: matted coats, double coats, dogs that need two people.' } },
      ] },
      { h2: 'Have the matting talk before they arrive', body: [
        'The hardest chat in a salon is telling someone their fluffy dog has to be shaved. A short section on the website does some of it for you:',
        { ul: ['What matting is, and why it hurts to brush out', 'When you clip short instead of brushing', 'What a matted coat adds to the price, so there is no surprise', 'How often their type of coat should come in'] },
        'Owners who have read it arrive knowing what might happen.',
      ] },
      { h2: 'Booking questions that save a phone call', body: [
        'A booking request can ask for what you need to set the right time aside:',
        { ul: ['Name, breed, age and rough weight', 'When the dog was last groomed', 'Any matting, with a photo', 'Anything sore, any health issues, and any medication', 'Whether the dog has ever snapped at a groomer', 'Vaccination status, if you ask for it'] },
        'You see it all in one message and can reply with a time and a price.',
      ] },
      { h2: 'Salon or van: different pages', body: ['**If you have a salon,** people want the address, parking, drop-off times and how long the dog stays.', '**If you come to them,** they want the suburbs, which days you are in their area, and what you need on site, such as a tap, a power point or a place to park the van. "Tuesdays in Robina and Varsity Lakes" fills a run better than "servicing the Gold Coast".'] },
      { h2: 'Searches worth writing for', body: [
        { ul: ['dog groomer, plus a suburb', 'mobile dog grooming near me', 'dog nail clipping near me', 'puppy first groom', 'cavoodle groomer, plus a suburb', 'dog wash near me'] },
        'Breeds are worth a mention in your own words. Owners search for someone who knows their kind of dog.',
      ] },
      { h2: 'What I need from you', body: [
        { ol: ['Your business name, and your suburb or the areas your van covers.', 'Your prices by size, or a photo of your price list.', 'How people book now.', 'Photos of dogs you have groomed, with their owners\' okay.'] },
        'That is enough for the free homepage.',
      ] },
    ],
    sources: [
      ['business.gov.au, displaying prices', 'https://business.gov.au/legal/fair-trading/display-prices'],
      ['Australian Small Business Ombudsman, card surcharging fact sheet', 'https://www.asbfeo.gov.au/sites/default/files/2026-09/Card%20surcharging%20key%20messages%20and%20fact%20sheet%20only.pdf'],
    ],
    faq: [
      ['Can owners book online?', 'Yes. They send a request with their dog\'s details and a preferred time, or go straight to your booking app if you have one. You confirm it.'],
      ['Can it show different prices for different breeds?', 'Yes. Prices can go by size, by breed, or by coat type, whichever way you charge.'],
      ['Can I charge extra for card payments?', 'Not any more. Since 1 October 2026, Australian businesses cannot add a surcharge for paying by card. If your price list still mentions one, I will leave it off your site.'],
    ],
  },
]

// Example sites pictured on the hub (keys in src/examples.js).
export const HUB_SHOTS = ['roofer', 'plumber', 'electrician', 'concreter', 'painter', 'landscaper', 'mechanic', 'removalist', 'cleaner']

export const HUB = {
  updated: '2026-12-17',
  more: [
    { h2: 'Three things the rules say about your website', body: [
      'A website is advertising, and tradies have a few extra rules. These three are easy to miss.',
      { ol: ['**Show your licence.** In Queensland, anyone with a QBCC licence has to show the name it is in and the number on their website and Facebook page. Electrical contractors have the same duty. In New South Wales the licence holder\'s name (or registered business name) and number must be in all building trade advertising.', '**No card surcharge.** Since 1 October 2026, you cannot add a fee for paying by card. Take any "1.5% card fee" line off your site, quotes and invoices.', '**Show the whole price.** If you show a price, GST has to be in it. If a compulsory fee goes on top, the total has to be as easy to see as the first price.'] },
      'Other states have their own licence rules, so check with your regulator. I build all three into your site from the start.',
    ] },
    { h2: 'One job, start to finish', body: [
      'This is what the site is for. Someone in your area has a problem:',
      { ol: ['They search on their phone, for the trade and the suburb.', 'They see your Google profile and your site, and open one or two others as well.', 'On yours, the first screen says what you do, where, and that you are licensed.', 'They tap the job they need. It opens a text to you with the job already written.', 'They add a photo and press send. You reply when you are off the ladder.'] },
      'If any of those steps needs pinching, scrolling or a form with twelve boxes, they go back and try the next one.',
    ] },
    { h2: 'What it costs, next to the alternatives', body: ['I compared published Australian prices over three years, with mine in the same table, in [how much a website costs in Australia](/guides/website-cost-australia). If you are deciding between a monthly plan and paying once, read [subscription or one-off payment](/guides/website-subscription-or-one-off-payment).'] },
    { h2: 'Not ready for a website yet?', body: [
      'Start with the free things. They help whether you ever hire me or not.',
      { ul: ['[Set up your Google Business Profile](/guides/google-business-profile-setup), which puts you on Google Maps.', '[Get more Google reviews the right way](/guides/get-more-google-reviews), and print a [free QR review card](/review-card).', '[Register your .com.au domain](/guides/choose-a-domain-name) before somebody else does.'] },
    ] },
  ],
  sources: [
    ['QBCC, advertising', 'https://www.qbcc.qld.gov.au/running-business/advertising'],
    ['Electrical Safety Office Queensland, licences and advertising', 'https://www.worksafe.qld.gov.au/news-and-events/newsletters/esafe-newsletters/esafe-editions/esafe-electrical/2024-newsletters/april-2024/understanding-qbcc-and-electrical-workers-licences-and-advertising'],
    ['NSW Government, building trade advertisements', 'https://www.nsw.gov.au/business-and-economy/running-a-business/advertising-laws-and-your-business/building-trade-advertisements'],
    ['Australian Small Business Ombudsman, card surcharging fact sheet', 'https://www.asbfeo.gov.au/sites/default/files/2026-09/Card%20surcharging%20key%20messages%20and%20fact%20sheet%20only.pdf'],
    ['business.gov.au, displaying prices', 'https://business.gov.au/legal/fair-trading/display-prices'],
  ],
  slug: 'websites-for-tradies',
  title: 'Websites for Tradies in Australia, See Yours First | On The Edge',
  desc: 'Websites for Australian tradies that get the call: tap-to-call, your jobs, suburbs and Google rating up front. See your homepage free first. $299, then $79 a month.',
  h1: 'Websites for tradies in Australia',
  lead: [
    'I am Matthew Logan, a Gold Coast web designer. I build your homepage first, free, so you see it on your phone before you pay.',
    'When someone needs a tradie, they search on their phone and call the one that seems local, trustworthy and easy to reach. I build websites for tradies and local service businesses right across Australia.',
  ],
  musts: [
    ['Your phone number, one tap away', 'In the header, in the first screen and in a bar along the bottom of the phone screen.'],
    ['What you do, in the words customers search', 'Not "solutions". Blocked drains, switchboards, logbook services, end-of-lease cleans.'],
    ['The suburbs you cover', 'So a customer knows in a second that you come to them.'],
    ['Your Google rating and real photos', 'Your stars on the first screen and photos from your own phone, not stock pictures.'],
    ['A quote request that takes under a minute', 'Five fields or fewer, with the phone number required, landing in your messages.'],
    ['Fast on a phone', 'Built light so it opens quickly on 4G in a ute, not just on office wifi.'],
  ],
  faq: [
    ['Do I need a website if I have a Facebook page?', 'Facebook is good for keeping in touch with past customers, but Facebook pages rarely show up when someone searches for your trade and suburb. A website, together with your Google Business Profile, is what shows up for those searches.'],
    ['I get work from hipages or Airtasker. Why pay for a website too?', 'Those platforms charge you for leads or take a fee, and the customer stays theirs. Your own site brings customers who searched for you directly, and they come back to you, not the platform.'],
    ['What about my Google Business Profile?', 'It matters as much as the website. Setting it up properly (categories, services, suburbs, photos and hours) is part of Get Found. On its own, Google Profile Fix is $350 once.'],
  ],
}

export const GOLD_COAST = {
  updated: '2027-01-01',
  more: [
    { h2: 'How meeting in person works', body: [
      'Some people would rather sort this out across a table. That suits me too.',
      { ol: ['Text me your business name and a time. I come to you, or we meet at a cafe near you.', 'I ask what work you want more of, and we look at what comes up when people search for you.', 'Within two business days you get a link to your homepage. You decide after you have seen it.'] },
      'There is no charge for the meeting, and no contract to sign on the day.',
    ] },
    { h2: 'Name your suburbs, not just "Gold Coast"', body: [
      'The Gold Coast is long, and people look for someone close. A Coomera customer does not want to wait for somebody driving up from Coolangatta.',
      { ul: ['Put your real run on the page: "Robina, Varsity Lakes, Mudgeeraba and Burleigh", not "all areas".', 'If you work over the border, say so. Tweed Heads is in New South Wales, where some licences are different and daylight saving changes the clock for half the year.', 'If you charge travel to the hinterland, show it.', 'Use the same suburbs on your website and your Google Business Profile.'] },
      'There is more on this in [how to list your prices and service areas](/guides/prices-and-service-areas).',
    ] },
    { h2: 'What other Gold Coast prices look like', body: ['Some Gold Coast agencies only give a price once you ask for a quote. Two that publish their hosting list it from $39.95 and $45 a month, on top of the build.', 'My prices are on this page, and [what a website costs in Australia](/guides/website-cost-australia) puts them beside other published ones over three years. For a big online store or custom software, an agency with a team is a better fit, and I will tell you so.'] },
    { h2: 'What I need from you', body: [
      { ol: ['Your business name and what you do.', 'The suburbs you want work in.', 'A phone number that gets answered.', 'A few photos. Phone photos are fine.'] },
      'That is enough to build the first version. You can fix or add anything after you have seen it.',
    ] },
  ],
  slug: 'web-design-gold-coast',
  title: 'Web Design Gold Coast, See Your Homepage First | On The Edge',
  desc: 'Gold Coast web designer Matthew Logan builds websites for local tradies and small businesses. See your homepage free first. $299 when live, then $79 a month.',
  h1: 'Web design on the Gold Coast',
  lead: [
    'I am Matthew Logan. I build websites for tradies and local businesses on the Gold Coast.',
    'You deal with one person, by text, phone or email. I build your homepage first, free, within two business days, using your real business details. If you like it, it goes live. If you do not, you owe nothing.',
  ],
  points: [
    ['Built for the way Gold Coast customers search', 'Most local searches happen on a phone. Every site I build puts your number, your services and your suburbs on the first screen, with Call and Text buttons that stay in reach.'],
    ['Your Google Business Profile, set up properly', 'On the Gold Coast, the businesses in the map results get the calls. Setting up your categories, services, service area, photos and hours is part of Get Found.'],
    ['Clear pricing, no lock-in', '$299 when your site goes live, then $79 a month for hosting, security and small changes within two business days. Cancel any time on 30 days\' notice. You buy your own domain, usually under $30 a year, so it is always yours.'],
    ['A local you can text', 'Questions, changes, new photos: text me on 0468 825 328 and it gets done within two business days.'],
  ],
  areas: ['Southport', 'Surfers Paradise', 'Broadbeach', 'Robina', 'Burleigh Heads', 'Palm Beach', 'Coolangatta', 'Nerang', 'Helensvale', 'Coomera', 'Ormeau', 'Mudgeeraba'],
  faq: [
    ['Can we meet in person?', 'Yes. I can come to you anywhere on the Gold Coast, at your workshop, your shop or a cafe nearby. Text me a time that suits. If you would rather do it all by text and phone, that works too.'],
    ['Do you only work with Gold Coast businesses?', 'No. I am based on the Gold Coast and work with businesses anywhere in Australia.'],
  ],
}

// The SEO service page. Nothing here promises a position on Google.
export const SEO_SERVICE = {
  slug: 'seo-for-small-business',
  short: 'SEO for small business',
  title: 'SEO for Small Business, More Clicks Without Ads | On The Edge',
  desc: 'SEO for Australian small businesses: your Google profile, your pages and your suburbs set up so more people find you without paying for ads. Fixed price first.',
  h1: 'SEO for small businesses: more clicks without paying for ads',
  lead: [
    'SEO means setting up your website and Google profile so people find you when they search for what you do. You do not pay Google for those clicks.',
    'I fix the parts that matter for a local business, in plain words, for a fixed price agreed before I start.',
  ],
  sms: "Hi Matt, can you look at how my business shows up on Google? My website or business name is ",
  workTitle: 'What I work on',
  work: [
    ['Your Google Business Profile', 'This is what shows on Google Maps. I set up your categories, services, suburbs, hours and photos, so Google knows what you do and where.'],
    ['A page for each main service', 'One page that lists everything is hard to find. A clear page for each main job gives Google something to match when a person searches for it.'],
    ['The suburbs you really work in', 'Your real service area goes in plain sentences. I do not make fifty copies of one page with the suburb name swapped, because Google treats those as spam.'],
    ['Titles people want to click', 'The blue heading and the two lines under it decide who gets the click. I rewrite yours to say what you do, where, and why to pick you.'],
    ['Speed and phones', 'Slow pages and tiny buttons lose people after they click. I shrink heavy pictures and put Call and Text where a thumb can reach.'],
    ['Reviews, asked for properly', 'I give you a link and a QR code that go straight to your Google review form. No fake reviews and no paying for them.'],
    ['Answers to what customers ask', 'Short, useful pages on prices, timing and common problems bring in people who are still deciding.'],
    ['Checking it in Google', 'I set up Google Search Console in your name, so you can see which searches show your business and which ones get clicks.'],
  ],
  compareTitle: 'SEO or ads?',
  compare: {
    head: ['', 'SEO', 'Ads'],
    rows: [
      ['Cost per click', 'Nothing to Google', 'You pay each time, or for each view'],
      ['How fast', 'Slow. Think months', 'Can start the same week'],
      ['When you stop paying', 'Your pages stay up and can keep bringing people', 'The clicks stop'],
      ['Best for', 'Steady work over time', 'Filling the next few weeks'],
    ],
  },
  compareNote: 'Plenty of businesses do the basics of SEO first, then use ads for quiet weeks. I do both, so ask me which suits you.',
  truthTitle: 'What nobody can promise',
  truth: [
    'No one can promise you first place on Google. Google says so itself, and says to find someone else if an SEO guarantees it.',
    'It takes time, and it depends on your trade, your suburb and who else is there. I will tell you what I changed and show you the numbers from Google, good or bad.',
  ],
  priceTitle: 'What it costs',
  prices: [
    ['Already in the $79 a month website plan', 'Your Google Business Profile set up, and pages written for your trade and your suburbs. Plus $299 once, when your site goes live.'],
    ['Google Profile Fix, $350 once', 'Only the Google Maps side, set up properly, with a review QR code.'],
    ['Website Rescue, $149 per fix', 'You have a site and one thing is wrong with it. The price is agreed before I start.'],
    ['A bigger SEO job', 'New service pages, rewritten titles, speed and Search Console on the site you already have. I look first, then give you one fixed price before any work starts.'],
  ],
  faq: [
    ['How long does SEO take?', 'Usually months, not days. Google has to find the changes, and then compare you with everyone else nearby. A Google Business Profile often moves sooner than a website.'],
    ['Can you get me to number one on Google?', 'Nobody can promise that, and Google warns people about anyone who does. What I can do is fix what is holding you back and show you the numbers.'],
    ['Do you work on a website somebody else built?', 'Yes, as long as you can give me access. I look at it first and tell you if it is worth fixing or cheaper to replace.'],
    ['Do I need SEO if I only have a Facebook page?', 'Start with a Google Business Profile, because it is free to have and it shows on Maps. A website comes next, so your services and suburbs have pages of their own.'],
    ['Can I do it myself?', 'A lot of it, yes. My free guides cover the Google profile, reviews and prices step by step. I am here for when you would rather be on the tools.'],
  ],
  related: ['guides/google-business-profile-setup', 'guides/local-google-searches-into-calls', 'guides/get-more-google-reviews', 'guides/lower-your-bounce-rate'],
}

// Head details for the existing React routes (each gets its own HTML shell so the raw HTML carries the right title and canonical).
// The homepage for everyone outside Australia (US dollars). Its prices come from src/region.js, like the page itself.
const usStart = `${usd(US_PRICES.setup)} when it goes live, then ${usd(US_PRICES.monthly)} a month`
const US_ROUTE = {
  path: 'us',
  title: 'Websites for Small Businesses Anywhere in the World | On The Edge',
  desc: `Websites for small businesses anywhere in the world. See your homepage before you pay. ${usStart}, in US dollars. Built by one person in Australia, all online.`,
  image: 'og-image-us.png',
  lang: 'en-US',
  hreflang: true,
  noscript: `
      <h1>On The Edge: see your website before you pay</h1>
      <p>Websites, Google Business Profiles and ads for small businesses anywhere in the world, built by Matthew Logan. One person on the Gold Coast, Australia, working online and by email.</p>
      <p>I build your homepage first, within two business days, using your real business details. You only pay if you keep it: ${usStart} (${usd(US_PRICES.setup + US_PRICES.monthly)} for the first month, ${usd(US_PRICES.setup + 12 * US_PRICES.monthly)} for a full year).</p>
      <h2>Prices in US dollars</h2>
      <ul>
        <li>Get Found: ${usd(US_PRICES.setup)} once when your site goes live, then ${usd(US_PRICES.monthly)} a month. Up to five pages, tap-to-call, a quote form, your Google Business Profile set up, hosting and small changes within two business days. Cancel any time on 30 days' notice. You buy your own domain, usually under $25 a year.</li>
        <li>Own it: ${usd(US_PRICES.own)} once, first year of hosting included, then ${usd(US_PRICES.ownMonthly)} a month.</li>
        <li>Stand Out: an animated website, up to eight pages. $699 once when it goes live, then $129 a month, or $1,999 once with the first year included, then $39 a month.</li>
        <li>Custom: from $4,500 once, first year included. A fixed price in writing first.</li>
        <li>Google Profile Fix: ${usd(US_PRICES.profileFix)} once.</li>
        <li>Quick jobs from ${usd(US_PRICES.quickFrom)}. Website rescue ${usd(US_PRICES.rescue)} per fix.</li>
        <li>Ad Pack: ${usd(US_PRICES.adPack)} once for three short videos and three images. The first video is free. Ads Kickstart ${usd(US_PRICES.adsKickstart)} once. Ads Care ${usd(US_PRICES.adsCare)} a month.</li>
      </ul>
      <h2>Contact</h2>
      <p>Email ontheedgeai@ontheedgeau.com with your business name, trade and city. I reply by the next US business day.</p>
      <p><a href="/privacy">Privacy</a> · <a href="/terms">Terms</a> · <a href="/?region=au">Australian page</a></p>
    `,
}

const [{ ways: [{ big: FOUND_OWN }] }, { ways: [{ big: STAND_OWN }] }] = pricing('au').tiers
export const ROUTES = [
  US_ROUTE,
  { path: 'free-sample', title: 'See your site first. Free sample homepage for your trade | On The Edge', desc: 'Tell me your trade and suburb and I build a homepage for your business, free, within two business days. See it on your phone before you pay anything.' },
  { path: 'free-ad', title: 'See your ad first. A free ad video for your business | On The Edge', desc: 'A free short ad video for your business, made before you pay anything. Then an Ad Pack of three videos and three images for $249 once if you want more.' },
  { path: 'receptionist', title: 'Website and phone receptionist for small business, from $199 | On The Edge', desc: 'A receptionist for your website or phone that answers from your own prices and hours, takes the job details and passes them to you. From $199 once. Try it on the page.' },
  { path: 'examples', title: 'Website examples by trade and price | On The Edge', desc: `See what a ${FOUND_OWN} and a ${STAND_OWN} website look like. Example sites for builders, plumbers, electricians, cafes, salons and more. Open any of them.`, image: 'examples/previews/electrician-desk.jpg' },
  { path: 'review-card', title: 'Free Google review QR card maker for your business | On The Edge', desc: 'Make a printable QR card that takes customers straight to your Google review form. Free, made in your browser.' },
  { path: 'refer', title: 'Refer a tradie, get $250 | On The Edge', desc: 'Know a business that needs a website? I pay $250 for each business you refer that signs up, paid after their second monthly payment.' },
  { path: 'privacy', title: 'Privacy policy | On The Edge', desc: 'How On The Edge collects, uses and protects your information.' },
  { path: 'terms', title: 'Terms | On The Edge', desc: 'The terms for websites, Google profiles and ads from On The Edge, Matthew Logan, Gold Coast, Queensland.' },
]
