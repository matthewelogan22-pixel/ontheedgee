import './home-receptionist.css'

// Homepage section for the receptionist services (words in home-copy.js). The full page is /receptionist.
export default function HomeReceptionist({ copy }) {
  return (
    <section className="hm-desk" id="receptionist">
      <div className="hm-wrap">
        <div>
          <h2>{copy.title}</h2>
          <p className="intro">{copy.intro}</p>
          <a className="hm-btn" href="/receptionist">{copy.cta}</a>
          <figure>
            <img src="/social/posting/8.jpg" width="640" height="640" loading="lazy" alt="A mechanic with both hands busy under a car on a hoist" />
            <figcaption>Stock photo, Pexels</figcaption>
          </figure>
        </div>
        <ul>
          {copy.list.map((s) => (
            <li key={s.name}>
              <h3>{s.name}</h3>
              <p className="price">{s.price}</p>
              <p className="text">{s.text}</p>
              <a className="link" href={s.href}>{s.cta}</a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
