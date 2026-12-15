import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { services, type Service } from '../data'

const EASE = [0.22, 1, 0.36, 1] as const

function ServiceVisual({ type }: { type: Service['visual'] }) {
  if (type === 'motion') {
    return (
      <div className="sv sv-motion" aria-hidden="true">
        <div className="sv-orb sv-orb-a" />
        <div className="sv-orb sv-orb-b" />
        <div className="sv-orb sv-orb-c" />
        <div className="sv-ring sv-ring-a" />
        <div className="sv-ring sv-ring-b" />
        <span className="sv-tag">WebGL · 60 fps</span>
      </div>
    )
  }

  if (type === 'brand') {
    return (
      <div className="sv sv-brand" aria-hidden="true">
        <span className="sv-brand-mark">obliq°</span>
        <div className="sv-swatches">
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="sv-brand-sticker">
          <span>Bold</span>
          <span>Clear</span>
          <span>Alive</span>
        </div>
      </div>
    )
  }

  if (type === 'web') {
    return (
      <div className="sv sv-web" aria-hidden="true">
        <div className="sv-browser sv-browser-back">
          <div className="sv-browser-bar">
            <i />
            <i />
            <i />
          </div>
        </div>
        <div className="sv-browser sv-browser-front">
          <div className="sv-browser-bar">
            <i />
            <i />
            <i />
            <span>obliq.studio</span>
          </div>
          <div className="sv-browser-body">
            <div className="sv-browser-copy">
              <span className="sv-line sv-line-lg" />
              <span className="sv-line" />
              <span className="sv-pill" />
            </div>
            <div className="sv-browser-art">
              <span />
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="sv sv-code" aria-hidden="true">
      <div className="sv-code-window">
        <div className="sv-code-dots">
          <i />
          <i />
          <i />
          <span>shader.ts</span>
        </div>
        <pre>
          <code>
            <span className="c-violet">const</span> world = <span className="c-lime">new</span>{' '}
            <span className="c-blue">World</span>();{'\n'}
            world.<span className="c-lime">bend</span>(<span className="c-violet">reality</span>);{'\n'}
            world.<span className="c-lime">render</span>(<span className="c-violet">feeling</span>
            );
          </code>
        </pre>
      </div>
      <div className="sv-code-grid">
        {Array.from({ length: 16 }).map((_, index) => (
          <span key={index} />
        ))}
      </div>
    </div>
  )
}

export default function Services() {
  return (
    <section className="section services" id="services" aria-labelledby="services-title">
      <div className="container">
        <div className="services-head">
          <div>
            <p className="label">(02) — What we do</p>
            <h2 className="section-title" id="services-title">
              One studio,
              <br />
              every <em className="serif accent">dimension.</em>
            </h2>
          </div>
          <p className="services-lead">
            Most studios stop at the screen. We build the whole world around it — the idea,
            the look, the motion and the code that makes it run smoothly.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <motion.article
              className={`service-card is-${service.span}`}
              key={service.index}
              initial={{ opacity: 0, y: 48 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: (index % 2) * 0.1, ease: EASE }}
            >
              <div className="service-top">
                <span className="service-index">{service.index}</span>
                <span className="service-arrow" aria-hidden="true">
                  <ArrowUpRight size={18} />
                </span>
              </div>

              <ServiceVisual type={service.visual} />

              <div className="service-body">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul className="service-list" aria-label={`${service.title} services`}>
                  {service.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
