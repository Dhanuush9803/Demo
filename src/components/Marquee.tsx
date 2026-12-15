import { marqueeItems } from '../data'

function Asterisk() {
  return (
    <svg className="marquee-star" viewBox="0 0 40 40" aria-hidden="true">
      <path
        d="M20 3v34M3 20h34M8 8l24 24M32 8 8 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

export default function Marquee() {
  return (
    <section className="marquee" aria-label="What we do">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div className="marquee-group" key={copy} aria-hidden={copy === 1}>
            {marqueeItems.map((item) => (
              <span className="marquee-item" key={item}>
                <span className="marquee-label">{item}</span>
                <Asterisk />
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
