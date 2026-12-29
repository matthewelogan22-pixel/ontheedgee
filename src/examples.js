// The eighteen example sites in public/examples (copied in by tools/examples/import.mjs).
// verb goes on the board: 13 letters or fewer.
const site = (key, verb, trade, name) => ({ key, verb, trade, name, href: `/examples/${key}.html` })

export const EXAMPLES = [
  site('mechanic', 'fix cars', 'Mechanic', 'Kestrel Automotive'),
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
  site('barber', 'do fades', 'Barber', 'Currawong Barbers'),
  site('cleaner', 'clean houses', 'Cleaner', 'Fairywren Cleaning'),
  site('gym', 'lift things', 'Gym', 'Cassowary Gym'),
  site('painter', 'paint houses', 'Painter', 'Pitta Painting'),
  site('removalist', 'move people', 'Removalist', 'Heron Removals'),
  site('tattoo', 'ink people', 'Tattoo shop', 'Black Cockatoo Tattoo'),
  site('massage', 'undo knots', 'Massage', 'Whimbrel Massage'),
]

// The eight on the homepage wall. The first two are the big ones.
export const WALL = ['electrician', 'roofer', 'mechanic', 'restaurant', 'hair', 'landscaper', 'plumber', 'beauty'].map((k) => EXAMPLES.find((s) => s.key === k))

export const cover = (key, size) => `/img/examples/${key}-${size}.webp`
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
