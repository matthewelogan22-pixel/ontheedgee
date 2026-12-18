// The two versions of the site: / is Australian (A$), /us is for everyone else in the world (US$).

// Every US price on the site, in US dollars. Change a number here, run
// `node tools/seo-pages/build.mjs`, and the page, its description and its no-JavaScript copy all follow.
export const US_PRICES = {
  setup: 299,
  monthly: 79,
  own: 999,
  ownMonthly: 29,
  profileFix: 350,
  quickFrom: 49,
  facebookTuneup: 149,
  rescue: 149,
  reviewEngine: 49,
  adPack: 249,
  adsKickstart: 399,
  adsCare: 249,
}

export const usd = (n) => `$${n.toLocaleString('en-US')}`

const KEY = 'ote-region'

export function chooseRegion(region) {
  try { localStorage.setItem(KEY, region) } catch (e) { /* storage blocked: the link still opens the right page */ }
}

// Sends a visitor outside Australia from / or /free-sample to /us, the US-dollar page for the rest of the world. It replaces the page, so Back still
// works. It leaves alone anyone who picked Australia, and search engine bots, which must see / as it is.
// The footer link to the Australian version is /?region=au, so it works with storage blocked and in a new tab.
// vite.config.js also puts this function's source in the <head> of those two pages, so it runs before anything
// is drawn. Keep it self-contained: nothing from outside the function.
export function sendToRegion(inHead) {
  var KEY = 'ote-region'
  var path = location.pathname.replace(/\/(index\.html)?$/, '') || '/'
  if (path !== '/' && path !== '/free-sample') return
  var store = null
  try { store = window.localStorage } catch (e) { /* blocked */ }
  if (/[?&]region=au\b/.test(location.search)) {
    try {
      store.setItem(KEY, 'au')
      history.replaceState(history.state, '', location.pathname + location.search.replace(/([?&])region=au&?/, '$1').replace(/[?&]$/, '') + location.hash)
    } catch (e) { /* cannot remember it, so leave the address as it is */ }
    return
  }
  try { if (store.getItem(KEY) === 'au') return } catch (e) { /* carry on */ }
  if (/bot|crawl|spider|slurp|lighthouse|mediapartners|facebookexternalhit|headless|preview/i.test(navigator.userAgent)) return
  var zone = ''
  try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone || '' } catch (e) { /* unknown */ }
  // Outside Australia (any known time zone that is not Australia/...) gets the US-dollar page, which is for everyone else in the world.
  if (!zone || /^(Australia\/|Antarctica\/|Etc\/|UTC$|GMT$)/.test(zone)) return
  // Visitor stats read the referrer on /us, so carry over where this person really came from.
  if (inHead) { try { sessionStorage.setItem('ote-ref', document.referrer) } catch (e) { /* stats only */ } }
  location.replace('/us' + location.search + location.hash)
}

// In the <head> of /us: put back the referrer saved above, once.
export function restoreReferrer() {
  try {
    var ref = sessionStorage.getItem('ote-ref')
    sessionStorage.removeItem('ote-ref')
    if (ref !== null) Object.defineProperty(document, 'referrer', { configurable: true, get: function () { return ref } })
  } catch (e) { /* stats only */ }
}
