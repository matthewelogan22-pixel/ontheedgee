// Guide articles for ontheedge.app/guides. Written in Matt's voice: plain words, no invented numbers.
// Body blocks: a string is a paragraph (**bold** and [text](/href) allowed); {h3}, {ul}, {ol}, {box:{title,items}},
// {example:{title,rows:[[name,detail,price]],note}}, {table:{head,rows}}.

export const GUIDES_INDEX = {
  slug: 'guides',
  title: 'Free Website and Google Guides for Small Business | On The Edge',
  desc: 'Free how-to guides and videos for small businesses: set up your Google profile and Facebook page, build a website, get reviews, and what it should cost.',
  h1: 'Guides for tradies and small businesses',
  lead: [
    'Free guides and short videos on getting found and getting more calls: your Google profile, your Facebook page and your website. No jargon, and no email address needed.',
    'I am Matthew Logan, a web designer on the Gold Coast. I build websites for tradies and local service businesses across Australia. These guides cover the parts you can do yourself.',
  ],
}

const PUBLISHED = '2026-12-15'

export const GUIDES = [
  {
    slug: 'guides/prices-and-service-areas',
    short: 'Prices and service areas',
    title: 'How to List Prices and Service Areas on Your Website | On The Edge',
    desc: 'How tradies and local businesses can show prices, call-out fees and the suburbs they cover, so phone visitors call instead of going back to Google.',
    h1: 'How to list your prices and service areas on a mobile website',
    blurb: 'Fixed prices, starting prices or free quotes, fees people worry about, and suburbs as words not a map.',
    published: PUBLISHED,
    intro: [
      'Someone who finds you on Google is asking two questions before they call: do you come to me, and roughly what will it cost? If your website answers both in the first screen or two on a phone, they call. If they have to dig for it, a lot of them go back to the search results and try the next business.',
      'This guide covers how to set out your prices, even if every job is different, and the areas you cover, so both are easy to read on a phone and easy for Google to understand.',
    ],
    sections: [
      {
        h2: 'Pick the kind of price you can honestly show',
        body: [
          'There are three honest ways to show a price. Use whichever fits each service. You can mix them on the same page.',
          { ul: [
            '**A fixed price** for jobs that are the same every time: a one-hour driving lesson, a full groom for a small dog, a logbook service on a standard car, a bond clean for a two-bedroom unit.',
            '**A starting price** for jobs that vary. Say what the starting price buys and what pushes it up, so nobody feels tricked when the final number is higher.',
            '**Free quote** for jobs you truly cannot price without seeing them. Then say what the quote depends on, whether it costs anything, and how fast you get back to people. "Free quotes, usually the same day" does far more than a bare "Call for a quote".',
          ] },
          { example: {
            title: 'Example layout (made-up business and prices)',
            rows: [
              ['1-hour lesson', 'Pick-up and drop-off within my area', '$75'],
              ['Pack of 10 lessons', 'Use them within six months', '$700'],
              ['Test-day package', 'Warm-up lesson and use of my car for the test', '$180'],
            ],
            note: 'Auto only. Cancel with 24 hours\' notice or the lesson is charged.',
          } },
        ],
      },
      {
        h2: 'Put the fees people worry about in plain view',
        body: [
          'What makes people hesitate is the extras: call-out fees, travel fees, after-hours rates, minimum charges, deposits and cancellation fees. Say them before anyone has to ask. A customer who knew about the call-out fee before you arrived is much less likely to argue about it afterwards.',
          'If you show a price, show the total the customer will pay, including GST if you are registered for it and any fee they cannot avoid. Under the Australian Consumer Law, a price made up of parts has to be shown as a single total figure as well, at least as prominently. The ACCC\'s guidance on displaying prices explains it if you are unsure.',
        ],
      },
      {
        h2: 'Lay prices out for a phone, not a printout',
        body: [
          { ul: [
            'Write prices as text on the page, not as a photo or a PDF of your price list. Text is readable at any screen size, and Google can read it.',
            'Use one line per service: the name, what it includes and the price. Wide tables that need sideways scrolling are hard work on a phone.',
            'Put your three or four most-asked prices on the homepage, and the full list on a prices page.',
            'Keep the price close to the button to call or book, so the next step is right there.',
            'Update it when your prices change. An old price you then refuse to honour costs more trust than showing no price at all.',
          ] },
        ],
      },
      {
        h2: 'Show your service area as words, not just a map',
        body: [
          'A map with a shaded circle looks tidy but answers the question badly on a small screen, and Google cannot read a picture. List the suburbs or areas you cover in plain text.',
          { ul: [
            'Group them the way locals think: "Northern Gold Coast: Coomera, Oxenford, Helensvale, Hope Island" is easier to scan than one long run of sixty suburbs.',
            'Say where the edge is and what happens past it, for example that you still travel further out for a set fee.',
            'Add one line for people who are not sure: "Not sure if I cover you? Text me your suburb."',
            'If customers come to you, show your address and opening hours next to the list, and say whether you also go to them.',
          ] },
          'Avoid making a separate page for every suburb with the same words and only the suburb name swapped. Google\'s spam policies call these doorway pages and can push them down. One clear service-area section, plus a real page for any area where you genuinely have something different to say, is enough.',
        ],
      },
      {
        h2: 'Make your Google listing say the same thing',
        body: [
          'Your Google Business Profile has its own service-area setting (up to 20 areas) and its own list of services and prices. Keep them matching your website, your Facebook page and anywhere else your details appear. When they disagree, customers notice before Google does.',
          'Not sure what else your site needs to turn searches into calls? Read [what your website needs to turn local Google searches into calls](/guides/local-google-searches-into-calls).',
        ],
      },
    ],
    checklist: [
      'Every main service has a fixed price, a starting price or a clear free-quote line',
      'Call-out, travel and after-hours fees are written down',
      'Prices are text on the page, not a picture or a PDF',
      'Any price shown is the total the customer pays',
      'Suburbs are listed as text, grouped by area',
      'There is one line for people just outside your area',
      'Your Google profile, Facebook page and website all say the same thing',
    ],
    faq: [
      ['Will showing prices scare customers off?', 'Some people will see the price and not call. Usually they are people who would have said no after a quote anyway, so it saves you the time. The people who do call already know roughly what it costs, which makes the call easier for both of you.'],
      ['What if every job really is different?', 'Show the price of the most common version and say what makes it cost more, or explain how your quotes work and how quickly you send them. Even a starting price helps someone decide whether to call.'],
      ['Should I list every suburb I go to?', 'List the main ones grouped by area and add a line for anywhere else. A list of 80 suburbs is hard to read on a phone and does not help Google much either.'],
    ],
    related: ['guides/local-google-searches-into-calls', 'guides/website-features-for-tradies'],
  },

  {
    slug: 'guides/local-google-searches-into-calls',
    short: 'Turning Google searches into calls',
    title: 'Turn Local Google Searches Into Calls | On The Edge',
    desc: 'What a small business website needs so people who find you on Google actually call: the first screen, tap-to-call, the right words, reviews, speed and your Google profile.',
    h1: 'What your website needs to turn local Google searches into calls',
    blurb: 'How Google picks local businesses, and what your first screen, words and reviews need to do.',
    published: PUBLISHED,
    intro: [
      'When someone searches "plumber near me" or "dog groomer Coomera", Google usually shows a map with a few businesses, then a list of websites. Most people tap one or two, look for a few seconds, and call whoever seems local, trustworthy and easy to reach.',
      'Your website\'s job is to win those few seconds. Here is what it needs to do that, in the order I would fix things.',
    ],
    sections: [
      {
        h2: 'How Google decides who shows up locally',
        body: [
          'Google says its local results are based mainly on three things: **relevance**, how well your listing matches what was searched; **distance**, how far you are from the searcher or the place in their search; and **prominence**, how well known your business is, which includes your reviews and how much you are mentioned around the web.',
          'You cannot change distance. You can improve the other two, and your website feeds both: it gives Google more words to match you to searches, and it gives people a reason to choose you once they find you.',
        ],
      },
      {
        h2: 'Fix the first screen on a phone',
        body: [
          'Open your own website on your phone. Without scrolling, can a stranger tell:',
          { ol: [
            'what you do,',
            'where you work,',
            'how to contact you, with a number they can tap,',
            'why they should trust you, such as your Google rating or how long you have been doing it?',
          ] },
          'If any of those are missing, fix them before anything else. A big photo of a sunset or a slogan like "Quality you can trust" does none of these jobs.',
        ],
      },
      {
        h2: 'Make calling the easiest thing on the page',
        body: [
          { ul: [
            'Show your number as text in the header, and make it a tap-to-call link.',
            'On phones, keep a Call button on screen while people scroll.',
            'Give people who do not want to talk a second way in: a text, or a short form with five fields or fewer.',
            'Say when you answer. "I\'m on the tools during the day, so text me and I\'ll call back by 6pm" beats a phone that rings out.',
            'Set a voicemail message that says when you will call back, and then call back.',
          ] },
        ],
      },
      {
        h2: 'Use the words your customers search',
        body: [
          'Google matches your pages to searches using the words on them, so write the way your customers talk.',
          { ul: [
            'Put the service and the place in your page title and main heading. "Mobile mechanic in Logan and Brisbane South" tells Google and people far more than "Welcome to Dave\'s".',
            'Give each main service its own section or page with a plain heading, like "Brake repairs" or "Pre-purchase inspections".',
            'List your suburbs as text. There is a guide to that here: [how to list your prices and service areas](/guides/prices-and-service-areas).',
            'Answer the questions people ask you on the phone, in your own words.',
          ] },
        ],
      },
      {
        h2: 'Show people they can trust you',
        body: [
          { ul: [
            'Show your Google rating and a few real reviews, with the reviewer\'s first name and when they wrote it. Never write reviews yourself.',
            'Use your own photos: you, your van, your work. Stock photos of smiling models are easy to spot and say nothing about you.',
            'Show your ABN, and your licence number if your trade needs one.',
            'Keep your business name, phone number and suburb exactly the same on your website, your Google profile and your Facebook page.',
          ] },
        ],
      },
      {
        h2: 'Keep it fast',
        body: [
          'People searching on a phone in a car park or on a job will not wait for a slow page. Keep photos compressed, skip autoplay video, and never cover the page with a pop-up on a phone. You can test any page for free with Google\'s PageSpeed Insights.',
        ],
      },
      {
        h2: 'Connect your website and your Google profile',
        body: [
          { ul: [
            'Put your website address in your Google Business Profile.',
            'Use the same business name, phone number and area on both.',
            'Ask happy customers for a Google review with a direct link or a QR code. There is a [free review card maker](/review-card) on this site for that.',
            'Add photos of recent jobs to your profile now and then. Keeping your profile complete and up to date is part of Google\'s own advice for local ranking.',
          ] },
        ],
      },
      {
        h2: 'Check whether it is working',
        body: [
          { ul: [
            'Your Google Business Profile shows how many people called, clicked through to your website or asked for directions each month.',
            'Google Search Console is free and shows which searches your website appears for and how many people clicked.',
            'Ask every new customer how they found you, and keep a tally for a month. It is the simplest measure there is.',
          ] },
        ],
      },
    ],
    checklist: [
      'A stranger can tell what you do, where, and how to call within one phone screen',
      'Your number is tap-to-call and a Call button stays on screen on phones',
      'Your page title and heading name your service and your area',
      'Your Google rating and real reviews are on the page',
      'Your own photos, not stock models',
      'Same name, phone and area on your website, Google profile and Facebook',
      'Pages load quickly on a phone with no pop-ups',
    ],
    faq: [
      ['Do I need a website if I have a Google Business Profile?', 'Your profile is what gets you into the map results, so you should have one either way. A website gives people somewhere to check you out properly and gives Google more to match you to searches. Plenty of people look at both before they call.'],
      ['How long until my website shows up on Google?', 'Google often finds a new page within days or a few weeks once it knows the page exists. Ranking well for busy searches takes longer, often months, and depends on your competition and your reviews.'],
      ['Should I pay for Google Ads instead?', 'Ads can bring calls straight away, but they stop the day you stop paying, and they work best when the page they send people to already does the jobs in this guide. Get the website right first.'],
    ],
    related: ['guides/google-business-profile-setup', 'guides/lower-your-bounce-rate', 'guides/prices-and-service-areas', 'guides/facebook-page-vs-website'],
  },

  {
    slug: 'guides/website-features-for-tradies',
    short: 'Website features that get calls',
    title: 'Website Features That Get Tradies More Calls | On The Edge',
    desc: 'The website features that bring tradies more calls and quote requests, the nice-to-haves, and the things to leave out. A plain checklist from a web designer.',
    h1: 'Website features that get tradies more calls and quote requests',
    blurb: 'The ten must-haves, the nice-to-haves, and what to leave off your site.',
    published: PUBLISHED,
    intro: [
      'A tradie website has one job: get the right people to call, text or ask for a quote. Every feature on it should help with that or get out of the way.',
      'Here is what earns its place, what is nice to have once the basics are right, and what I would leave out.',
    ],
    sections: [
      {
        h2: 'The must-haves',
        body: [
          { h3: '1. A tap-to-call number at the top of every page' },
          'Written as text, not hidden in a picture, so it works as a link on a phone and people can copy it.',
          { h3: '2. A call and text bar that stays on screen on phones' },
          'Most people looking for a tradie are on a phone. A bar at the bottom with Call and Text means they never have to scroll back up to find your number.',
          { h3: '3. Your services, with prices or a clear quote line' },
          'Fixed prices where you can, starting prices where jobs vary, and "free quote, usually within a day" where you cannot price it. More on this in [how to list your prices and service areas](/guides/prices-and-service-areas).',
          { h3: '4. The areas you cover, as text' },
          'Suburbs grouped by area, plus a line for anyone just outside them.',
          { h3: '5. Your Google rating and real reviews' },
          'Your star rating near the top, and a few real reviews with first names and dates further down.',
          { h3: '6. Real photos of your work, your van and you' },
          'People hire people. A photo of you next to your van does more than any stock photo. Before-and-after pairs of real jobs are even better.',
          { h3: '7. A short quote form' },
          'Name, phone, suburb, what the job is, and an optional photo. Letting people attach a photo of the job saves you a site visit for a lot of quotes. Five fields or fewer.',
          { h3: '8. Your licence, ABN and insurance' },
          'Where your trade needs a licence, show the number. It answers a question careful customers have before they ask it.',
          { h3: '9. Your hours and how fast you reply' },
          '"I reply to texts within two hours on weekdays" sets an expectation you can meet, and stops people ringing someone else.',
          { h3: '10. Fast on a phone' },
          'Compressed photos, no autoplay video, no pop-ups. If it takes more than a few seconds on mobile data, people leave.',
        ],
      },
      {
        h2: 'Nice to have once the basics are right',
        body: [
          { ul: [
            '**Online booking** for fixed-price jobs like lessons, grooms or services, using a tool you already have such as Square Appointments, Fresha or Setmore.',
            '**A gallery of real jobs**, each with the suburb and the type of job.',
            '**Answers to common questions**, in your own words.',
            '**A page for each main service** when you offer jobs people search for separately, such as switchboard upgrades and ceiling fans.',
          ] },
        ],
      },
      {
        h2: 'What to leave out',
        body: [
          { ul: [
            'Sliders that rotate before anyone can read them.',
            'Video that plays automatically, especially with sound.',
            'Pop-ups that cover the page on a phone.',
            'A chat box nobody answers.',
            'Long forms asking for budget, timeline and how they heard about you before they can send.',
            'Stock photos of people who are not you or your team.',
            'Headings like "Welcome to our website".',
            'A Facebook feed that loads slowly and shows posts from months ago.',
          ] },
        ],
      },
      {
        h2: 'A five-second test you can do today',
        body: [
          'Hand your phone to someone who does not know your business. Show them your homepage for five seconds, then take it back. Ask what you do, where you work and how they would contact you. If they cannot answer all three, the top of your homepage needs work before anything else on this list.',
        ],
      },
    ],
    checklist: [
      'Tap-to-call number at the top of every page',
      'Call and text bar on phones',
      'Services with prices or a clear quote line',
      'Areas you cover, as text',
      'Google rating and real reviews',
      'Your own photos',
      'Quote form of five fields or fewer',
      'Licence and ABN shown',
      'Hours and reply time',
      'Loads fast on a phone',
    ],
    faq: [
      ['How many pages does a tradie website need?', 'Often one strong homepage, a prices page and a contact page is enough to start. Add a page for each main service when you offer jobs people search for separately.'],
      ['Is a one-page website bad for Google?', 'Not by itself. A single good page can show up for your main trade and area. Separate pages help when you want to show up for different services.'],
      ['Do I need a blog?', 'No. A few useful pages that answer what customers ask will do more for most tradies than a blog that stops after three posts.'],
    ],
    related: ['guides/local-google-searches-into-calls', 'guides/website-photos-and-details-checklist'],
  },

  {
    slug: 'guides/website-photos-and-details-checklist',
    short: 'Photos and details to get ready',
    title: 'New Website Checklist: Photos, Prices and Details | On The Edge',
    desc: 'What to collect before your website is built: the photos to take on your phone and how to take them, your prices, business details, and words in your own voice.',
    h1: 'Before your website is built: the photos, prices and details to get ready',
    blurb: 'What photos to take on your phone and how, plus the details any web designer will ask for.',
    published: PUBLISHED,
    intro: [
      'Whoever builds your website, the result depends on what you give them. Real photos and real details are what make a site look like your business instead of a template.',
      'Here is what to collect, and how to take photos on your phone that look good on a website.',
    ],
    sections: [
      {
        h2: 'Photos worth taking',
        body: [
          { ul: [
            '**You**, in your work gear, ideally next to your van or at a job. People want to see who is turning up.',
            '**Your van or ute**, with the signage showing.',
            '**Finished jobs**, the ones you are proud of.',
            '**Before and after pairs**, taken from the same spot so the difference is obvious.',
            '**Your workshop, salon or tools**, if they are tidy.',
            '**Your team**, if you have one.',
          ] },
        ],
      },
      {
        h2: 'How to take them on your phone',
        body: [
          { ul: [
            'Wipe the lens first. A smudged lens is the most common reason phone photos look soft.',
            'Shoot in daylight. Overcast days are ideal; otherwise keep the sun behind you.',
            'Take each shot twice, once wide and once tall. Websites use wide photos on computers and tall ones on phones.',
            'Step back a little so there is room to crop.',
            'Clear the frame of bins, rubbish and clutter.',
            'Leave out customers\' faces, house numbers and number plates unless you have their permission.',
            'Send the original files by email or a shared folder. Some messaging apps shrink photos, and they look blurry on a big screen.',
          ] },
        ],
      },
      {
        h2: 'Your prices',
        body: [
          'List each service with a fixed price, a starting price, or "free quote". Add any call-out or travel fee, after-hours rates, deposits and cancellation rules, and the ways people can pay. If you are unsure how to present them, read [how to list your prices and service areas](/guides/prices-and-service-areas).',
        ],
      },
      {
        h2: 'Your business details',
        body: [
          { ul: [
            'Your business name, exactly as it is registered, and your ABN.',
            'Licence numbers, if your trade needs them.',
            'The phone number for the website, and whether you would rather get calls or texts.',
            'Your email address and opening hours.',
            'The suburbs or areas you cover.',
            'Links to your Google Business Profile and Facebook page.',
            'Your logo, in the biggest version you have, and the colours on your van or signage.',
          ] },
        ],
      },
      {
        h2: 'Words in your own voice',
        body: [
          { ul: [
            'A few lines about how you started and how you work. It does not need to be polished. Details beat adjectives: "I\'ve been fixing cars around Logan since 2011" says more than "experienced and reliable".',
            'The five questions customers ask you most, and your usual answers.',
            'Three to five reviews you are proud of. Your web designer can pull these from Google.',
          ] },
        ],
      },
      {
        h2: 'Your domain and your accounts',
        body: [
          'Make sure your domain name is registered in your own name. For a .com.au you will need your ABN. Keep the login details yourself.',
          'Never give anyone your Google password. For your Business Profile, add your web designer as a manager instead, and you can remove them any time.',
        ],
      },
    ],
    checklist: [
      '10 to 20 good photos: you, your van, your work, before and after',
      'Prices, fees and payment methods',
      'Business name, ABN and any licence numbers',
      'Phone, email, hours and service areas',
      'Logo and your colours',
      'A few lines about you, and your top five customer questions',
      'Domain registered in your name',
    ],
    faq: [
      ['I don\'t have good photos yet. Can I still get a website?', 'Yes. A site can start with properly licensed photos or illustrations and swap in yours as you take them. Just make sure nobody presents stock photos as your own work.'],
      ['How many photos do I need?', 'Ten to twenty good ones is plenty for a small business website. A few great photos beat fifty average ones.'],
      ['Can I write the words myself?', 'Yes, and it often works better. Write the way you talk to customers, then let your web designer tidy it up for the page.'],
    ],
    related: ['guides/website-features-for-tradies', 'guides/website-subscription-or-one-off-payment'],
  },

  {
    slug: 'guides/website-subscription-or-one-off-payment',
    short: 'Subscription or one-off payment',
    title: 'Website Subscription or One-Off Payment? | On The Edge',
    desc: 'Monthly website subscription or pay once and own it? The real costs over one and two years, what to watch for, and the questions to ask any web designer.',
    h1: 'Website subscription or one-off payment: which suits your business?',
    blurb: 'The real costs over time, the traps on both sides, and seven questions to ask any web designer.',
    published: PUBLISHED,
    intro: [
      'Most small business websites in Australia are sold one of two ways: a monthly subscription with little up front, or a bigger one-off payment to own the site, usually with a smaller monthly fee for hosting after that.',
      'Neither is a rip-off on its own. What matters is the total cost over the time you will keep the site, and what you own if you leave.',
    ],
    sections: [
      {
        h2: 'What you are really paying for',
        body: [
          'Either way, a website has running costs: the domain name, renewed every year or two; hosting; the security certificate; backups; and someone to make changes when your prices or hours change. A one-off price that leaves all of that out is not the whole price.',
        ],
      },
      {
        h2: 'When a subscription makes sense',
        body: [
          { ul: [
            'You would rather not find a large amount of cash up front.',
            'You want changes and support included, without paying for each one.',
            'You are testing whether a website brings you work before committing more.',
          ] },
          '**Watch for:** long minimum terms of 12, 24 or even 36 months; the domain registered in the provider\'s name instead of yours; no way to take the site with you if you leave; and price rises with no way out.',
        ],
      },
      {
        h2: 'When paying once makes sense',
        body: [
          { ul: [
            'You expect to keep the site for years.',
            'You want to own it outright.',
            'You have the cash and would rather not have a bigger monthly bill.',
          ] },
          '**Watch for:** hosting and changes not included, so every small edit costs extra; being on your own when something breaks; and a site built on a system only that one builder can edit.',
        ],
      },
      {
        h2: 'Seven questions to ask any web designer',
        body: [
          { ol: [
            'Whose name is the domain registered in?',
            'If I stop paying, what do I keep: the domain, the site, the files?',
            'Is there a minimum term or an exit fee?',
            'What exactly does the monthly fee cover, and how fast are changes made?',
            'Can the price go up, and what notice do I get?',
            'Who owns the photos and words on the site?',
            'Will I always have full control of my Google Business Profile?',
          ] },
          'Get the answers in writing. A good web designer will have them ready.',
        ],
      },
      {
        h2: 'A worked example: my own two options',
        body: [
          'Here is how the numbers come out for the two ways to buy my simplest plan, so you can see the trade-off with real figures. Neither option adds GST. On both, you buy your own domain on top, usually under $30 a year.',
          { table: {
            head: ['', 'Get Found (monthly)', 'Own It (pay once)'],
            rows: [
              ['Up front', '$299 when the site goes live', '$999, includes the first 12 months of hosting and care'],
              ['Each month', '$79, no lock-in', '$29, starting after the first 12 months'],
              ['First year in total', '$1,247', '$999'],
              ['Two years in total', '$2,195', '$1,347'],
              ['Guarantee', 'No real enquiry in 90 days and the monthly pauses until one comes', 'Not included'],
            ],
          } },
          'Get Found costs less only if you leave within the first eight months, and it is the one with the 90-day enquiry guarantee. If you are confident you will keep the site for a year or more, Own It works out cheaper. Pick whichever suits how you run your business.',
        ],
      },
    ],
    checklist: [
      'Work out the total cost over the time you will keep the site',
      'Domain registered in your name',
      'You know what you keep if you leave',
      'No long lock-in you are not comfortable with',
      'Changes, hosting and backups are covered, or priced',
      'Price rises need notice and let you leave',
    ],
    faq: [
      ['Is a website subscription a scam?', 'No, but some are poor value. Check the minimum term, whose name the domain is in, and what you keep if you leave before signing anything.'],
      ['Can I switch from monthly to owning it later?', 'With me, yes. On Get Found the site\'s files become yours after 12 monthly payments. If you leave earlier you keep your domain, and you can take the files by paying the rest of the 12 payments. Other designers have their own rules, so ask.'],
      ['What does a small business website cost in Australia?', 'It varies a lot, from free do-it-yourself builders to many thousands for a custom build. For a small service business, compare the total cost over two years and what is included, not just the headline price.'],
    ],
    related: ['guides/website-cost-australia', 'guides/website-photos-and-details-checklist'],
  },

  {
    slug: 'guides/facebook-page-vs-website',
    short: 'Facebook page or website',
    title: 'Do You Need a Website If You Have a Facebook Page? | On The Edge',
    desc: 'Is a Facebook page enough for a tradie or local business? What Facebook does well, where it falls short, what a website adds, and when you can honestly skip one.',
    h1: 'Do you need a website if you already have a Facebook page?',
    blurb: 'What Facebook does well, where it falls short, and when you can honestly skip a website.',
    published: PUBLISHED,
    intro: [
      'Plenty of good businesses run on a Facebook page and word of mouth. If your diary is full, you may not need anything else.',
      'But if you want more work from people who do not know you yet, a Facebook page has gaps that a website fills. Here is an honest look at both.',
    ],
    sections: [
      {
        h2: 'What a Facebook page does well',
        body: [
          { ul: [
            'It is free and quick to set up.',
            'Regular customers can message you and see what you have been up to.',
            'Photos of recent jobs are easy to post.',
            'Local community groups can share and recommend you.',
          ] },
        ],
      },
      {
        h2: 'Where it falls short',
        body: [
          { ul: [
            '**Google searches.** When someone searches for your trade and suburb, Google shows its map results and business websites first. Facebook pages can appear, but usually further down.',
            '**People without Facebook.** Some customers do not use it, and Facebook often asks people to log in before they can see much of a page.',
            '**Layout you do not control.** Your prices, areas and best reviews end up spread across tabs and old posts, laid out the way Facebook decides.',
            '**It is not yours.** Pages get hacked, restricted or changed by Facebook\'s rules, and your history can go with them.',
            '**Old posts look like a closed business.** A gap of a few months on the page can make people wonder if you are still trading.',
          ] },
        ],
      },
      {
        h2: 'What a website adds',
        body: [
          { ul: [
            'A first screen that says what you do, where, and how to call, without any login.',
            'Words Google can match to what people search, like your services and suburbs.',
            'Your prices and areas in one place, laid out for a phone.',
            'An address of your own that you keep whatever happens to any platform.',
          ] },
          'For the features that matter most, see [website features that get tradies more calls](/guides/website-features-for-tradies).',
        ],
      },
      {
        h2: 'Use both, for different jobs',
        body: [
          'The strongest setup is usually all three: a Google Business Profile so you show up on the map, a website that answers questions and gets the call, and a Facebook page for regulars and community groups. Link each one to the others, and keep your name, phone number and areas the same on all three. There are step-by-step guides for the [Google profile](/guides/google-business-profile-setup) and the [Facebook page](/guides/facebook-page-setup).',
        ],
      },
      {
        h2: 'When you can honestly skip a website',
        body: [
          'If you are booked out for months, all your work comes from referrals, and you are not looking to grow, a website may not earn its keep yet. Make sure your Google Business Profile is complete either way, because that is where most local searches start.',
        ],
      },
    ],
    checklist: [
      'Google Business Profile claimed and complete',
      'A website with your services, prices and areas',
      'Facebook page linked to your website and Google profile',
      'Same name, phone and areas everywhere',
    ],
    faq: [
      ['Is a Google Business Profile enough without a website?', 'It is the most important free listing for local work, and you should have one either way. A website adds a place to explain your services and prices properly, and gives Google more to go on.'],
      ['What is the cheapest way to get a website?', 'Do-it-yourself builders cost little but take time to set up well. Paying someone costs more and saves the time. Either way, get the domain in your own name.'],
      ['Can my Facebook page link to my website?', 'Yes. Add your website address to your page details, and put your Facebook link on your website.'],
    ],
    related: ['guides/facebook-page-setup', 'guides/google-business-profile-setup', 'guides/local-google-searches-into-calls', 'guides/website-cost-australia'],
  },
]
