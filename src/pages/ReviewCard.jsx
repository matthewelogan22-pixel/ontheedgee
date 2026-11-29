import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from '@formspree/react'
import qrcode from 'qrcode-generator'
import '../free-sample.css'

const PHONE = '+61468825328'
const PHONE_SHOWN = '0468 825 328'
const FORMSPREE = 'mgogwzrb'
const W = 1240 // A6 at 300 dpi
const H = 1748

const COLOURS = [
  { key: 'navy', name: 'Navy', bg: '#0a1f5c', ink: '#ffffff', accent: '#7fb0ff' },
  { key: 'black', name: 'Black', bg: '#101418', ink: '#ffffff', accent: '#ffd23f' },
  { key: 'green', name: 'Green', bg: '#0f3d2e', ink: '#ffffff', accent: '#9be7b4' },
  { key: 'red', name: 'Red', bg: '#8f1d14', ink: '#ffffff', accent: '#ffd9a8' },
  { key: 'white', name: 'White', bg: '#ffffff', ink: '#0b1220', accent: '#2563eb' },
]

// A Google review link is one of these. Anything else is refused, so the card can't point somewhere odd.
const GOOGLE_HOSTS = /^(g\.page|goo\.gl|maps\.app\.goo\.gl|search\.google\.com|(www\.)?google\.com(\.au)?|maps\.google\.com(\.au)?|business\.google\.com)$/i

function cleanLink(raw) {
  const t = raw.trim()
  if (!t) return { url: '', error: '' }
  let u
  try {
    u = new URL(/^https?:\/\//i.test(t) ? t : `https://${t}`)
  } catch {
    return { url: '', error: 'That does not look like a link. Paste the whole thing, starting with https.' }
  }
  if (!GOOGLE_HOSTS.test(u.hostname)) return { url: '', error: 'That is not a Google link. Your review link starts with g.page or google.com.' }
  u.protocol = 'https:'
  return { url: u.toString(), error: '' }
}

function wrap(ctx, text, maxWidth) {
  const words = text.split(/\s+/).filter(Boolean)
  const lines = []
  let cur = ''
  for (const w of words) {
    const next = cur ? `${cur} ${w}` : w
    if (ctx.measureText(next).width > maxWidth && cur) {
      lines.push(cur)
      cur = w
    } else cur = next
  }
  if (cur) lines.push(cur)
  return lines
}

function drawQr(ctx, url, x, y, size) {
  const qr = qrcode(0, 'M')
  qr.addData(url)
  qr.make()
  const n = qr.getModuleCount()
  const quiet = 4
  const cell = Math.floor(size / (n + quiet * 2))
  const real = cell * (n + quiet * 2)
  const ox = x + Math.round((size - real) / 2)
  const oy = y + Math.round((size - real) / 2)
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(ox, oy, real, real)
  ctx.fillStyle = '#000000'
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (qr.isDark(r, c)) ctx.fillRect(ox + (c + quiet) * cell, oy + (r + quiet) * cell, cell, cell)
}

function drawCard(canvas, { name, line, url, colour }) {
  const ctx = canvas.getContext('2d')
  const M = 110
  ctx.fillStyle = colour.bg
  ctx.fillRect(0, 0, W, H)
  ctx.textBaseline = 'top'
  ctx.fillStyle = colour.ink

  // business name
  let size = 92
  ctx.font = `900 ${size}px "Red Hat Display", system-ui, sans-serif`
  let nameLines = wrap(ctx, name || 'Your business name', W - M * 2)
  while (nameLines.length > 2 && size > 56) {
    size -= 6
    ctx.font = `900 ${size}px "Red Hat Display", system-ui, sans-serif`
    nameLines = wrap(ctx, name, W - M * 2)
  }
  let y = 120
  nameLines.slice(0, 3).forEach((l) => {
    ctx.fillText(l, M, y)
    y += size * 1.04
  })
  ctx.fillStyle = colour.accent
  ctx.fillRect(M, y + 22, 300, 14)
  y += 90

  // the ask
  ctx.fillStyle = colour.ink
  ctx.font = `900 124px "Red Hat Display", system-ui, sans-serif`
  ;['How did', 'we go?'].forEach((l) => {
    ctx.fillText(l, M, y)
    y += 124
  })
  y += 26
  ctx.font = `500 50px "Red Hat Text", system-ui, sans-serif`
  wrap(ctx, line || 'A quick Google review helps a small business a lot.', W - M * 2).slice(0, 3).forEach((l) => {
    ctx.fillText(l, M, y)
    y += 64
  })

  // the code
  const box = 620
  const by = H - box - 250
  const bx = (W - box) / 2
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(bx - 24, by - 24, box + 48, box + 48)
  if (url) drawQr(ctx, url, bx, by, box)
  else {
    ctx.fillStyle = '#c9d1dc'
    ctx.font = `700 44px "Red Hat Text", system-ui, sans-serif`
    ctx.textAlign = 'center'
    ctx.fillText('Your code appears here', W / 2, by + box / 2 - 22)
    ctx.textAlign = 'left'
  }
  ctx.fillStyle = colour.ink
  ctx.textAlign = 'center'
  ctx.font = `700 52px "Red Hat Text", system-ui, sans-serif`
  ctx.fillText('Point your phone camera at the code', W / 2, H - 196)
  ctx.font = `500 30px "Red Hat Text", system-ui, sans-serif`
  ctx.globalAlpha = 0.7
  ctx.fillText('Card made free at ontheedge.app', W / 2, H - 92)
  ctx.globalAlpha = 1
  ctx.textAlign = 'left'
}

function save(canvas, filename) {
  canvas.toBlob((blob) => {
    if (!blob) return
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = filename
    document.body.appendChild(a)
    a.click()
    a.remove()
    setTimeout(() => URL.revokeObjectURL(a.href), 2000)
  }, 'image/png')
}

function MobileForm() {
  const [state, submit] = useForm(FORMSPREE)
  if (state.succeeded) return <p className="fs-hero-done">Done. I&rsquo;ll text you in business hours.</p>
  return (
    <form className="fs-hero-form fa-form" onSubmit={submit}>
      <input type="hidden" name="_subject" value="Free sample request (review card page)" />
      <label htmlFor="rc-mobile">Your mobile number</label>
      <div className="row">
        <input id="rc-mobile" name="mobile" type="tel" inputMode="tel" autoComplete="tel" required pattern="[0-9 +()]{8,20}" placeholder="04xx xxx xxx" />
        <button type="submit" className="fs-btn" disabled={state.submitting}>Get my free sample</button>
      </div>
      <p className="small">I&rsquo;ll text you to ask your trade and suburb. Or text me on <a href={`sms:${PHONE}`}>{PHONE_SHOWN}</a>.</p>
    </form>
  )
}

export default function ReviewCard() {
  const [name, setName] = useState('')
  const [raw, setRaw] = useState('')
  const [line, setLine] = useState('')
  const [ck, setCk] = useState('navy')
  const [copied, setCopied] = useState(false)
  const [fonts, setFonts] = useState(false)
  const canvasRef = useRef(null)
  const { url, error } = useMemo(() => cleanLink(raw), [raw])
  const colour = COLOURS.find((c) => c.key === ck)
  const message = `Thanks for choosing ${name.trim() || '[your business]'}. If you have a minute, a quick Google review would mean a lot: ${url || '[your review link]'}`

  useEffect(() => {
    document.title = 'Free Google review QR card maker for your business | On The Edge'
    let meta = document.querySelector('meta[name="description"]')
    const prev = meta ? meta.getAttribute('content') : null
    if (!meta) {
      meta = document.createElement('meta')
      meta.setAttribute('name', 'description')
      document.head.appendChild(meta)
    }
    meta.setAttribute('content', 'Paste your Google review link and get a printable QR card for your counter, van or invoice, plus a text to send after each job. Free, no sign-up, nothing stored.')
    if (document.fonts && document.fonts.load) {
      Promise.all([document.fonts.load('900 92px "Red Hat Display"'), document.fonts.load('500 50px "Red Hat Text"'), document.fonts.load('700 52px "Red Hat Text"')]).then(() => setFonts(true), () => setFonts(true))
    }
    return () => {
      if (prev !== null) meta.setAttribute('content', prev)
    }
  }, [])

  useEffect(() => {
    if (canvasRef.current) drawCard(canvasRef.current, { name: name.trim(), line: line.trim(), url, colour })
  }, [name, line, url, colour, fonts])

  const slug = (name.trim() || 'review').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'review'
  const saveQr = () => {
    const c = document.createElement('canvas')
    c.width = 1200
    c.height = 1200
    const ctx = c.getContext('2d')
    ctx.fillStyle = '#fff'
    ctx.fillRect(0, 0, 1200, 1200)
    drawQr(ctx, url, 0, 0, 1200)
    save(c, `${slug}-google-review-qr.png`)
  }
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* the text is on screen to copy by hand */
    }
  }

  return (
    <div className="fs js fa rc">
      <header className="wrap rc-head">
        <div className="fs-top">
          <Link to="/" className="mark">On The Edge</Link>
          <nav aria-label="Page">
            <a href="#how">Find your link</a>
            <a href={`sms:${PHONE}`}>Text {PHONE_SHOWN}</a>
          </nav>
        </div>
        <h1 className="rc-h1">Google review card maker</h1>
        <p className="rc-lede">Paste your Google review link and get a card to print for your counter, van or invoice. Customers point their phone at it and land on your review box. Free, no sign-up, and nothing you type leaves your phone.</p>
      </header>

      <section className="wrap rc-tool">
        <div className="rc-form">
          <div className="f">
            <label htmlFor="rc-name">Business name</label>
            <input id="rc-name" value={name} maxLength={60} onChange={(e) => setName(e.target.value)} placeholder="Joe's Plumbing" autoComplete="organization" />
          </div>
          <div className="f">
            <label htmlFor="rc-link">Your Google review link</label>
            <input id="rc-link" value={raw} onChange={(e) => setRaw(e.target.value)} placeholder="https://g.page/r/.../review" inputMode="url" autoCapitalize="none" autoCorrect="off" spellCheck="false" aria-describedby="rc-link-help" />
            {error ? <p className="err" role="alert">{error}</p> : <p className="help" id="rc-link-help">Don&rsquo;t have it? <a href="#how">Here&rsquo;s where to find it</a> (one minute).</p>}
          </div>
          <div className="f">
            <label htmlFor="rc-line">Your own line (optional)</label>
            <input id="rc-line" value={line} maxLength={90} onChange={(e) => setLine(e.target.value)} placeholder="A quick Google review helps a small business a lot." />
          </div>
          <div className="f">
            <span className="lab" id="rc-col">Card colour</span>
            <div className="sw" role="group" aria-labelledby="rc-col">
              {COLOURS.map((c) => (
                <button key={c.key} type="button" aria-pressed={c.key === ck} onClick={() => setCk(c.key)} style={{ background: c.bg, color: c.ink }}>{c.name}</button>
              ))}
            </div>
          </div>
          <div className="act">
            <button type="button" className="fs-btn" disabled={!url} onClick={() => save(canvasRef.current, `${slug}-google-review-card.png`)}>Download the card</button>
            <button type="button" className="fs-btn rc-ghost" disabled={!url} onClick={saveQr}>Just the code</button>
          </div>
          {!url && <p className="help">Paste your review link to switch the buttons on.</p>}
          {url && <p className="help">Test it first: point your own phone at the code on screen. It should open your review box. The card prints at A6, and at A5 or A4 if you scale it up.</p>}

          <div className="msg">
            <p className="lab">A text to send after each job</p>
            <p className="body">{message}</p>
            <button type="button" className="fs-btn rc-ghost" onClick={copy}>{copied ? 'Copied' : 'Copy the text'}</button>
            <p className="help">Send it to every customer, the same way. Google does not allow offering a discount or a gift for a review, or asking only the happy ones.</p>
          </div>
        </div>
        <div className="rc-preview">
          <canvas ref={canvasRef} width={W} height={H} aria-label={`Preview of the review card${name ? ` for ${name}` : ''}`} role="img" />
        </div>
      </section>

      <section className="fs-section wrap" id="how">
        <h2 className="fa-h2">Where to find your review link</h2>
        <ol className="fa-steps">
          <li><span className="n">1</span><div><p className="t">Search your business name on Google</p><p className="d">Do it while signed in to the Google account that manages your Business Profile.</p></div></li>
          <li><span className="n">2</span><div><p className="t">Tap &ldquo;Ask for reviews&rdquo;</p><p className="d">It is in the row of buttons above your listing. On some phones it is called &ldquo;Get more reviews&rdquo;.</p></div></li>
          <li><span className="n">3</span><div><p className="t">Copy the link and paste it above</p><p className="d">It starts with g.page/r/ and ends with /review.</p></div></li>
        </ol>
        <p className="fa-note">No Business Profile yet, or you can&rsquo;t get into it? That is the thing to fix first. I set them up and sort out lost ones: Google Profile Fix, $350 once. Text {PHONE_SHOWN}.</p>
      </section>

      <section className="fs-contact" id="start">
        <div className="col">
          <p className="prompt">
            <span className="soft">Reviews bring people to your listing.</span>
            <span className="full">A website turns them into calls. See yours free.</span>
          </p>
          <MobileForm />
          <div className="rows">
            <div><span>What it is</span><span>A sample homepage for your business, texted to you. Pay nothing unless you want it.</span></div>
            <div><span>More</span><Link to="/free-sample">How the free sample works</Link></div>
          </div>
        </div>
      </section>

      <footer className="fs-footer wrap">
        <div className="legal">
          <span>Matthew Logan trading as On The Edge. ABN 30 257 537 267. Gold Coast, Queensland. Google is a trademark of Google LLC; this tool is not made or endorsed by Google.</span>
          <span><Link to="/privacy">Privacy</Link></span>
        </div>
        <p className="name" aria-hidden="true">On The Edge</p>
      </footer>
    </div>
  )
}
