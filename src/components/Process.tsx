import { motion } from 'motion/react'
import { steps } from '../data'

const EASE = [0.22, 1, 0.36, 1] as const

export default function Process() {
  return (
    <section className="section process" id="process" aria-labelledby="process-title">
      <div className="container">
        <div className="process-head">
          <div>
            <p className="label">(03) — How we work</p>
            <h2 className="section-title" id="process-title">
              From first spark
              <br />
              to final <em className="serif">pixel.</em>
            </h2>
          </div>
          <div className="process-intro">
            <p>
              A clear, collaborative process with no black boxes. You see the work early,
              shape it with us and watch it come alive as we build.
            </p>
            <span className="process-note">Typical project — 6 to 10 weeks</span>
          </div>
        </div>

        <div className="steps">
          {steps.map((step, index) => (
            <motion.article
              className="step"
              key={step.number}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.65, delay: index * 0.06, ease: EASE }}
            >
              <span className="step-number">{step.number}</span>
              <div className="step-main">
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
              <span className="step-meta">{step.meta}</span>
              <span className="step-dot" aria-hidden="true" />
            </motion.article>
          ))}
        </div>

        <motion.figure
          className="quote"
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <span className="quote-glyph" aria-hidden="true">
            “
          </span>
          <blockquote>
            OBLIQ didn’t just redesign our website. They changed how people
            <em className="serif"> feel </em>
            about our brand.
          </blockquote>
          <figcaption>
            <span className="quote-avatar" aria-hidden="true">
              MC
            </span>
            <span className="quote-person">
              <strong>Maya Chen</strong>
              <span>Founder, Lumen</span>
            </span>
          </figcaption>
          <span className="quote-tag">Brand · WebGL · Launch</span>
        </motion.figure>
      </div>
    </section>
  )
}
