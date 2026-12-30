import { useEffect, useRef, useState } from 'react'
import { useForm } from '@formspree/react'
import { SiteFoot, SiteHead } from '../Chrome.jsx'
import DEMO from '../front-desk-demo.json'
import '../free-sample.css'
import '../receptionist.css'

// The demo is the real product. public/front-desk/receptionist.js and front-desk-demo.json are both written by
// services/receptionist/build-site-data.mjs in the outreach folder, so change them there and run it again.
const PHONE = '+61468825328'
const PHONE_SHOWN = '0468 825 328'
const EMAIL = 'ontheedgeai@ontheedgeau.com'
const FORMSPREE = 'mgogwzrb'
const TEXT_BODY = "Hi Matt, I'd like to know more about the receptionist. My business is "
const WIDGET = '/front-desk/receptionist.js'
const KEYS = Object.keys(DEMO)

const PLANS = [
  ['Website receptionist', '$199 once', 'Answers questions on your website, takes the job details and passes them to you. Nothing to pay each month and nothing to pay per chat.'],
  ['Phone receptionist', '$279 once', 'I write what it says, set it up with your prices and rules, and test it with you before it answers a customer. You also pay a phone service each month, direct to them. One Australian service I checked in December 2026 starts at $53.90 a month including GST, for 50 minutes of calls.'],
  ['Office Helper', '$349 once', 'The morning list, the follow-ups and the reminders, in your own Google account. You press one button and answer six questions while I’m on the phone. Nothing to pay each month.'],
]

const STEPS = [
  ['You tell me how you work', 'Your prices, hours, suburbs, what you don’t do, and the questions people always ask. One call is usually enough.'],
  ['You try it first', 'I send you a private link. Ask it anything a customer would. Nothing goes on your website until you’ve okayed every answer.'],
  ['It goes on', 'I put it on your website or connect it to your phone, then we send a test enquiry together and check it reaches you.'],
]

const FAQS = [
  ['Is it AI?', 'The website one isn’t. It works from the answers you approve, so it can’t make up a price. If it doesn’t know, it says so and takes a message. The phone one does use AI to understand what callers say, so it can get things wrong. That’s why we do a set of test calls together first.'],
  ['Does it book the job for me?', 'No. It takes the job, suburb, name, number and the time that suits, and tells the customer you’ll confirm. You stay in charge of your calendar and your prices.'],
  ['Will people know it isn’t a person?', 'Yes. Both of them say they’re automated at the start. The phone one also says the call is being turned into notes, asks if that’s OK, and offers a text instead.'],
  ['What if it’s an emergency?', 'It gives the safety advice you’ve approved, such as turning the water off at the meter, and tells them to ring you. If someone could be in danger, it says to call 000.'],
  ['Does it work on the website I already have?', 'Most websites let you add it. I check yours before you pay.'],
  ['Do I need the Office Helper if I use Xero or Tradify?', 'Maybe not. Those can already chase your invoices. Office Helper suits you if you run on texts, paper or a spreadsheet, and quotes slip because nobody follows them up.'],
  ['Does Office Helper message my customers by itself?', 'No. It writes the message and you press send. Quote follow-ups, reminders and review requests only go to people you’ve marked as OK to contact, and each one gives them a way to say no thanks.'],
  ['Is Office Helper hard to set up?', 'No. You need a computer and a Google account, and it takes about five minutes. You get your own copy of the sheet, press Start here and answer six questions, like your business name and how people pay you. An example email then lands in your inbox, so you can see it working before we hang up.'],
  ['Can you see my customers in Office Helper?', 'No. The sheet is yours, in your Google account, and I don’t have access unless you share it with me. It can write drafts and send email for you, but it can’t read your inbox.'],
  ['Will it bring me more work?', 'I can’t promise that. It answers the people who already found you, at times you can’t, and stops quotes and invoices being forgotten.'],
  ['Who is it not for?', 'Medical practices, or anywhere a caller might need a person straight away.'],
]

function smsHref(body) {
  return `sms:${PHONE}?&body=${encodeURIComponent(body)}`
}

function MobileForm({ id, subject, className }) {
  const [state, submit] = useForm(FORMSPREE)
  if (state.succeeded) return <p className="fs-hero-done">Done. I&rsquo;ll text you in business hours.</p>
  return (
    <form className={className} onSubmit={submit}>
      <input type="hidden" name="_subject" value={subject} />
      <label htmlFor={id}>Your mobile number</label>
      <div className="row">
        <input id={id} name="mobile" type="tel" inputMode="tel" autoComplete="tel" required pattern="[0-9 +()]{8,20}" placeholder="04xx xxx xxx" />
        <button type="submit" className="fs-btn" disabled={state.submitting}>Text me about it</button>
      </div>
      {state.errors && <p className="small" role="alert">That didn&rsquo;t send. Text me instead on <a href={smsHref(TEXT_BODY)}>{PHONE_SHOWN}</a>.</p>}
      <p className="small">I&rsquo;ll ask what you do and what people ask you most. Or text me on <a href={smsHref(TEXT_BODY)}>{PHONE_SHOWN}</a>.</p>
    </form>
  )
}

function loadWidget() {
  if (window.FrontDesk) return Promise.resolve()
  return new Promise((ok, no) => {
    const s = document.createElement('script')
    s.src = WIDGET
    s.onload = ok
    s.onerror = no
    document.head.appendChild(s)
  })
}

/** The real receptionist in preview mode: it answers, and sends nothing. */
function Desk({ biz, desk, onLead }) {
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    let live = true
    const box = desk.current
    loadWidget().then(() => {
      if (!live) return
      const el = document.createElement('div')
      el.className = 'fd'
      el.dataset.demo = 'preview'
      el.style.setProperty('--fd-accent', DEMO[biz].colour)
      const facts = document.createElement('script')
      facts.type = 'application/json'
      facts.textContent = JSON.stringify(DEMO[biz].profile)
      el.append(facts)
      box.replaceChildren(el)
      window.FrontDesk.mount(el)
    }).catch(() => live && setFailed(true))
    const lead = (e) => onLead(e.detail.text)
    box.addEventListener('fd:lead', lead)
    return () => { live = false; box.removeEventListener('fd:lead', lead) }
  }, [biz, desk, onLead])
  return (
    <>
      <div className="rc-desk" ref={desk} hidden={failed} />
      {failed && <p className="rc-failed">The demo didn&rsquo;t load. Refresh the page, or text me and I&rsquo;ll send you a link to it.</p>}
    </>
  )
}

// {-1} in a sample message is yesterday's date. The first render uses a fixed day so the server and the browser match.
const BUILT = Date.UTC(2026, 11, 30)
const fill = (text, today) => text.replace(/\{(-?\d+)\}/g, (_, n) => new Date(today + n * 864e5).toLocaleDateString('en-AU', { day: 'numeric', month: 'long', timeZone: 'UTC' }))

export default function Receptionist() {
  const [biz, setBiz] = useState(KEYS[0])
  const [yours, setYours] = useState(null)
  const [today, setToday] = useState(BUILT)
  const desk = useRef(null)
  const b = DEMO[biz]
  const { owner } = b.profile

  useEffect(() => {
    const d = new Date()
    setToday(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()))
    document.title = 'Website and phone receptionist for small business, from $199 | On The Edge'
    let meta = document.querySelector('meta[name="description"]')
    const prev = meta ? meta.getAttribute('content') : null
    if (!meta) {
      meta = document.createElement('meta')
      meta.setAttribute('name', 'description')
      document.head.appendChild(meta)
    }
    meta.setAttribute('content', 'A receptionist for your website or phone that answers from your own prices and hours, takes the job details and passes them to you. From $199 once. Try it on the page.')
    return () => {
      if (prev !== null) meta.setAttribute('content', prev)
    }
  }, [])

  const pick = (k) => { setBiz(k); setYours(null) }
  const ask = (q) => {
    const form = desk.current?.querySelector('.fd-form')
    if (!form) return
    form.querySelector('input').value = q
    form.requestSubmit()
    if (window.innerWidth < 900) desk.current.scrollIntoView({ block: 'center' })
  }

  return (
    <div className="fs fa rc">
      <SiteHead links={[['#try', 'Try it'], ['#phone', 'On the phone'], ['#office', 'Office Helper'], ['#price', 'Price'], ['#faq', 'Questions']]} cta={[smsHref(TEXT_BODY), 'Text me']} />

      <div className="fs-hero">
        <div className="wrap">
          <div className="fs-hero-copy">
            <h1 className="fs-h1"><span>It answers</span> <span>when you</span> <span>can&rsquo;t.</span></h1>
            <p>A receptionist for your website. It answers from your own prices and hours, takes the job details and passes them to you. $199 once, with nothing to pay each month.</p>
            <MobileForm id="rc-mobile-top" subject="Receptionist enquiry (receptionist page, top)" className="fs-hero-form" />
          </div>
          <div className="rc-try" id="try">
            <div className="rc-pick" role="group" aria-label="Pick an example business">
              {KEYS.map((k) => <button type="button" key={k} aria-pressed={k === biz} onClick={() => pick(k)}>{DEMO[k].tab}</button>)}
            </div>
            <Desk biz={biz} desk={desk} onLead={setYours} />
            <div className="rc-ask">
              <p>Tap one to ask it, or type your own</p>
              {b.ask.map((q) => <button type="button" key={q} onClick={() => ask(q)}>{q}</button>)}
            </div>
            <p className="rc-note">A made-up business with made-up prices. Nothing you type is sent anywhere.</p>
          </div>
        </div>
      </div>

      <section className="fs-section wrap rc-two" id="message">
        <div>
          <h2>You get one message with the whole job in it.</h2>
          <p className="fa-lede">What they need, where, who they are and when suits. Finish the chat above and yours shows up here. {owner} still confirms the time and the price.</p>
        </div>
        <div className="rc-msg" aria-live="polite">
          <p className="from">{yours ? 'From your chat, just now' : `Example message to ${owner}`}</p>
          <p className="body">{yours || b.lead}</p>
        </div>
      </section>

      <section className="fa-samples rc-phone" id="phone">
        <div className="wrap rc-two">
          <div>
            <h2>It can pick up your phone too.</h2>
            <p className="fa-lede">When you&rsquo;re on a job, your number passes the call to it. It takes the same details and you get them in writing. This is how it opens every call.</p>
            <blockquote>{b.greet}</blockquote>
          </div>
          <figure>
            <img src="/social/posting/8.jpg" width="640" height="640" loading="lazy" alt="A mechanic with both hands busy under a car on a hoist" />
            <figcaption>Stock photo, Pexels</figcaption>
          </figure>
        </div>
      </section>

      <section className="fs-section wrap" id="office">
        <h2>Then one short list each weekday morning.</h2>
        <p className="fa-lede">Office Helper reads one simple Google Sheet and emails you who&rsquo;s waiting, who hasn&rsquo;t paid and who&rsquo;s due back. The messages are already written. You check them and press send.</p>
        <div className="rc-office">
          <div className="rc-list">
            <p className="hello">{b.hello}</p>
            {b.list.map(([title, rows]) => (
              <div key={title}>
                <h3>{title}</h3>
                <ul>{rows.map(([name, text]) => <li key={name}><b>{name}</b><span>{text}</span></li>)}</ul>
              </div>
            ))}
          </div>
          <div className="rc-texts">
            <h3>Written and ready to send</h3>
            <ul>
              {b.texts.map(([name, text]) => (
                <li key={name}><p className="from">To {name}</p><p className="body">{fill(text, today)}</p></li>
              ))}
            </ul>
          </div>
        </div>
        <p className="fa-note">Example for the made-up {b.tab.toLowerCase()} above. Switch the business at the top and this changes too.</p>
      </section>

      <section className="fs-section wrap" id="price">
        <h2>Three fixed prices. Take one or all of them.</h2>
        <div className="fa-rows">
          {PLANS.map(([name, price, text]) => (
            <div className="row" key={name}>
              <h3>{name}</h3>
              <p className="price">{price}</p>
              <p className="text">{text}</p>
            </div>
          ))}
        </div>
        <p className="fa-note">Fixed prices. No GST is added, because On The Edge isn&rsquo;t registered for GST. The phone account and the Google account are in your name, so they stay yours. Want me to look after changes later? That&rsquo;s $49 a month, and it&rsquo;s optional.</p>
      </section>

      <section className="fs-section wrap">
        <h2>You try it before your customers do.</h2>
        <ol className="fa-steps">
          {STEPS.map(([t, d], n) => (
            <li key={t}>
              <span className="n">{n + 1}</span>
              <div>
                <p className="t">{t}</p>
                <p className="d">{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="fs-section fs-faq wrap" id="faq">
        <h2>Things people ask first</h2>
        <div>
          {FAQS.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p className="a">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="fs-contact" id="start">
        <div className="col">
          <p className="prompt">
            <span className="soft">Want one that knows your prices?</span>
            <span className="full">Put your mobile in and I&rsquo;ll text you.</span>
          </p>
          <MobileForm id="rc-mobile" subject="Receptionist enquiry (receptionist page)" className="fs-hero-form fa-form" />
          <div className="rows">
            <div>
              <span>Text or call</span>
              <a href={`tel:${PHONE}`}>{PHONE_SHOWN}</a>
            </div>
            <div>
              <span>Email</span>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </div>
            <div>
              <span>Based</span>
              <span>Gold Coast, Queensland. ABN 30 257 537 267</span>
            </div>
          </div>
        </div>
      </section>

      <SiteFoot smsBody={TEXT_BODY} />
    </div>
  )
}
