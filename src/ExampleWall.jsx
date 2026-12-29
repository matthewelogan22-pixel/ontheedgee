import { useRef } from 'react'
import { EXAMPLES, WALL } from './examples.js'
import { PlanTop, Tile, useFilms } from './PlanSamples.jsx'

// The examples on the homepage: each plan, what it costs, and six of the sites it buys. The full list is at /examples.
export default function ExampleWall({ examples, tiers }) {
  const box = useRef(null)
  useFilms(box)
  const [found, stand, custom] = tiers
  const rest = examples.simple.slice(6)
  return (
    <div ref={box}>
      <div className="ps" id="simple">
        <PlanTop plan={found} />
        <div className="ps-wall rail">{examples.simple.slice(0, 6).map((s) => <Tile key={s.key} site={s} />)}</div>
        {rest.length > 1
          ? <p className="ps-more"><a className="hm-btn dark" href="/examples#simple">See all {examples.simple.length} {found.name} examples</a></p>
          : <p className="ps-more"><span>One more: {rest.map((s) => <a key={s.key} href={s.href}>{s.trade.toLowerCase()}</a>)}</span></p>}
      </div>
      <div className="ps" id="animated">
        <PlanTop plan={stand} />
        <div className="ps-wall rail">{WALL.map((s) => <Tile key={s.key} site={s} moves />)}</div>
        <p className="ps-more"><a className="hm-btn dark" href="/examples#animated">See all {EXAMPLES.length} {stand.name} examples</a></p>
      </div>
      <div className="ps" id="custom">
        <PlanTop plan={custom} />
        <div className="ps-wall two">{examples.custom.map((s) => <Tile key={s.key} site={s} />)}</div>
        <p className="ps-more"><span>Both are my own online shops, open for orders. Want something else? <a href="#contact">Tell me what you want</a></span></p>
      </div>
    </div>
  )
}
