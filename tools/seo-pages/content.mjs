// Content for the static SEO pages (trade pages, hub, Gold Coast page).
// Rules: true statements only, no invented reviews, numbers or clients; no em dashes; Matt's first-person voice.

import { US_PRICES, usd } from '../../src/region.js'

export const PRICE_LINE = '$299 when it goes live, then $79 a month. No lock-in.'

export const SHARED_FAQ = [
  ['What does it cost?', 'Get Found is $299 once when your site goes live, then $79 a month with no lock-in. That covers up to five pages on a domain in your name, tap-to-call, a quote form, your Google Business Profile set up, hosting, and small changes within two business days. If you would rather own it outright, Own It is $999 once with the first year of hosting included, then $29 a month. No GST is added.'],
  ['Do I pay anything before I see it?', 'No. I build your homepage first, free, within two business days, using your real business details. You look at it on your phone. If you like it, it goes live. If you do not, you owe nothing.'],
  ['Who owns the domain?', 'You do. The domain is registered in your name. Cancel the monthly plan whenever you like and the domain stays yours.'],
  ['What if it does not bring in any work?', 'If your site has not brought a real enquiry within 90 days of going live, the monthly fee stops until one comes.'],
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
    sample: { href: '/preview/sample-mobile-mechanic.html', label: 'mobile mechanic' },
    updated: '2026-12-17',
    shot: { src: '/img/samples/mobile-mechanic.webp', alt: 'First screen of a sample mobile mechanic website on a phone' },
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
    short: 'Electricians',
    title: 'Websites for Electricians | On The Edge',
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
    faq: [
      ['Can customers send me photos of the job?', 'Yes. The Text button opens a message to you, so they can attach photos of the switchboard or fitting straight away.'],
      ['I mainly do commercial work. Is this for me?', 'It suits sole traders and small crews who get work from local searches. If most of your work comes from builders and tenders, a site still helps them check you out, and the same price applies.'],
    ],
  },
  {
    slug: 'websites-for-plumbers',
    short: 'Plumbers',
    title: 'Websites for Plumbers | On The Edge',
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
    faq: [
      ['Should I show prices?', 'Many plumbers show a call-out fee or a "from" price for common jobs like a hot water replacement, and quote the rest. It is your call. The site can show either, or just "free quotes".'],
      ['Can I keep my existing phone number and email?', 'Yes. The site uses your current number and email. Nothing changes for your customers except that they can find you.'],
    ],
  },
  {
    slug: 'websites-for-cleaners',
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
    short: 'Hairdressers and barbers',
    title: 'Websites for Hair Salons and Barbers | On The Edge',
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
    faq: [
      ['I already use Fresha (or Timely, or Square). Why do I need a website?', 'Keep it. Your booking link sits behind the Book button. The website is what Google shows when someone searches "hairdresser near me" or "barber near me", and it shows your work, prices and hours before they book.'],
      ['Can it show my Instagram?', 'Yes. Your best photos go on the site itself, which loads faster than an embedded feed, with a link to your Instagram.'],
    ],
  },
  {
    slug: 'websites-for-landscapers',
    short: 'Landscapers',
    title: 'Websites for Landscapers and Gardeners | On The Edge',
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
    faq: [
      ['I do not have many photos. Is that a problem?', 'Start with what you have on your phone, even five or six good jobs. New photos can be added any time as part of the small changes the monthly plan covers.'],
      ['Can it show my landscape design work separately?', 'Yes. Design and construction can have their own section, with maintenance on another.'],
    ],
  },
  {
    slug: 'websites-for-dog-groomers',
    short: 'Dog groomers',
    title: 'Websites for Dog Groomers | On The Edge',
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
    faq: [
      ['Can owners book online?', 'Yes. They send a request with their dog\'s details and a preferred time, or go straight to your booking app if you have one. You confirm it.'],
      ['Can it show different prices for different breeds?', 'Yes. Prices can go by size, by breed, or by coat type, whichever way you charge.'],
    ],
  },
]

// Trades that have a public sample but no page of their own yet (linked from the hub).
export const MORE_SAMPLES = [
  ['/preview/sample-concreter.html', 'Concreter'],
  ['/preview/sample-pest-control.html', 'Pest control'],
  ['/preview/sample-removalist.html', 'Removalist'],
  ['/preview/sample-roofer.html', 'Roofer'],
]

export const HUB = {
  slug: 'websites-for-tradies',
  title: 'Websites for Tradies in Australia | On The Edge',
  desc: 'Websites for Australian tradies that get the call: tap-to-call, your jobs, suburbs and Google rating up front. See your homepage free first. $299, then $79 a month.',
  h1: 'Websites for tradies in Australia',
  lead: [
    'When someone needs a tradie, they search on their phone, look at a couple of businesses and call the one that seems local, trustworthy and easy to reach. A Facebook page or a directory listing does not do that job well.',
    'I am Matthew Logan, a web designer on the Gold Coast. I build websites for tradies and local service businesses right across Australia, and I build your homepage first, free, so you can see it on your phone before you pay anything.',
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
  slug: 'web-design-gold-coast',
  title: 'Affordable Web Design on the Gold Coast | On The Edge',
  desc: 'Gold Coast web designer Matthew Logan builds websites for local tradies and small businesses. See your homepage free first. $299 when live, then $79 a month.',
  h1: 'Web design on the Gold Coast',
  lead: [
    'I am Matthew Logan, a web designer based on the Gold Coast. I build websites for tradies and small local businesses, from Coolangatta to Coomera and out to the hinterland, and for businesses anywhere in Australia.',
    'You deal with one person, by text, phone or email. I build your homepage first, free, within two business days, using your real business details. If you like it, it goes live. If you do not, you owe nothing.',
  ],
  points: [
    ['Built for the way Gold Coast customers search', 'Most local searches happen on a phone. Every site I build puts your number, your services and your suburbs on the first screen, with Call and Text buttons that stay in reach.'],
    ['Your Google Business Profile, set up properly', 'On the Gold Coast, the businesses in the map results get the calls. Setting up your categories, services, service area, photos and hours is part of Get Found.'],
    ['Clear pricing, no lock-in', '$299 when your site goes live, then $79 a month for hosting, security and small changes within two business days. Cancel any time. The domain is registered in your name.'],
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
// The American homepage. Its prices come from src/region.js, like the page itself.
const usStart = `${usd(US_PRICES.setup)} when it goes live, then ${usd(US_PRICES.monthly)} a month`
const US_ROUTE = {
  path: 'us',
  title: 'Websites for US contractors and local businesses | On The Edge',
  desc: `Websites for contractors and local service businesses. See your homepage before you pay. ${usStart}, in US dollars. Built by one person in Australia.`,
  image: 'og-image-us.png',
  lang: 'en-US',
  hreflang: true,
  noscript: `
      <h1>On The Edge: see your website before you pay</h1>
      <p>Websites, Google Business Profiles and ads for contractors and local service businesses in the United States, built by Matthew Logan. One person on the Gold Coast, Australia, working online and by email.</p>
      <p>I build your homepage first, within two business days, using your real business details. You only pay if you keep it: ${usStart} (${usd(US_PRICES.setup + US_PRICES.monthly)} for the first month, ${usd(US_PRICES.setup + 12 * US_PRICES.monthly)} for a full year).</p>
      <h2>Prices in US dollars</h2>
      <ul>
        <li>Get Found: ${usd(US_PRICES.setup)} once when your site goes live, then ${usd(US_PRICES.monthly)} a month. Up to five pages on a domain in your name, tap-to-call, a quote form, your Google Business Profile set up, hosting and small changes within two business days. Cancel any time on 30 days' notice.</li>
        <li>Own it: ${usd(US_PRICES.own)} once, first year of hosting included, then ${usd(US_PRICES.ownMonthly)} a month.</li>
        <li>Google Profile Fix: ${usd(US_PRICES.profileFix)} once.</li>
        <li>Quick jobs from ${usd(US_PRICES.quickFrom)}. Website rescue ${usd(US_PRICES.rescue)} per fix.</li>
        <li>Ad Pack: ${usd(US_PRICES.adPack)} once for three short videos and three images. The first video is free. Ads Kickstart ${usd(US_PRICES.adsKickstart)} once. Ads Care ${usd(US_PRICES.adsCare)} a month.</li>
      </ul>
      <h2>Contact</h2>
      <p>Email ontheedgeai@ontheedgeau.com with your business name, trade and city. I reply by the next US business day.</p>
      <p><a href="/privacy">Privacy</a> · <a href="/terms">Terms</a> · <a href="/?region=au">Australian page</a></p>
    `,
}

export const ROUTES = [
  US_ROUTE,
  { path: 'free-sample', title: 'See your site first. Free sample homepage for your trade | On The Edge', desc: 'Tell me your trade and suburb and I build a homepage for your business, free, within two business days. See it on your phone before you pay anything.' },
  { path: 'free-ad', title: 'See your ad first. A free ad video for your business | On The Edge', desc: 'A free short ad video for your business, made before you pay anything. Then an Ad Pack of three videos and three images for $249 once if you want more.' },
  { path: 'review-card', title: 'Free Google review QR card maker for your business | On The Edge', desc: 'Make a printable QR card that takes customers straight to your Google review form. Free, made in your browser.' },
  { path: 'refer', title: 'Refer a tradie, get $250 | On The Edge', desc: 'Know a business that needs a website? I pay $250 for each business you refer that signs up, paid after their second monthly payment.' },
  { path: 'privacy', title: 'Privacy policy | On The Edge', desc: 'How On The Edge collects, uses and protects your information.' },
  { path: 'terms', title: 'Terms | On The Edge', desc: 'The terms for websites, Google profiles and ads from On The Edge, Matthew Logan, Gold Coast, Queensland.' },
]
