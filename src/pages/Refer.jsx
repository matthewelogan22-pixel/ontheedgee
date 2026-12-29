import { useEffect } from 'react'
import { Part, TextPage } from '../Chrome.jsx'

const PHONE = '+61468825328'
const JOIN_TEXT = "I'm in for the referral program. My name is "

const steps = [
  {
    title: 'Text me "I\'m in"',
    body: "I'll text back your own code (your first name and a number) and a couple of lines you can pass on.",
  },
  {
    title: 'Mention me to a business owner',
    body: 'With their OK, give them my number and your code, or text me their name, business and number.',
  },
  {
    title: 'They pay, you get paid',
    body: "$250 by bank transfer once they've made their second monthly payment, or paid in full.",
  },
]

const rules = [
  'Personal intros only. No bulk texts or emails, cold calls or posts in groups about me. Posting on your own socials is fine.',
  "Only pass on someone's details if they've said it's OK.",
  "Be upfront that you get a referral fee. Accountants and BAS agents need to tell their clients about it.",
  'If two people introduce the same business, the first intro counts.',
  "A business I've already texted or emailed in the last 60 days doesn't count, unless your intro is what gets them talking to me. I'll tell you straight away if that's the case.",
  "You can't refer your own business.",
  'If you run a business, I need your ABN. If you don\'t, you fill in the ATO "Statement by a supplier" form instead.',
  'I can change or end the program with 30 days\' notice. Anything you\'ve already earned still gets paid.',
]

export default function Refer() {
  useEffect(() => {
    document.title = 'Refer a tradie, get $250 | On The Edge'
  }, [])

  const joinHref = `sms:${PHONE}?&body=${encodeURIComponent(JOIN_TEXT)}`

  return (
    <TextPage
      title="Know a tradie without a website? Send them my way."
      lede={<>I build websites for small businesses. Introduce me to one that needs a site, and when they become a paying client I pay you <b>$250</b>. Every third one in a year earns you another $250 on top.</>}
      actions={<><a className="ch-btn" href={joinHref}>Text Matt to join</a><a className="ch-btn light" href={`tel:${PHONE}`}>Call 0468 825 328</a></>}
    >
      <Part title="How it works">
        <ol className="ch-steps">
          {steps.map((s, i) => (
            <li key={s.title}>
              <span className="n" aria-hidden="true">{i + 1}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Part>
      <Part title="What the business gets">
        <ul>
          <li><b>A free sample homepage</b> to look at before they decide anything.</li>
          <li><b>A free Google Business Profile setup</b> (normally $350) if they pick Own It. Get Found already includes it.</li>
          <li><b>Nothing to pay</b> until they've seen their site and they're happy with it.</li>
        </ul>
      </Part>
      <Part title="Who this suits">
        <p>
          Anyone who knows tradies: mates and family, other tradies, sign writers and wrap shops, workwear and uniform shops, trade printers and insurance brokers.
        </p>
      </Part>
      <Part title="The fine print">
        <ul>
          {rules.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </Part>
    </TextPage>
  )
}
