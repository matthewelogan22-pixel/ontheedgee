// "Set it up yourself" guides for ontheedge.app/guides. Same block format as guides.mjs, plus:
// video: key in videos.json, sources: [[label, url]] shown at the end of the article.
// Steps and rules were checked against the official pages listed in each guide's sources on 16 Dec 2026.

const PUBLISHED = '2026-12-16'

export const SETUP_GUIDES = [
  {
    slug: 'guides/google-business-profile-setup',
    short: 'Set up your Google profile',
    title: 'How to Set Up a Google Business Profile | On The Edge',
    desc: 'Set up a free Google Business Profile in Australia, step by step: name, category, service area, video verification, photos and reviews. Includes a short video.',
    h1: 'How to set up a Google Business Profile, step by step',
    blurb: 'Get your business on Google Maps for free, pass the video check, and fill in the parts that bring calls.',
    published: PUBLISHED,
    video: 'google-business-profile',
    intro: [
      'A Google Business Profile is the free listing that puts your business on Google Maps and in the map results when someone searches for what you do nearby. If you only do one thing online for a local business, do this one.',
      'Allow about half an hour to set it up. Google then checks you are a real business, which can take up to five working days. Here is the whole job, in order.',
    ],
    sections: [
      {
        h2: 'Why it matters',
        body: [
          'When someone searches "electrician near me" or "dog groomer Coomera", Google usually shows a map with a few businesses on it above the ordinary website results. Those businesses come from Google Business Profiles. Without one, you are not on that map.',
          'Your profile also answers the quick questions, such as your hours, phone number, photos and reviews, and gives people a button to call you without opening a website.',
        ],
      },
      {
        h2: 'Before you start: can your business have one?',
        body: [
          'Google\'s rule is that the business has to meet customers in person during its stated hours, either at your place or at theirs. Trades, mobile services, salons, shops and clinics all fit. Online-only businesses do not.',
          { ul: [
            'A Google account that belongs to the business, not to a staff member or a marketing company',
            'Your business name, exactly as it appears on your signs, van or invoices',
            'The phone number customers should call',
            'The suburbs you cover, or your shop address',
            'A few photos of your own work',
          ] },
        ],
      },
      {
        h2: 'Step 1: Find or add your business',
        body: [
          'On a computer, sign in to your Google account and go to business.google.com. Type your business name. If it comes up in the list, choose it and claim it, because a listing may already exist from a customer or an old directory. If it does not, add it as a new business.',
          'Use your real name and nothing else. "Dave\'s Plumbing" is right. "Dave\'s Plumbing Best Cheap Plumber Brisbane" breaks Google\'s naming rules and can get a profile suspended.',
          'If Google says someone else has already verified the business, use the link to request ownership. That often happens when a past web designer set it up in their own account.',
        ],
      },
      {
        h2: 'Step 2: Choose your main category',
        body: [
          'The main category tells Google which searches you belong in, so take a minute over it. Pick the most specific one that describes the whole business: "Pet groomer" rather than "Pet store", "Electrician" rather than "Contractor".',
          'You can add up to nine more later, but Google\'s advice is to use as few as you need. Finish the sentence "this business is a…", not "this business has a…".',
        ],
      },
      {
        h2: 'Step 3: Add your address or your service area',
        body: [
          { ul: [
            '**Customers come to you:** say yes to having a location customers can visit, and enter the address.',
            '**You go to customers:** say no, and list the areas you cover instead. You can add up to 20 suburbs, postcodes or cities. Google recommends staying within about two hours\' drive of where you are based.',
            '**You work from home:** do not show your home address. Google says businesses without a shopfront must hide it.',
          ] },
          'Keep it honest. Listing suburbs you would not really drive to only brings calls you have to turn down.',
        ],
      },
      {
        h2: 'Step 4: Add your phone number and website',
        body: [
          'Use the number you answer. Add your website if you have one; you can leave it blank and come back. Use the same name, number and area here as on your website and your Facebook page, so nobody wonders whether they have found the right business.',
        ],
      },
      {
        h2: 'Step 5: Verify the business',
        body: [
          'Customers cannot find your profile until it is verified. Google picks the method for you. It might be a phone call or text, an email, a live video call, a postcard, or a video you record yourself. If you are offered the recorded video, Google recommends using it.',
          { h3: 'What to film if you go to your customers' },
          { ol: [
            '**Where you are based:** a street sign or landmark near your address.',
            '**That the business is real:** your tools, equipment, branded shirt, business cards or signwritten van.',
            '**That you run it:** unlock the van, do part of a job, or show an invoice or permit with the business name on it.',
          ] },
          { h3: 'What to film if customers come to you' },
          { ol: [
            'The street, the building number and the shops next door.',
            'Your permanent sign, with the name matching your profile.',
            'Something only staff can do, such as opening the till or the storeroom.',
          ] },
          'The video has to be at least 30 seconds, filmed in one go with no edits, on your phone, from inside your Business Profile. Do not show other people\'s faces, bank details, tax numbers or ID. Plan the route before you press record.',
          'Checks take up to five working days, sometimes longer. If you are sent a postcard, do not edit your name, address or category while you wait, because the code will stop working.',
        ],
      },
      {
        h2: 'Step 6: Fill in the rest',
        body: [
          'Google says businesses with complete and accurate details are more likely to show up in local results. Once you are verified:',
          { ul: [
            'Set your hours, including public holidays.',
            'List your services in the words customers use.',
            'Write a short description: what you do, where, and for whom. Leave out links and phone numbers.',
            'Add your logo, a cover photo, and photos of your own work. In-focus phone photos are fine, and Google suggests at least 720 by 720 pixels.',
            'Copy your review link and start asking customers. The [Google reviews guide](/guides/get-more-google-reviews) shows how.',
          ] },
        ],
      },
      {
        h2: 'Can you pay to rank higher on the map?',
        body: [
          'No. Google says there is no way to request or pay for a better local ranking. Results are based mainly on how well you match the search, how close you are, and how well known you are, which includes reviews and links to your website. Anyone who rings promising you the number one spot on Google is guessing or lying.',
          'You can buy ads that appear near those results. They are labelled as ads, and they stop when you stop paying.',
        ],
      },
    ],
    checklist: [
      'The profile is in a Google account you control',
      'Business name matches your signs and invoices, with no extra keywords',
      'The most specific main category',
      'Home address hidden if you travel to customers',
      'Verified',
      'Hours, services, description and photos filled in',
      'Review link saved on your phone',
    ],
    faq: [
      ['Is a Google Business Profile free?', 'Yes. Creating it, verifying it and using it are all free. You only pay if you hire someone to do the work for you, or if you choose to run ads.'],
      ['Do I need a website first?', 'No. You can create a profile without one and add the website later. A website helps people check you out and gives Google more to match you to searches.'],
      ['Do I need an ABN for a Google Business Profile?', 'Google does not list an ABN as a requirement, but the name should match your real business. An invoice or other document in the business name can help in the video check.'],
      ['Why is my business not showing on Google Maps?', 'The usual reasons are that it is not verified yet, the check is still under way, or the details are incomplete. Search for your exact business name and suburb first. If it shows up there but not for general searches, work on your category, photos and reviews.'],
      ['Someone called saying they are from Google. Should I give them my code?', 'No. Google says it will never ask for your verification code. Do not share it with anyone, even someone who manages the profile for you.'],
    ],
    related: ['guides/get-more-google-reviews', 'guides/local-google-searches-into-calls', 'guides/how-to-build-a-website', 'guides/facebook-page-setup'],
    sources: [
      ['Google: sign up for Business Profile', 'https://support.google.com/business/answer/10514137'],
      ['Google: verify with a video recording', 'https://support.google.com/business/answer/14271705'],
      ['Google: eligibility guidelines', 'https://support.google.com/business/answer/13763036'],
      ['Google: tips to improve your local ranking', 'https://support.google.com/business/answer/7091'],
    ],
  },

  {
    slug: 'guides/facebook-page-setup',
    short: 'Set up your Facebook page',
    title: 'How to Set Up a Facebook Page for Your Business | On The Edge',
    desc: 'Set up a Facebook page for your small business the right way: the steps, what to write, which button to add, what to post first, and how not to get locked out.',
    h1: 'How to set up a Facebook page for your business',
    blurb: 'The steps in order, what to write, what to post first, and how to keep your page from being lost or hacked.',
    published: PUBLISHED,
    video: 'facebook-page',
    intro: [
      'A lot of people look a business up on Facebook before they call, to see if it is real and what the work looks like. A tidy page with recent photos helps. An empty one makes them wonder.',
      'These steps are for a computer, which is the easiest way to do it. Allow about half an hour, plus a few minutes to pick your photos.',
    ],
    sections: [
      {
        h2: 'Why have a page and not just a profile?',
        body: [
          'A personal profile is for you. A page is for the business. A page can have a call button, opening hours, reviews and ads, you can give someone else access without sharing your password, and customers do not have to send you a friend request.',
          'It also lets you reply in local community groups as the business where the group allows it. That is where a lot of "can anyone recommend a…" posts happen.',
        ],
      },
      {
        h2: 'Step 1: Create the page',
        body: [
          { ol: [
            'Log in to your own Facebook account and click **Pages** on the left.',
            'Click **Create page**, choose **Public page**, then **Next** and **Get started**.',
            'Type your business name and pick a category.',
            'Add a short bio, then click **Create Page**.',
          ] },
          'People cannot see your personal account from the page. Facebook moves these buttons around now and then, so if yours looks a little different, look for the same words.',
        ],
      },
      {
        h2: 'Step 2: Write a bio that says what you do and where',
        body: [
          'You only get a line or two, so skip the slogan. Use this pattern: what you do, where, and how to book.',
          { example: {
            title: 'Example bios (made-up businesses)',
            rows: [
              ['Mobile mechanic', 'Services, brakes and batteries at your home or work. Logan and Brisbane south. Call or text.', ''],
              ['Dog groomer', 'One-on-one dog grooming in Coomera. Small and medium breeds. Message to book.', ''],
            ],
          } },
        ],
      },
      {
        h2: 'Step 3: Add your details',
        body: [
          { ul: [
            '**Phone number:** the one you answer.',
            '**Website:** your address if you have one. If not, your Google Business Profile link works for now.',
            '**Hours:** real ones, including "by appointment".',
            '**Location:** your suburb or area. If you work from home, leave the street address out.',
          ] },
          'Use the same name, phone and area as your Google profile and your website.',
        ],
      },
      {
        h2: 'Step 4: Add two good pictures',
        body: [
          { ul: [
            '**Profile picture:** your logo, or a clear photo of you if people hire you personally. It is cropped to a circle and shown very small, so keep it simple.',
            '**Cover photo:** your best real photo, such as a finished job, your van or your shopfront. Keep words out of it, because phones crop the sides.',
          ] },
        ],
      },
      {
        h2: 'Step 5: Set the button at the top',
        body: [
          'Every page can have one main button. For most trades and services, make it call you. If you take bookings online, use the booking one instead. To change it later, switch into your page, open **Options**, and choose **Add action button** or **Edit action button**.',
          'Then tap it yourself on your phone to check it goes to the right place.',
        ],
      },
      {
        h2: 'Step 6: Post three things before you invite anyone',
        body: [
          'An empty page gives people no reason to follow it. Put these up first:',
          { ol: [
            'Who you are, with a photo of you: your name, your trade, your area.',
            'A finished job, with one sentence on what the customer needed. Ask before you post someone\'s home, car or child.',
            'How to book, and what happens after someone contacts you.',
          ] },
          'After that, one or two posts a week is plenty. Photos of real work beat quotes and stock pictures.',
        ],
      },
      {
        h2: 'Step 7: Protect the page',
        body: [
          'Your page hangs off your personal account, so if that account is hacked, the page can go with it.',
          { ul: [
            'Turn on two-factor authentication: **Settings and privacy**, **Settings**, **Accounts Centre**, **Password and security**. Save the recovery codes somewhere safe.',
            'Give one other person you trust full control, so you are not locked out if you lose your account. Anyone with full control can also remove you, so choose carefully.',
            'Ignore messages saying your page will be deleted unless you click a link. Check for real warnings inside Facebook itself.',
          ] },
        ],
      },
      {
        h2: 'What a Facebook page will not do',
        body: [
          'It will not do much for people searching on Google who have never heard of you. That is the job of a [Google Business Profile](/guides/google-business-profile-setup) and a website. If you are wondering whether you need all three, read [Facebook page or website](/guides/facebook-page-vs-website).',
        ],
      },
    ],
    checklist: [
      'A page, not a second personal profile',
      'Bio says what you do, where, and how to book',
      'Phone, hours and area match your Google profile',
      'Logo or face as the profile picture, real work as the cover',
      'The button at the top works on your phone',
      'Three posts up before you invite people',
      'Two-factor authentication on, and a second person with full control',
    ],
    faq: [
      ['Does a Facebook business page cost anything?', 'No. Creating and running a page is free. You only pay if you choose to run ads or boost a post.'],
      ['Can people see my personal profile from my page?', 'Not from the page itself. Posts and replies you make as the page show the page\'s name.'],
      ['How often should I post?', 'Once or twice a week is enough for most local businesses. What matters more is that your newest post is not a year old, because that makes people wonder if you are still trading.'],
      ['Should I pay to boost posts?', 'Not at first. Fill the page in and post real work for a few weeks. If you do spend money, test a small fixed amount and count the calls it brings, not the likes.'],
      ['Can I turn my personal profile into a page?', 'It is cleaner to start a new page and invite people from your profile. Your profile stays yours, and the business gets its own place.'],
    ],
    related: ['guides/facebook-page-vs-website', 'guides/google-business-profile-setup', 'guides/get-more-google-reviews', 'guides/how-to-build-a-website'],
    sources: [
      ['Facebook: create a Facebook Page', 'https://www.facebook.com/help/104002523024878'],
      ['Facebook: action buttons', 'https://www.facebook.com/help/977869848936797'],
      ['Facebook: page access', 'https://www.facebook.com/help/187316341316631'],
      ['Facebook: two-factor authentication', 'https://www.facebook.com/help/148233965247823'],
    ],
  },

  {
    slug: 'guides/how-to-build-a-website',
    short: 'How to build a website',
    title: 'How to Build a Small Business Website in Australia | On The Edge',
    desc: 'How to build a website for a small Australian business, in order: the goal, domain name, builder or designer, pages, words, photos, testing and getting on Google.',
    h1: 'How to build a website for your small business',
    blurb: 'The steps from nothing to live, whether you do it yourself or pay someone.',
    published: PUBLISHED,
    video: 'build-a-website',
    intro: [
      'Building a website is mostly deciding what to say and getting your details together. The technical part is smaller than people expect.',
      'These steps are the same whether you build it yourself or hire someone. If you hire someone, doing the first four yourself will save you money and get you a better site.',
    ],
    sections: [
      {
        h2: 'Why bother with a website?',
        body: [
          'Your website is the one place online where you decide what people see. It answers the questions people have before they call: do you do this job, do you come to my suburb, roughly what does it cost, and can I trust you? It also gives Google plain words to match you to searches.',
          'It is not magic. A website nobody visits does nothing, so plan to link it to your Google profile from the first day.',
        ],
      },
      {
        h2: 'Step 1: Decide the one thing you want visitors to do',
        body: [
          'Call, book or buy. Pick one. For most local services it is call. Everything else on the site exists to get someone to that point, and every page should have that button on it.',
        ],
      },
      {
        h2: 'Step 2: Get a domain name in your own name',
        body: [
          'The domain is your address, like yourbusiness.com.au. For a .com.au you need an ABN, an ACN or an Australian trade mark, and the name has to connect to your business. Keep it short and easy to say over the phone.',
          'Register it yourself, or make sure it is registered in your name if someone does it for you. If it is in a designer\'s name, leaving them can mean losing your address. There is more in [how to choose a domain name](/guides/choose-a-domain-name).',
        ],
      },
      {
        h2: 'Step 3: Choose how it gets built',
        body: [
          { table: {
            head: ['', 'Do it yourself', 'Pay someone'],
            rows: [
              ['What it is', 'A builder such as Wix or Squarespace: templates you drag and drop', 'A web designer plans, writes and builds it'],
              ['Costs', 'A monthly plan plus your time', 'A one-off price, a monthly fee, or both'],
              ['Suits you if', 'You have more time than money and you like fiddling', 'You would rather be working, or you have started one and never finished'],
              ['Watch for', 'Templates that look good empty and messy once filled', 'Long lock-ins, and domains in someone else\'s name'],
            ],
          } },
          'Both are fine choices. The worst one is the half-finished site that sits there for a year. [What a website costs in Australia](/guides/website-cost-australia) has real figures for each.',
        ],
      },
      {
        h2: 'Step 4: Get your words and photos together',
        body: [
          { ul: [
            'Your services, in the words customers use',
            'Prices, starting prices, or what a quote depends on',
            'The suburbs you cover',
            'Hours, phone number and email',
            'ABN, and your licence number if your trade needs one',
            'Ten or so of your own photos: you, your van or shop, and finished jobs',
            'Two or three real Google reviews',
          ] },
          'The [photos and details checklist](/guides/website-photos-and-details-checklist) covers how to take the photos on your phone.',
        ],
      },
      {
        h2: 'Step 5: Plan a few pages, not twenty',
        body: [
          'A small service business usually needs a homepage, a page for each main service, a page with prices and areas, and a contact page. If you only do one thing in one area, a single good page is enough to start.',
        ],
      },
      {
        h2: 'Step 6: Write the top of the homepage first',
        body: [
          'Someone on a phone should be able to tell what you do, where, and how to reach you without scrolling.',
          { example: {
            title: 'Example first screen (made-up business)',
            rows: [
              ['Heading', 'Blocked drains cleared, Ipswich and Springfield', ''],
              ['One line', 'Fixed call-out fee, told to you before I leave home. Same day when I can.', ''],
              ['Button', 'Call now', ''],
              ['Proof', 'Your Google rating, linked to your reviews', ''],
            ],
          } },
          'Leave out "Welcome to our website". It takes the best spot on the page and says nothing.',
        ],
      },
      {
        h2: 'Step 7: Test it like a customer',
        body: [
          { ul: [
            'Open it on your phone using mobile data, not wifi. Is it quick?',
            'Tap the phone number. Does it ring you?',
            'Send yourself the quote form. Does it arrive, and not in spam?',
            'Hand your phone to someone who does not know the business and ask what you do and where.',
            'Read every page out loud. You will hear the mistakes.',
          ] },
        ],
      },
      {
        h2: 'Step 8: Go live and tell Google',
        body: [
          { ol: [
            'Check the address starts with https, so browsers do not warn people off.',
            'Add the website to your [Google Business Profile](/guides/google-business-profile-setup) and your Facebook page.',
            'Set up Google Search Console, which is free, and submit your sitemap. It shows which searches you appear for.',
            'Put the address on your invoices, your email signature and your van.',
            'Update it whenever your prices, hours or areas change.',
          ] },
          'A new site can take days or weeks to appear on Google, and longer to rank for busy searches. That is normal.',
        ],
      },
    ],
    checklist: [
      'One clear action: call, book or buy',
      'Domain registered in your own name',
      'What you do, where and how to call, all on the first phone screen',
      'Your own photos and real reviews',
      'Phone link and quote form both tested',
      'Linked from your Google profile and Facebook page',
      'Search Console set up',
    ],
    faq: [
      ['How long does it take to build a website?', 'Doing it yourself usually means a few evenings or weekends. With a designer, the slow part is normally waiting for photos and details, so have those ready first.'],
      ['Can I build a website for free?', 'You can start on a free builder plan, but free plans usually show the builder\'s ads and do not let you use your own domain name. For a business, budget for a paid plan and a domain.'],
      ['Do I need to know how to code?', 'No. Website builders need no code, and a designer handles it for you.'],
      ['Can AI build my website?', 'AI tools can give you a quick first draft. They also make things up, so check every claim, price and review before it goes live, and swap the stock pictures for your own photos.'],
      ['What should I put on my homepage?', 'What you do, where you do it, how to contact you, why people can trust you, your main services and your prices or how quotes work. In that order.'],
    ],
    related: ['guides/website-cost-australia', 'guides/choose-a-domain-name', 'guides/website-features-for-tradies', 'guides/website-photos-and-details-checklist'],
    sources: [
      ['business.gov.au: set up a business website', 'https://business.gov.au/online-and-digital/business-website/set-up-a-business-website'],
      ['auDA: com.au domain names', 'https://www.auda.org.au/au-domain-names/the-different-au-domain-names/com-au-domain-names/'],
    ],
  },

  {
    slug: 'guides/website-cost-australia',
    short: 'What a website costs',
    title: 'How Much Does a Website Cost in Australia? | On The Edge',
    desc: 'What a small business website costs in Australia: do-it-yourself builders, monthly plans and one-off builds, with real published prices and three-year totals.',
    h1: 'How much does a small business website cost in Australia?',
    blurb: 'Real published prices, the running costs people forget, and what each option adds up to over three years.',
    published: PUBLISHED,
    intro: [
      'For a small local business, expect to pay about $20 to $200 a month to build it yourself, or from about $300 to $6,000 up front to have it built, plus running costs. Big custom sites and online stores cost a lot more.',
      'The price on the ad is rarely the whole price, so this guide compares three-year totals. I sell websites, so my own prices are in here too, marked as mine.',
    ],
    sections: [
      {
        h2: 'What people charge right now',
        body: [
          'These are prices published on Australian websites in December 2026.',
          { table: {
            head: ['Option', 'Published price', 'What to know'],
            rows: [
              ['Do-it-yourself builder', 'Wix plans from $21 to $199 a month', 'Hosting is included. Your time is not.'],
              ['One-off build, trade and small business web designers', 'From $1,800 + GST, $2,500 + GST, $2,995 and $5,600 at four different firms', 'Hosting is often extra. Two Gold Coast agencies list it from $39.95 and $45 a month.'],
              ['Monthly plan (mine)', '$299 when it goes live, then $79 a month', 'No lock-in and no GST added. Hosting and small changes included.'],
              ['Animated site, monthly (mine)', '$699 when it goes live, then $129 a month', 'The same, with more pages and more movement.'],
              ['Custom site (mine)', 'From $4,500 once', 'Fixed price in writing first. First 12 months of hosting and care included.'],
              ['Pay once (mine)', '$999, then $29 a month after the first year', 'No GST added. First 12 months of hosting and care included.'],
            ],
          } },
          'The Wix figures come from an independent Australian cost guide. The one-off prices come from the designers\' own websites. Prices change, so check before you decide.',
        ],
      },
      {
        h2: 'What it adds up to over three years',
        body: [
          'Three years is a fair test, because that is when a cheap monthly price can overtake a bigger one-off.',
          { table: {
            head: ['Option', 'How it is worked out', 'Three-year total'],
            rows: [
              ['Cheapest builder plan', '36 months at $21', '$756, plus your time'],
              ['Pay once (mine)', '$999, then 24 months at $29', '$1,695'],
              ['Monthly plan (mine)', '$299, then 36 months at $79', '$3,143'],
              ['Example one-off build', '$2,500 + GST, then 36 months of hosting at $39.95', '$4,188'],
              ['Example $400 a month plan', '36 months at $400', '$14,400'],
            ],
          } },
          'A domain name is on top for most of these. For one .com.au that is a small yearly cost, but look at the renewal price and not just the first-year offer.',
        ],
      },
      {
        h2: 'Why prices vary so much',
        body: [
          { ul: [
            '**Who writes the words.** Some designers expect you to send finished text. Others write it. Writing is a big part of the work, so ask.',
            '**Template or custom design.** Filling in a template is quicker than designing from scratch.',
            '**Number of pages.** Five pages and twenty-five are different jobs.',
            '**Selling online.** Products, payments, shipping and tax add a lot of work.',
            '**Who you are paying.** A city agency with an office and account managers costs more to run than one person.',
          ] },
        ],
      },
      {
        h2: 'Costs people forget',
        body: [
          { ul: [
            'GST. If a price says "+ GST", add 10 per cent.',
            'Hosting after the first year',
            'Domain renewal',
            'An email address at your own domain',
            'Changes. Ask what it costs to update a price or add a photo.',
            'Add-ons for bookings, forms or reviews that charge monthly',
            'Your own time',
          ] },
        ],
      },
      {
        h2: 'What should you spend?',
        body: [
          'Work it out from one job. If an average job earns you $300 after costs, a $999 website has to bring in four extra jobs to cover itself. If an average job earns you $60, it needs seventeen. That tells you more than any average price.',
          { ul: [
            '**Just starting, with more time than money:** set up a free [Google Business Profile](/guides/google-business-profile-setup), then build a simple site yourself.',
            '**Busy, and people ask for your website:** pay someone for a small, clear site.',
            '**Relying on the website for most of your work:** spend more, and measure it.',
          ] },
        ],
      },
      {
        h2: 'Warning signs in a quote',
        body: [
          { ul: [
            'The domain will be in their name, not yours.',
            'A 24 or 36 month minimum term, or an exit fee.',
            'A promise of the number one spot on Google. Nobody can promise that.',
            'No written list of what is included.',
            'You cannot find out what the second year costs.',
          ] },
          'There are seven questions to ask any designer in [subscription or one-off payment](/guides/website-subscription-or-one-off-payment).',
        ],
      },
    ],
    checklist: [
      'Compare three-year totals, not headline prices',
      'Check whether GST is included',
      'Ask who writes the words',
      'Ask what hosting and changes cost after year one',
      'Make sure the domain is in your name',
      'Work out how many jobs it takes to cover the cost',
    ],
    faq: [
      ['How much does a basic website cost in Australia?', 'For a simple small business site, roughly $20 to $200 a month if you build it yourself, or from about $300 to $6,000 up front from a designer, plus hosting and a domain.'],
      ['Is a cheap website worth it?', 'It can be, if it says what you do, where, and how to call, loads quickly on a phone, and you own the domain. Plenty of expensive sites fail at those.'],
      ['How much does it cost to run a website each year?', 'Hosting and a domain at least. Two Gold Coast agencies publish hosting from $39.95 and $45 a month, which is about $480 to $540 a year, and a builder plan includes it in the monthly fee.'],
      ['Can I claim a website on tax?', 'Business website costs are often deductible, but how and when depends on the type of cost. Ask your accountant or check the ATO website.'],
    ],
    related: ['guides/website-subscription-or-one-off-payment', 'guides/how-to-build-a-website', 'guides/choose-a-domain-name', 'guides/website-features-for-tradies'],
    sources: [
      ['What\'s The Damage: Wix cost in Australia', 'https://whatsthedamage.com.au/wix-cost/'],
    ],
  },

  {
    slug: 'guides/get-more-google-reviews',
    short: 'Get more Google reviews',
    title: 'How to Get More Google Reviews the Right Way | On The Edge',
    desc: 'How a local business can get more Google reviews without breaking the rules: your review link and QR code, when to ask, what to say, and how to answer a bad one.',
    h1: 'How to get more Google reviews without breaking the rules',
    blurb: 'Find your review link, ask at the right moment, use words that work, and answer the bad ones well.',
    published: PUBLISHED,
    intro: [
      'Plenty of happy customers never leave a review because nobody asked, or because it was too fiddly. You can fix both.',
      'This covers how to ask, what to say, and the rules, because buying or faking reviews can get them removed and can break Australian law.',
    ],
    sections: [
      {
        h2: 'Why reviews matter',
        body: [
          'Reviews are the closest thing a stranger has to a recommendation from a friend. They also help you get found: Google says more reviews and positive ratings can help a business\'s local ranking.',
          'You do not need hundreds. You need more than none, some from this year, and replies that show someone is there.',
        ],
      },
      {
        h2: 'Step 1: Get your review link',
        body: [
          'You need a verified [Google Business Profile](/guides/google-business-profile-setup) first. Then, on a computer:',
          { ol: [
            'Sign in to the Google account that manages your profile and search for your business name.',
            'Choose **Read reviews**, then **Get more reviews**.',
            'Click **Copy** to copy the link, or save the QR code picture.',
          ] },
          'Save the link in your phone\'s notes so it is always there. To print something for your counter, van or invoices, the free [review card maker](/review-card) on this site turns your link into a card.',
        ],
      },
      {
        h2: 'Step 2: Ask at the right moment',
        body: [
          'The best time is right after the customer says they are happy: the learner has just passed, the dog is fluffy, the water is running again. Ask in person, then send the link while you are still in their head.',
          { example: {
            title: 'Words you can use',
            rows: [
              ['In person', '"Glad you\'re happy with it. Would you mind leaving a Google review? It helps people find me. I can text you the link."', ''],
              ['Text', '"Hi Sam, thanks for having me out today. If you have a minute, here is my Google review link: [link]. Thanks, Dave"', ''],
              ['Invoice', '"Happy with the work? Scan to leave a Google review."', ''],
            ],
            note: 'Ask if it is okay to text them before you send it, and only send it once.',
          } },
        ],
      },
      {
        h2: 'Step 3: Ask everyone, the same way',
        body: [
          'Google does not allow businesses to ask only the customers they expect to be positive, or to discourage negative reviews. So do not run a "how did we do?" form that sends happy people to Google and unhappy people somewhere private.',
        ],
      },
      {
        h2: 'What you cannot do',
        body: [
          { ul: [
            '**Offer anything for a review.** Google bans discounts, freebies and payment in exchange for a review, for changing one, or for taking one down.',
            '**Write your own,** or have family, staff or a marketing company do it. The ACCC says creating fake or misleading reviews, or arranging for others to, is against the law.',
            '**Tell people what to write,** or pressure them to do it while they are standing in front of you.',
            '**Hide genuine bad reviews** on your own website to make your rating look better than it is.',
          ] },
        ],
      },
      {
        h2: 'How to answer a bad review',
        body: [
          'Wait an hour, then reply once, calmly. You are writing for the next hundred people who read it, not for the person who wrote it.',
          { ol: [
            'Thank them and use their name.',
            'Say sorry for their experience if it is fair to.',
            'Give one factual sentence if something needs correcting. Never share private details.',
            'Offer to fix it, and give a way to reach you directly.',
          ] },
          { example: {
            title: 'Example reply',
            rows: [
              ['Reply', '"Hi Jo, sorry the job ran late on Tuesday. The part arrived after lunch and I should have called you sooner. Please ring me and I\'ll make it right. Dave"', ''],
            ],
          } },
          'If a review is fake or abusive, you can report it to Google from your profile. Google decides, and it does not remove reviews just because you disagree with them.',
        ],
      },
      {
        h2: 'Make it a habit',
        body: [
          'Pick one moment in your normal job when you always ask, such as handing over the invoice. Two reviews a month is 24 a year, and steady reviews look more believable than twenty in one weekend.',
        ],
      },
    ],
    checklist: [
      'Review link saved on your phone',
      'QR card on your counter, van or invoice',
      'You ask every customer, at the same point in the job',
      'Nothing offered in return',
      'Every bad review has one calm reply',
      'Your rating and a few real reviews are on your website',
    ],
    faq: [
      ['Can I give customers a discount for a Google review?', 'No. Google bans offering payment, discounts, or free goods or services in exchange for reviews, even honest ones.'],
      ['Can I ask friends and family for reviews?', 'Do not. Google treats reviews from family, staff and others with a connection to the business as a conflict of interest, and they can mislead customers.'],
      ['Can I delete a bad Google review?', 'You cannot delete it yourself. You can reply to it, and you can report it if it breaks Google\'s rules.'],
      ['Do customers need a Gmail account to leave a review?', 'They need to be signed in to a Google account, but it can be set up with any email address.'],
      ['How many reviews do I need?', 'There is no set number. Look at the businesses on the map for your main search and aim to be in the same range, with recent ones.'],
    ],
    related: ['guides/google-business-profile-setup', 'guides/local-google-searches-into-calls', 'guides/facebook-page-setup', 'guides/how-to-build-a-website'],
    sources: [
      ['Google: create a link or QR code to request reviews', 'https://support.google.com/business/answer/16816815'],
      ['Google: tips to get more reviews', 'https://support.google.com/business/answer/3474122'],
      ['Google: rules on fake and incentivised reviews', 'https://support.google.com/contributionpolicy/answer/7400114'],
      ['ACCC: online reviews for products and services', 'https://www.accc.gov.au/business/advertising-and-promotions/online-reviews-for-product-and-services'],
    ],
  },

  {
    slug: 'guides/choose-a-domain-name',
    short: 'Choose a domain name',
    title: 'How to Choose and Register a .com.au Domain | On The Edge',
    desc: 'How to choose a domain name for an Australian business: .com.au or .au, who can register one, what the name must match, and how to keep control of it.',
    h1: 'How to choose a domain name for your business',
    blurb: '.com.au or .au, who can have one, how to pick a name people remember, and how to never lose it.',
    published: PUBLISHED,
    intro: [
      'Your domain name is your address online, like yourbusiness.com.au. You can change your website, your designer and your hosting, and keep the same address for as long as you renew it.',
      'So the two things to get right are picking a name people can remember, and making sure it belongs to you.',
    ],
    sections: [
      {
        h2: 'Why it is worth having your own',
        body: [
          'An address like yourbusiness.com.au is easy to say over the phone and to paint on a van. It also gives you a matching email address. And because it is yours, you can move to another website company without losing it.',
        ],
      },
      {
        h2: '.com.au, .au or .com?',
        body: [
          { table: {
            head: ['Ending', 'Who can have it', 'Best for'],
            rows: [
              ['.com.au', 'Commercial businesses with an Australian presence, such as an ABN or ACN', 'Most Australian businesses. It is the one customers expect.'],
              ['.au', 'Anyone with an Australian presence, including citizens and permanent residents', 'A shorter address, or a second one that points to your .com.au'],
              ['.com', 'Anyone in the world', 'Businesses selling overseas, or when the .com.au is taken'],
            ],
          } },
          'If both are free, many businesses register the .com.au and the .au together and point one at the other.',
        ],
      },
      {
        h2: 'The .com.au rules in plain words',
        body: [
          'The .au rules are set by auDA, the body that runs .au. For a .com.au:',
          { ul: [
            'You need to be a commercial business with an Australian presence. For a sole trader, that means an ABN.',
            'The name has to connect to you. It can be your company, business or personal name, an acronym of it, your Australian trade mark, or a service or product you really offer.',
            'You can register it for one, two, three, four or five years at a time, and then renew it.',
          ] },
          'So a plumber called Dave Smith could register davesmithplumbing.com.au, or a name made from a service he offers.',
        ],
      },
      {
        h2: 'Pick a name people can remember',
        body: [
          { ul: [
            '**Say it out loud.** If you have to spell it over the phone, try again.',
            '**Keep it short.** Two or three words.',
            '**Skip hyphens and numbers.** Nobody knows whether to type "4" or "four".',
            '**Match your business name** where you can, so people who hear about you can guess it.',
            '**Be careful with suburb names.** They are great until you move or grow.',
            '**Check the Facebook name too,** so they can match.',
            '**Check nobody else is trading under it.** Search Google, the business names register and IP Australia\'s trade mark search.',
          ] },
          'Having keywords in your domain is not a trick that makes you rank. Pick a name you would be happy to see on a shirt.',
        ],
      },
      {
        h2: 'How to register it',
        body: [
          { ol: [
            'Search for the name with an auDA accredited registrar. auDA\'s website lists them.',
            'Create the account with your own email address and your own payment card.',
            'Enter your ABN and your legal details. They have to be correct, because they decide who holds the name.',
            'Say no to the extras you do not understand. You can add hosting or email later.',
            'Turn on auto-renew, and put the renewal date in your calendar as well.',
          ] },
        ],
      },
      {
        h2: 'Keep control of it',
        body: [
          'I check a lot of small business websites, and one of the saddest things I see is a good business whose old address has lapsed and now goes nowhere.',
          { ul: [
            'The account login and the registered name should be yours, not your web designer\'s.',
            'Use an email address you will still have in five years. Avoid one at the same domain, because if the domain lapses, so does the email.',
            'Be suspicious of letters and emails asking you to renew a domain with a company you have never heard of. Log in to your own registrar and check there.',
            'Already have one and not sure who holds it? Look it up with auDA\'s free .au WHOIS tool.',
          ] },
        ],
      },
    ],
    checklist: [
      'Easy to say and spell over the phone',
      'Connected to your business name or a service you offer',
      'Nobody else is trading under it',
      'Registered with your own ABN, email and card',
      'Auto-renew on, and the date in your calendar',
      'Login saved somewhere safe',
    ],
    faq: [
      ['Do I need an ABN to get a .com.au domain?', 'You need to be a commercial entity with an Australian presence. For a sole trader, that means an ABN. Companies can use their ACN.'],
      ['Should I get .com.au or .au?', 'Start with .com.au if you can, because it is what most Australian customers expect. Add the .au if it is free and point it to the same website.'],
      ['Can my web designer register my domain for me?', 'Yes, as long as it is registered to your business with your details and you have the login. Ask before you pay.'],
      ['What if the name I want is taken?', 'Try adding what you do or where you are, like smithplumbing or smithipswich. Avoid adding hyphens or odd spellings to get close to a name someone else is using.'],
      ['Does a domain come with email?', 'Usually not. Email at your own domain is a separate service, often sold by the same company.'],
    ],
    related: ['guides/how-to-build-a-website', 'guides/website-cost-australia', 'guides/website-subscription-or-one-off-payment', 'guides/google-business-profile-setup'],
    sources: [
      ['auDA: com.au domain names', 'https://www.auda.org.au/au-domain-names/the-different-au-domain-names/com-au-domain-names/'],
      ['auDA: .au licensing rules', 'https://www.auda.org.au/policy/au-domain-administration-rules-licensing'],
    ],
  },

  {
    slug: 'guides/lower-your-bounce-rate',
    short: 'Lower your bounce rate',
    title: 'What Is Bounce Rate and How to Lower It | On The Edge',
    desc: 'Bounce rate in plain words: what it means, why a high one is not always bad, and eight fixes that keep people on a small business website long enough to call.',
    h1: 'What is bounce rate, and how do you lower it?',
    blurb: 'What the number means, when to ignore it, and eight fixes that stop people leaving straight away.',
    published: PUBLISHED,
    intro: [
      'Bounce rate is the share of visits where someone lands on your website and leaves without doing anything else. If ten people visit and six leave from the page they landed on, that is a 60 per cent bounce rate.',
      'It is a clue, not a score. Here is how to read it, and what to change when people really are leaving too soon.',
    ],
    sections: [
      {
        h2: 'Different tools count it differently',
        body: [
          { ul: [
            '**Google Analytics** counts a visit as engaged if it lasts longer than 10 seconds, includes an action you marked as important, or opens two or more pages. Bounce rate is every visit that did none of those.',
            '**Simpler counters,** such as Vercel Web Analytics, count any visit that opens only one page, no matter how long the person stayed.',
          ] },
          'So the same website can show 40 per cent in one tool and 75 in another. Only compare a number with the same tool\'s number from last month.',
        ],
      },
      {
        h2: 'When a high bounce rate is fine',
        body: [
          'Say someone searches for your trade, opens your homepage, reads it for a minute and taps Call. You got the job. A simple counter still records that as a bounce, because they only opened one page.',
          'For a local service business, the numbers that matter are calls, texts, forms and bookings. If those are going up, do not lose sleep over bounce rate.',
        ],
      },
      {
        h2: 'When it is a problem',
        body: [
          'Look closer if people are leaving within a few seconds, if one page is far worse than the others, or if you are getting visits and no calls. That usually means one of three things: the page was slow, it was not what they expected, or they could not see what to do next.',
        ],
      },
      {
        h2: 'Eight ways to lower it',
        body: [
          { ol: [
            '**Say what you do and where, at the top.** People decide in seconds whether they are in the right place. "Dog grooming in Coomera" beats "Welcome".',
            '**Match the promise.** If your post or ad says "free quote", the page it opens should say "free quote" at the top. Send people to the page about that thing, not always to the homepage.',
            '**Make it load fast on a phone.** Google suggests the main part of a page should show within 2.5 seconds. Big photos are the usual cause, so shrink them first. You can test any page free with PageSpeed Insights.',
            '**Give one clear next step.** One main button, easy to see, repeated down the page. Five equal buttons is the same as none.',
            '**Show your prices, or how quotes work.** If people cannot find a price, some will go back to Google and find someone who shows one.',
            '**Prove you are real.** Your own photos, your Google rating, your suburb and your ABN, near the top.',
            '**Get rid of what annoys people.** Pop-ups, sound that plays by itself, tiny text, and banners that cover the page.',
            '**Offer somewhere to go next.** Link to the service, price list or guide that answers the next question.',
          ] },
        ],
      },
      {
        h2: 'Find the page that is losing people',
        body: [
          { ol: [
            'Open your analytics and sort your pages by visits.',
            'Look at the top three. Which one has the highest bounce rate?',
            'Open it on your own phone, the way a stranger would, and count to five. Do you know what to do next?',
            'Check where those visitors came from. If most came from one post or ad, read that post again and see if the page matches it.',
            'Change one thing, wait two weeks, and look again. If you change five things at once, you will not know which one worked.',
          ] },
          'Be careful with small numbers. With twenty visitors a week, one or two people change the percentage a lot.',
        ],
      },
    ],
    checklist: [
      'The first screen says what you do, where, and how to call',
      'The page matches the post, ad or search that sent people there',
      'It loads quickly on mobile data',
      'One main button, repeated',
      'Prices, or how quotes work, are easy to find',
      'No pop-ups covering the page on a phone',
      'You count calls and messages, not just visits',
    ],
    faq: [
      ['What is a good bounce rate?', 'There is no single good number. It depends on the tool, the type of page and where the visitors came from. Compare your own pages with each other, and this month with last month.'],
      ['Does bounce rate affect my Google ranking?', 'Do not chase it for that reason. The things that lower it, such as a fast page that answers what people searched for, are worth doing for your customers anyway.'],
      ['Why is my bounce rate 100 per cent?', 'Usually because there have been very few visits, the site only has one page, or the tracking code is missing from some pages.'],
      ['Is bounce rate the same as exit rate?', 'No. Exit rate is how often a page was the last one in a visit, even if the person looked at others first. Bounce rate is about visits that never got past the first page.'],
    ],
    related: ['guides/local-google-searches-into-calls', 'guides/website-features-for-tradies', 'guides/prices-and-service-areas', 'guides/how-to-build-a-website'],
    sources: [
      ['Google Analytics: engagement rate and bounce rate', 'https://support.google.com/analytics/answer/12195621'],
      ['Vercel: how bounce rate is calculated', 'https://vercel.com/docs/analytics'],
      ['web.dev: loading speed targets', 'https://web.dev/articles/vitals'],
    ],
  },
]
