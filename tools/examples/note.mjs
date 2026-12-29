// Puts two things on every sample site, so someone who likes one can reach Matt from it:
//   1. a line at the very bottom with the plan, its price and Matt's number
//   2. a small box when they tap Call, Text or Email. The numbers on the samples are made up and ring nowhere.
//
//   node tools/examples/note.mjs     updates the simple samples in public/preview (safe to run again)
//
// import.mjs uses addNote() for the animated examples, trades.mjs for the simple trade samples, and
// us-samples/build.mjs for the American copies.
// Prices come from src/plans.js, so run all three after changing a price there.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { pricing } from '../../src/plans.js'

const START = '<!-- sample note: start (tools/examples/note.mjs) -->'
const END = '<!-- sample note: end -->'
export const SIMPLE = ['sample-concreter', 'sample-dog-groomer', 'sample-driving-school', 'sample-mobile-mechanic', 'sample-pest-control', 'sample-removalist', 'sample-roofer', 'showcase-pool-care']

export const BAR_ROOM = ['sample-concreter', 'sample-mobile-mechanic', 'sample-removalist', 'showcase-pool-care']

export const stripNote = (html) => {
  const a = html.indexOf(START)
  return a < 0 ? html : html.slice(0, a) + html.slice(html.indexOf(END) + END.length).replace(/^\r?\n/, '')
}

// barRoom: true when the page's footer, not its body, leaves the space for the phone's Call bar. The line then needs its own.
// extra: a tool on this sample that a plain site doesn't include, such as 'price calculator' or 'price calculator and missed-call text'.
// meeting: for the copies Matt opens on his laptop in front of someone. No price, because he says that himself.
export function addNote(source, { plan, region = 'au', barRoom = false, extra = '', meeting = false }) {
  const html = stripNote(source)
  const at = html.lastIndexOf('</body>')
  if (at < 0) throw new Error('no </body> to put the sample note before')
  const us = region === 'us'
  const price = (name) => {
    const t = pricing(region).tiers.find((x) => x.name === name)
    return `${t.per.match(/\$[\d,]+/)[0]} when it goes live, then ${t.figure} a month`
  }
  const other = plan === 'Stand Out' ? `A simple one is ${price('Get Found')}.` : `An animated one is ${price('Stand Out')}.`
  const money = us ? ' Prices are in US dollars.' : ''
  const tel = '+61468825328', shown = us ? '+61 468 825 328' : '0468 825 328'
  const prices = us ? 'https://ontheedge.app/us#price' : 'https://ontheedge.app/#price'
  const text = `sms:${tel}?&amp;body=${encodeURIComponent('Hi Matt, I was looking at one of your sample websites. My business is: ')}`

  const early = 'You see your own homepage before you pay anything.'
  const two = extra.includes(' and ')
  const tool = extra ? ` The ${extra} on it ${two ? 'are extras' : 'is an extra'}, and you get the price in writing before I start.` : ''
  const line = meeting
    ? `<p><b>This is a sample, and the business is made up.</b>${tool} ${early}</p>`
    : `<p><b>This is a ${plan} sample, and the business is made up.</b> One like it is ${price(plan)}.${tool} ${early}${money}</p><span><a href="tel:${tel}">Call Matt</a><a href="${text}">Text</a><a href="${prices}">All prices</a></span>`
  const boxText = meeting ? `<p>${early}</p>` : `<p>I&rsquo;m Matt Logan, a web designer on the Gold Coast, and I built it. One like it is ${price(plan)}. ${other}${money}</p><p>${early}</p>`
  const boxLinks = meeting ? '' : `<a class="main" href="tel:${tel}">Call ${us ? 'Matt' : shown}</a><a href="${text}">Text me</a>`

  const note = `${START}
<style>
.ote-line{all:initial;display:block;box-sizing:border-box;position:relative;z-index:1;width:100%;background:#15181c;color:#e9ebee;font:400 16px/1.55 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;padding:26px 22px 28px}
.ote-line div{max-width:1100px;margin:0 auto;display:flex;flex-wrap:wrap;gap:16px 40px;align-items:center;justify-content:space-between}
.ote-line p{all:unset;display:block;flex:1 1 420px;max-width:62ch}
.ote-line b{font-weight:650;color:#fff}
.ote-line span{display:flex;flex-wrap:wrap;gap:10px}
.ote-line a{all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;min-height:46px;padding:0 18px;border-radius:8px;border:1px solid #59616b;color:#fff;font-weight:600;white-space:nowrap}
.ote-line a:first-child{background:#fff;color:#15181c;border-color:#fff}
.ote-line a:hover{border-color:#fff}
.ote-line a:focus-visible{outline:3px solid #8ab8ff;outline-offset:2px}
${barRoom ? '@media (max-width:760px){.ote-line{padding-bottom:calc(104px + env(safe-area-inset-bottom,0px))}}\n' : ''}@media print{.ote-line{display:none}}
</style>
<aside class="ote-line" aria-label="About this sample site"><div>${line}</div></aside>
<script>
(function () {
  // Only the made-up numbers and address are caught. Matt's own links, and anything else on the page, work as normal.
  var FAKE = /^(tel|sms|mailto):(\\+?61491570|0491570|\\+?1\\d{3}555|\\d{3}555|[^?]*@example\\.com)/i, box, last;
  if (!window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal || !document.body.attachShadow) return;
  function make() {
    var host = document.createElement('div'); host.className = 'ote-box'; document.body.appendChild(host);
    var root = host.attachShadow({ mode: 'open' });
    root.innerHTML = '<style>:host{all:initial}dialog{box-sizing:border-box;width:min(440px,calc(100vw - 32px));max-height:calc(100dvh - 32px);overflow:auto;margin:auto;border:0;border-radius:14px;padding:26px 24px 22px;background:#fff;color:#15181c;font:400 17px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;box-shadow:0 24px 70px rgba(0,0,0,.35)}dialog::backdrop{background:rgba(12,14,17,.62)}h2{margin:0 0 8px;font-size:23px;line-height:1.2;font-weight:700;letter-spacing:-.01em}p{margin:0 0 12px}.row{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:18px 0 0}a.main{grid-column:1/-1}a,button{box-sizing:border-box;display:flex;align-items:center;justify-content:center;min-height:50px;padding:0 12px;border-radius:9px;border:1.5px solid #15181c;background:#fff;color:#15181c;font:inherit;font-weight:650;text-decoration:none;cursor:pointer;width:100%}.main{background:#15181c;color:#fff}.quiet{border-color:#b9c0c8;font-weight:600}a:focus-visible,button:focus-visible{outline:3px solid #2f7de1;outline-offset:2px}</style>'
      + '<dialog aria-labelledby="t"><h2 id="t">This is a sample site</h2><p id="what"></p>${boxText}<div class="row">${boxLinks}<button class="quiet" type="button">Keep looking</button></div></dialog>';
    var d = root.querySelector('dialog');
    root.querySelector('button').addEventListener('click', function () { d.close(); });
    d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
    d.addEventListener('close', function () { if (last && last.focus) last.focus({ preventScroll: true }); });
    return { d: d, what: root.getElementById('what') };
  }
  // The page's own code can call this too, for buttons that open a message without a link.
  window.oteSample = function (kind, from) {
    box = box || make(); last = from || document.activeElement;
    box.what.textContent = 'The business and its contact details are made up. On your site, this button would ' + (kind === 'tel' ? 'ring your phone.' : kind === 'sms' ? 'text your phone.' : 'send you an email.');
    if (!box.d.open) box.d.showModal();
  };
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]'), m = a && FAKE.exec(a.getAttribute('href').replace(/[\\s()-]/g, ''));
    if (!m) return;
    e.preventDefault(); window.oteSample(m[1].toLowerCase(), a);
  }, true);
})();
</script>
${END}
`
  const eol = html.includes('\r\n') ? '\r\n' : '\n'
  return html.slice(0, at) + note.replace(/\n/g, eol) + html.slice(at)
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  for (const name of SIMPLE) {
    const file = `public/preview/${name}.html`
    if (!existsSync(file)) throw new Error(`missing ${file}`)
    const before = readFileSync(file, 'utf8')
    const after = addNote(before, { plan: 'Get Found', barRoom: BAR_ROOM.includes(name) })
    if (after !== before) writeFileSync(file, after)
    console.log(`${name}: ${after === before ? 'already up to date' : 'note added'}`)
  }
}
