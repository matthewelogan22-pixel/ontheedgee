// Every example site, by plan.
// Simple ones (Get Found): public/preview, pictures in public/img/samples.
const simple = (slug, trade, name, file = `sample-${slug}`) => ({ key: slug, trade, name, href: `/preview/${file}.html`, desk: `/img/samples/${slug}-desk.webp`, phone: `/img/samples/${slug}.webp` })

// The first six are the ones on the homepage.
export const SIMPLE = [
  simple('builder', 'Builder', 'Pelican Building'),
  simple('plumber', 'Plumber', 'Jacana Plumbing'),
  simple('painter', 'Painter', 'Pitta Painting'),
  simple('cleaner', 'Cleaner', 'Fairywren Cleaning'),
  simple('mobile-mechanic', 'Mobile mechanic', 'Spanner Mobile Mechanics'),
  simple('hair', 'Hair salon', 'Avocet Hair'),
  simple('electrician', 'Electrician', 'Figbird Electrical'),
  simple('landscaper', 'Landscaper', 'Ibis Gardens'),
  simple('roofer', 'Roofer', 'Fantail Roof Restorations'),
  simple('cafe', 'Cafe and bakery', 'Galah Bakery'),
  simple('aircon', 'Air con and solar', 'Swift Air'),
  simple('dog-groomer', 'Dog groomer', 'Salty Paws'),
  simple('concreter', 'Concreter', 'Wattlebird Concreting'),
  simple('workshop', 'Mechanic workshop', 'Kestrel Automotive'),
  simple('removalist', 'Removalist', 'Larkspur Removals'),
  simple('dentist', 'Dentist', 'Dotterel Dental'),
  simple('locksmith', 'Locksmith', 'Butcherbird Locksmiths'),
  simple('pest-control', 'Pest control', 'Pardalote Pest Control'),
  simple('driving-school', 'Driving school', 'Clear Road Driving'),
  simple('smash-repair', 'Smash repairs', 'Gannet Smash Repairs'),
  simple('clinic', 'Physio clinic', 'Egret Physio'),
  simple('pool-care', 'Pool care', 'Kingfisher Pool Care', 'showcase-pool-care'),
]
// The American copies are built from the Australian ones by tools/us-samples/build.mjs
const us = (slug, trade, name) => simple(`us-${slug}`, trade, name, `us-${slug}`)
export const US_SIMPLE = [
  us('dog-groomer', 'Dog groomer', 'Low Tide Dogs'),
  us('movers', 'Movers', 'Larkspur Moving'),
  us('roofer', 'Roofer', 'Fantail Roofing'),
  us('mobile-mechanic', 'Mobile mechanic', 'Wrenfield Mobile Mechanics'),
  us('pest-control', 'Pest control', 'Nuthatch Pest Control'),
  us('pool-service', 'Pool service', 'Kingfisher Pool Care'),
  us('concrete', 'Concrete', 'Bobolink Concrete'),
]
// Custom has no examples on purpose: every one is made from scratch (see FromScratch in PlanSamples.jsx).

// Animated ones (Stand Out): public/examples, copied in by tools/examples/import.mjs.
// verb goes on the board: 13 letters or fewer.
const site = (key, verb, trade, name) => ({ key, verb, trade, name, href: `/examples/${key}.html`, desk: cover(key, 'desk'), phone: cover(key, 'phone') })

export const EXAMPLES = [
  site('mechanic', 'fix cars', 'Mechanic', 'Kestrel Automotive'),
  site('panel', 'fix dents', 'Panel beater', 'Gannet Smash Repairs'),
  site('detailer', 'wash cars', 'Car detailer', 'Rosella Car Detailing'),
  site('pool', 'clean pools', 'Pool care', 'Grebe Pool Care'),
  site('hair', 'cut hair', 'Hairdresser', 'Avocet Hair'),
  site('electrician', 'wire houses', 'Electrician', 'Figbird Electrical'),
  site('restaurant', 'cook noodles', 'Restaurant', 'Brolga Noodle Bar'),
  site('landscaper', 'lay lawns', 'Landscaper', 'Ibis Gardens'),
  site('beauty', 'paint nails', 'Nail salon', 'Gouldian Nails'),
  site('builder', 'build houses', 'Builder', 'Pelican Building'),
  site('plumber', 'stop leaks', 'Plumber', 'Jacana Plumbing'),
  site('roofer', 'fix roofs', 'Roofer', 'Osprey Roofing'),
  site('cafe', 'pour coffee', 'Cafe', 'Galah Bakery'),
  site('concreter', 'pour concrete', 'Concreter', 'Curlew Concreting'),
  site('polished', 'polish floors', 'Polished concrete', 'Lapwing Polished Concrete'),
  site('welder', 'weld gates', 'Metal fabricator', 'Goshawk Steel'),
  site('barber', 'do fades', 'Barber', 'Currawong Barbers'),
  site('cleaner', 'clean houses', 'Cleaner', 'Fairywren Cleaning'),
  site('gym', 'lift things', 'Gym', 'Cassowary Gym'),
  site('painter', 'paint houses', 'Painter', 'Pitta Painting'),
  site('removalist', 'move people', 'Removalist', 'Heron Removals'),
  site('tattoo', 'ink people', 'Tattoo shop', 'Black Cockatoo Tattoo'),
  site('massage', 'undo knots', 'Massage', 'Whimbrel Massage'),
]

// The six on the homepage
export const WALL = ['builder', 'electrician', 'roofer', 'mechanic', 'restaurant', 'hair'].map((k) => EXAMPLES.find((s) => s.key === k))

export function cover(key, size) { return `/img/examples/${key}-${size}.webp` }
export const film = (key, size) => `/examples/previews/${key}-${size}.webm`

// Films play unless the visitor has motion switched off. "Play" on the board, or #motion in the address, turns them on;
// the choice is shared with the example sites through the same saved setting.
export function wantsStill() {
  if (location.hash.includes('motion')) return false
  let kept = null
  try { kept = localStorage.getItem('mo') } catch (e) { /* private window */ }
  if (navigator.webdriver || navigator.connection?.saveData) return true
  return matchMedia('(prefers-reduced-motion: reduce)').matches && kept !== 'on'
}
export function keepMotion() {
  try { localStorage.setItem('mo', 'on') } catch (e) { /* private window */ }
}
