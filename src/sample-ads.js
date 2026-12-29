// The sample ads on /free-ad and the homepage. Every business here is made up. Files are in public/social/ads/:
// <id>.mp4 is the ad with sound, <id>-loop.mp4 the silent opening, <id>.jpg its first frame.
// The ads are made in shorts-studio/site-ads-2026-12-29 (README there), from licensed stock clips.
export const AD_POSTS = [
  { id: 'groomer', trade: 'Dog groomer', name: 'Galah Dog Grooming', colour: '#ff7a59', ink: '#14161c', secs: 15, say: 'Biscuit has some feedback about today.', head: 'Small dogs from $75', sub: 'We come to your place', button: 'Book now' },
  { id: 'mechanic', trade: 'Mobile mechanic', name: 'Currawong Mobile Mechanics', colour: '#ff6a13', ink: '#14161c', secs: 12, say: 'Broken down? Send me your suburb and what it’s doing.', head: 'The workshop comes to you', sub: 'Mobile mechanic', button: 'Send message' },
  { id: 'couch', trade: 'Couch cleaner', name: 'Lorikeet Couch Cleaning', colour: '#ffd23f', ink: '#14161c', secs: 14, say: 'It looked clean. Then we turned the machine on.', head: 'Three seater, $129', sub: 'We bring the machine to you', button: 'Get quote' },
  { id: 'barber', trade: 'Barber', name: 'Cockatoo Barbers', colour: '#e8b23a', ink: '#14161c', secs: 10, say: 'You’ve been saying “this weekend” for three weekends.', head: 'Walk in, $35', sub: 'No booking. About 20 minutes', button: 'Get directions' },
  { id: 'driving', trade: 'Driving school', name: 'Plover Driving School', colour: '#ffd400', ink: '#14161c', secs: 14, say: 'Your right foot has done enough. Ours can take over.', head: 'First lesson, $59', sub: 'Dual-control car', button: 'Send message' },
  { id: 'detailer', trade: 'Car detailer', name: 'Bowerbird Mobile Detailing', colour: '#0f7bff', ink: '#fff', secs: 14, say: 'Kids, dogs, chips from last summer. Inside and out while you’re at work.', head: 'Hatch, $189', sub: 'We come to you', button: 'Book now' },
]

export const AD_PICTURES = [
  { id: 'pizza', trade: 'Pizza shop', alt: 'Sample picture ad for a made-up pizza shop: Don’t turn the oven on. It’s 34 degrees. Ours is on already. Two large for $39.' },
  { id: 'dog', trade: 'Dog groomer', alt: 'Sample picture ad for a made-up dog groomer: the same small dog soaking wet at 2:00pm and fluffy at 3:15pm. Same dog.' },
  { id: 'couch', trade: 'Couch cleaner', alt: 'Sample picture ad for a made-up couch cleaner: brown water in the machine’s tank. This came out of a “clean” couch.' },
]

// The ads On The Edge made for itself, one per trade. Each one shows that trade's animated example site (key in examples.js).
// Files: trade-<id>.mp4, trade-<id>-loop.mp4 and trade-<id>.jpg. Made in shorts-studio/ote-trade-ads-2026-12-29.
export const AD_TRADES = [
  { id: 'plumber', trade: 'Plumbers', secs: 15 },
  { id: 'electrician', trade: 'Electricians', secs: 14 },
  { id: 'builder', trade: 'Builders', secs: 14 },
  { id: 'concreter', trade: 'Concreters', secs: 15 },
  { id: 'cleaner', trade: 'Cleaners', secs: 15 },
  { id: 'mechanic', trade: 'Mechanics', secs: 15 },
  { id: 'hair', trade: 'Hairdressers', secs: 16 },
  { id: 'cafe', trade: 'Cafes', secs: 15 },
  { id: 'roofer', trade: 'Roofers', secs: 14 },
  { id: 'painter', trade: 'Painters', secs: 15 },
  { id: 'landscaper', trade: 'Landscapers', secs: 16 },
  { id: 'removalist', trade: 'Removalists', secs: 15 },
]
