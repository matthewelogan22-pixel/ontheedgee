import { useState } from 'react'
import { AdOne } from './SampleAds.jsx'
import './posting.css'

// The posting offer on /free-ad: an example month you can tap through, the real numbers from my own page, then the price.
// The photos are stock (Pexels) and the captions are written for a made-up workshop, and the page says so.
const FEED = 'Facebook and Instagram'
const POSTS = [
  [4, 'First job back for the year. Brakes were grinding, so it’s new discs and pads. In at eight, gone by lunch.'],
  [6, 'Up on the hoist for a full service. If your rego is due this month, book early. January fills up.'],
  [8, 'Timing belts wear out with age as well as kilometres. Not sure when yours was done? Send us your rego and we’ll look up when it’s due.', true],
  [11, 'Car pulling to one side when you brake? It’s often a sticking caliper. Get it looked at before it chews out a disc.'],
  [13, 'Buying a second-hand car? Bring it past before you pay. We’ll put it up on the hoist and show you what we find.'],
  [15, 'Hot weather is hard on batteries. We can test yours while you wait.', true],
  [18, 'Tyres wearing on one edge? That’s usually the alignment. Have a look at yours next time you fill up.'],
  [20, 'Found the rattle. A loose exhaust hanger, ten minutes to fix. It’s not always a big bill.'],
  [22, 'Squealing when you start the car? Often it’s the drive belt. It’s quick to check, so drop in.', true],
  [25, 'Engine out for a rebuild. We’ll post it again when it’s back in.'],
  [27, 'New battery in, terminals cleaned, back on the road the same morning.'],
  [29, 'We check the parts you can’t see, and we’ll send you a photo of anything we find before you say yes to the work.', true],
]
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
const dayName = (d) => DAYS[(d + 3) % 7] // 1 January 2027 is a Friday

function Calendar({ on, pick }) {
  return (
    <div className="po-cal">
      <h3>January 2027</h3>
      <div className="days" aria-hidden="true">{DAYS.map((d) => <span key={d}>{d.slice(0, 3)}</span>)}</div>
      <ol>
        {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => {
          const n = POSTS.findIndex(([day]) => day === d)
          return (
            <li key={d} className={n < 0 ? undefined : POSTS[n][2] ? 'has google' : 'has'}>
              {n < 0
                ? <span>{d}</span>
                : (
                  <button type="button" aria-pressed={on === n} onClick={() => pick(n)} aria-label={`${dayName(d)} ${d} January, ${POSTS[n][2] ? 'Google' : FEED}. Read this post`}>
                    <img src={`/social/posting/${n + 1}-s.jpg`} width="240" height="240" alt="" loading="lazy" decoding="async" />
                    <span>{d}</span>
                  </button>
                )}
            </li>
          )
        })}
      </ol>
      <p className="key"><span>8 on {FEED}</span><span className="google">4 on your Google profile</span></p>
    </div>
  )
}

export default function Posting({ smsHref }) {
  const [on, setOn] = useState(0)
  const [day, words, google] = POSTS[on]
  return (
    <section className="po" id="posting">
      <div className="wrap">
        <h2>Your job photos, posted for you.</h2>
        <p className="fa-lede">
          Send me photos of the jobs you finish. I write the words, you okay every post, and it goes up. People look at your page before they ring, so it should look like you&rsquo;re busy.
        </p>
        <div className="po-month">
          <Calendar on={on} pick={setOn} />
          <figure className="po-post" aria-live="polite">
            <div className="who">
              <b>Your business name</b>
              <span>{dayName(day)} {day} January, on {google ? 'Google' : FEED}</span>
            </div>
            <p className="words">{words}</p>
            <img src={`/social/posting/${on + 1}.jpg`} width="640" height="640" alt="" loading="lazy" decoding="async" />
          </figure>
        </div>
        <p className="fa-note">An example month for a made-up workshop, with stock photos. Tap a day to read its post. Yours uses your own photos only.</p>

        <div className="po-proof">
          <div>
            <h3>I started a Facebook page about old dogs. In Christmas week it got 11.5K views.</h3>
            <img className="shot" src="/social/posting/views.png" width="1245" height="970" alt="Facebook’s own screen for 22 to 28 December 2026: 11.5K views, up 462.7%, with a line chart of views for each day" loading="lazy" decoding="async" />
            <p>That&rsquo;s Facebook&rsquo;s own screen for 22 to 28 December 2026. It&rsquo;s my own dog shop&rsquo;s page, started from nothing on 16 December, with 46 posts in its first 13 days and no paid ads.</p>
            <p>Your plan is 12 posts a month, so your numbers will be different, and views aren&rsquo;t customers. What I can promise is that your page won&rsquo;t sit empty.</p>
          </div>
          <AdOne id="posting" secs={20} label="The ad for this service" />
        </div>

        <div className="po-how">
          <div><h3>You send the photos</h3><p>Eight to twelve a month, by WhatsApp or a shared folder. Phone photos are fine.</p></div>
          <div><h3>You okay every post</h3><p>I send you the whole month first. Nothing goes up until you say yes, and I can change anything.</p></div>
          <div><h3>You keep your password</h3><p>You connect your page with a link and can switch it off whenever you like. I never ask for your login.</p></div>
        </div>

        <div className="fa-rows">
          <div className="row">
            <h3>With a website plan</h3>
            <p className="price">$99 a month</p>
            <p className="text">Twelve posts a month and a short report on how they went. Month to month.</p>
          </div>
          <div className="row">
            <h3>On its own</h3>
            <p className="price">$179 a month</p>
            <p className="text">The same twelve posts and report if your website is with someone else, or you don&rsquo;t have one.</p>
          </div>
        </div>
        <div className="po-go">
          <a className="fs-btn" href={smsHref('Hi Matt, can you post my job photos for me? My business is ')}>Text me about posting</a>
          <p>Ads, filming and answering your comments aren&rsquo;t part of it. No GST is added.</p>
        </div>
      </div>
    </section>
  )
}
