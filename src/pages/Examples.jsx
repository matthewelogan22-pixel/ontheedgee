import { useEffect, useMemo, useRef, useState } from 'react'
import { SiteHead, SiteFoot } from '../Chrome.jsx'
import { FromScratch, PlanTop, Shot, Tile, useFilms } from '../PlanSamples.jsx'
import { EXAMPLES, SIMPLE, wantsStill } from '../examples.js'
import { AU, PHONE } from '../home-copy.js'
import { pricing } from '../plans.js'
import './examples.css'

// Every example site, sorted by what it costs (/examples). ?trade=plumber opens it on one trade.
const TRADES = [
  ['Air con and solar', 'aircon'],
  ['Barber or hairdresser', 'hair', 'barber'],
  ['Beauty, nails or tattoo', 'beauty', 'tattoo'],
  ['Builder', 'builder'],
  ['Cafe or restaurant', 'cafe', 'restaurant'],
  ['Car detailer', 'detailer'],
  ['Cleaner', 'cleaner'],
  ['Concreter', 'concreter', 'polished'],
  ['Dentist', 'dentist'],
  ['Dog groomer', 'dog-groomer'],
  ['Driving school', 'driving-school'],
  ['Electrician', 'electrician'],
  ['Gym', 'gym'],
  ['Landscaper', 'landscaper'],
  ['Locksmith', 'locksmith'],
  ['Massage or physio', 'massage', 'clinic'],
  ['Mechanic', 'mechanic', 'workshop', 'mobile-mechanic'],
  ['Painter', 'painter'],
  ['Panel beater or smash repairs', 'panel', 'smash-repair'],
  ['Pest control', 'pest-control'],
  ['Plumber', 'plumber'],
  ['Pool care', 'pool', 'pool-care'],
  ['Removalist', 'removalist'],
  ['Roofer', 'roofer'],
  ['Welder or metal fabricator', 'welder'],
]
const [found, stand, custom] = pricing('au').tiers
const CLIENT = AU.work.find((w) => w.key === 'gc-massage')
const TEXT = `sms:${PHONE}?&body=${encodeURIComponent("Hi Matt, I've been looking at your example sites. My business is ")}`
const byKey = (list, key) => list.find((s) => s.key === key)
const PLANS = [
  { id: 'simple', plan: found, see: `See ${SIMPLE.length} examples`, site: byKey(SIMPLE, 'builder') },
  { id: 'animated', plan: stand, see: `See ${EXAMPLES.length} examples`, site: byKey(EXAMPLES, 'builder'), moves: true },
  { id: 'custom', plan: custom, see: 'What you can ask for' },
]

export default function Examples() {
  const box = useRef(null)
  const [trade, setTrade] = useState('')
  const [here, setHere] = useState('')
  const [still, setStill] = useState(false)
  const [asked, setAsked] = useState(false)
  useFilms(box, asked)

  useEffect(() => {
    const want = new URLSearchParams(location.search).get('trade')
    const hit = want && TRADES.find((t) => t.slice(1).includes(want.toLowerCase()))
    if (hit) setTrade(hit[0])
    setStill(wantsStill())
    // Mark the plan you are looking at in the bar
    const parts = [...box.current.querySelectorAll('.ps[id]')]
    let asleep = true
    const mark = () => {
      asleep = true
      setHere(parts.filter((s) => s.getBoundingClientRect().top < innerHeight * 0.4).pop()?.id || '')
    }
    const onScroll = () => { if (asleep) { asleep = false; requestAnimationFrame(mark) } }
    mark()
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])

  const keys = useMemo(() => (trade ? TRADES.find((t) => t[0] === trade).slice(1) : null), [trade])
  const off = (s) => Boolean(keys) && !keys.includes(s.key)
  const choose = (name) => {
    setTrade(name)
    const q = name ? `?trade=${TRADES.find((t) => t[0] === name)[1]}` : ''
    history.replaceState(history.state, '', `${location.pathname}${q}`)
    requestAnimationFrame(() => document.getElementById('simple').scrollIntoView())
  }
  const wall = keys ? 'ps-wall' : 'ps-wall four'

  return (
    <div className="ch-page ex">
      <SiteHead links={[['/', 'Home'], ['/guides', 'Guides'], ['/#price', 'Pricing']]} />
      <div ref={box}>
        <div className="ch-hero">
          <div className="ch-wrap">
            <h1>See what each price gets you.</h1>
            <p className="lede">Every example site I have, sorted by price. Open any of them and have a play.</p>
            <ul className="ex-pick">
              {PLANS.map(({ id, plan, see, site, moves }) => (
                <li key={id}>
                  <a href={`#${id}`}>
                    {site ? <Shot site={site} moves={moves} lazy={false} /> : <span className="blank" aria-hidden="true">Your idea here</span>}
                    <span className="words">
                      <b>{plan.name}</b>
                      <span className="big">{plan.ways[0].big} <span>once</span></span>
                      <span className="or">{plan.from ? 'Fixed price in writing first' : `or ${plan.setup}, then ${plan.ways[1].big} a month`}</span>
                      <span className="n">{see}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="ex-trade on-phone"><div className="ch-wrap"><TradePick id="trade-phone" trade={trade} choose={choose} /></div></div>
        <div className="ex-bar">
          <div className="ch-wrap">
            <nav aria-label="Plans">
              {PLANS.map(({ id, plan }) => (
                <a key={id} href={`#${id}`} aria-current={here === id ? 'true' : undefined}><b>{plan.name}</b> <span>{plan.ways[0].big}</span></a>
              ))}
            </nav>
            <TradePick id="trade" trade={trade} choose={choose} />
          </div>
        </div>

        <main className="ch-wrap">
          <section className="ps" id="simple">
            <PlanTop plan={found} included="/#price" />
            <div className={wall}>
              {SIMPLE.map((s) => <Tile key={s.key} site={s} hidden={off(s)} />)}
              <None list={SIMPLE} off={off} plan={found} trade={trade} choose={choose} />
              <div className="ex-first">
                <p className="h">See yours before you pay.</p>
                <p>I build your homepage first, free, within two business days. If you do not like it, you owe nothing.</p>
                <a className="ch-btn" href="/free-sample">Get a free sample</a>
              </div>
            </div>
            <p className="ps-more"><span>Most of these also carry one working extra, such as a price calculator or a booking tool. Extras are on top of the plan, and you get that price in writing first. You buy your own web address on every plan, usually under $30 a year.</span></p>
          </section>

          <section className="ps" id="animated">
            <PlanTop plan={stand} included="/#price" />
            {still && !asked && EXAMPLES.some((s) => !off(s)) && <p className="ps-more"><span>Motion is switched off on this device, so these are standing still.</span><button type="button" className="ch-btn small" onClick={() => setAsked(true)}>Play the motion</button></p>}
            <div className="ps-wall">
              {EXAMPLES.map((s) => <Tile key={s.key} site={s} id={s.key} moves hidden={off(s)} />)}
              <None list={EXAMPLES} off={off} plan={stand} trade={trade} choose={choose} />
            </div>
          </section>

          <section className="ps" id="custom">
            <PlanTop plan={custom} included="/#price" />
            <FromScratch href={TEXT}>Text me what you want</FromScratch>
          </section>

          <section className="ex-client">
            <a className="ps-pic" href={CLIENT.href} tabIndex={-1} aria-hidden="true">
              <picture>
                <source media="(max-width: 760px)" srcSet="/img/work/gc-massage-phone.jpg" />
                <img src="/img/work/gc-massage-desk.jpg" alt="" loading="lazy" decoding="async" />
              </picture>
            </a>
            <div>
              <h2>And one for a real client.</h2>
              <p className="who">{CLIENT.name}<span>{CLIENT.kind}</span></p>
              <p>{CLIENT.text}</p>
              <a className="ch-btn" href={CLIENT.href}>{CLIENT.cta}</a>
            </div>
          </section>

          <section className="ex-end">
            <h2>Seen one you like?</h2>
            <p>Tell me which one and what you do. I will build your homepage first, free, so you can see yours before you pay anything.</p>
            <p className="go"><a className="ch-btn" href="/free-sample">Get a free sample</a><a href={TEXT}>Or text me</a></p>
          </section>
        </main>
      </div>
      <SiteFoot note="The Get Found and Stand Out examples are made-up businesses with stock photos and example prices. Prices here are in Australian dollars with no GST added. For US businesses the numbers are the same, in US dollars." />
      <div className="ex-mbar">
        <a className="main" href="/free-sample">Free sample</a>
        <a href={TEXT}>Text</a>
        <a href={`tel:${PHONE}`}>Call</a>
      </div>
    </div>
  )
}

function TradePick({ id, trade, choose }) {
  return (
    <label className="ex-pickt" htmlFor={id}>
      <span>Your trade</span>
      <select id={id} value={trade} onChange={(e) => choose(e.target.value)}>
        <option value="">Show every trade</option>
        {TRADES.map(([name]) => <option key={name}>{name}</option>)}
      </select>
    </label>
  )
}

// A trade that has no example on this plan yet
function None({ list, off, plan, trade, choose }) {
  if (!trade || list.some((s) => !off(s))) return null
  return (
    <p className="ex-none">
      I have not made a {plan.name} example for this trade yet. Yours would still be built around your own work.
      <button type="button" onClick={() => choose('')}>Show every trade</button>
    </p>
  )
}
