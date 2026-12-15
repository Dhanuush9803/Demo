import { motion } from 'motion/react'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import Magnetic from './Magnetic'
import { scrollToSection, scrollToTop } from '../lib/smoothScroll'

const EASE = [0.22, 1, 0.36, 1] as const

const stats = [
  { value: '40+', label: 'Projects shipped' },
  { value: '12', label: 'Industry awards' },
  { value: '96%', label: 'Clients who return' },
  { value: '08', label: 'Years of play' },
]

const footerLinks = [
  { label: 'Work', href: '#work' },
  { label: 'Studio', href: '#studio' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Play lab', href: '#lab' },
]

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-glow" aria-hidden="true" />

      <div className="container">
        <div className="footer-top">
          <div className="footer-copy">
            <p className="label">(05) — Start something</p>
            <motion.h2
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.85, ease: EASE }}
            >
              Have a bold idea?
              <br />
              Let’s give it <em className="serif accent">depth.</em>
            </motion.h2>
            <p className="footer-lead">
              Tell us what you are imagining. We reply to every serious message within two
              working days.
            </p>
          </div>

          <div className="footer-cta-wrap">
            <Magnetic strength={0.4}>
              <a
                href="mailto:hello@obliq.studio?subject=Project%20enquiry"
                className="cta-circle"
                data-cursor=""
                data-cursor-variant="hover"
                aria-label="Start a project — email hello@obliq.studio"
              >
                <span className="cta-circle-text">
                  Start a
                  <br />
                  project
                </span>
                <span className="cta-circle-icon">
                  <ArrowUpRight size={26} />
                </span>
              </a>
            </Magnetic>
            <a
              href="mailto:hello@obliq.studio"
              className="footer-mail"
              data-cursor=""
              data-cursor-variant="hover"
            >
              hello@obliq.studio
            </a>
            <span className="footer-avail">
              <span className="status-dot" />
              Booking new projects for Q1 2027
            </span>
          </div>
        </div>

        <div className="footer-stats">
          {stats.map((stat, index) => (
            <motion.div
              className="footer-stat"
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: index * 0.06, ease: EASE }}
            >
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </motion.div>
          ))}
        </div>

        <div className="footer-bottom">
          <a
            href="#top"
            className="logo footer-logo"
            onClick={(event) => {
              event.preventDefault()
              scrollToTop()
            }}
            aria-label="OBLIQ — back to top"
          >
            <span className="logo-mark" aria-hidden="true">
              <span />
            </span>
            <span className="logo-type">
              obliq<span className="logo-degree">°</span>
            </span>
          </a>

          <p className="footer-copyright">© 2026 OBLIQ Studio. Made with intent.</p>

          <nav className="footer-nav" aria-label="Footer">
            {footerLinks.map((link) => (
              <button key={link.href} type="button" onClick={() => scrollToSection(link.href)}>
                {link.label}
              </button>
            ))}
            <button
              type="button"
              className="footer-top-btn"
              onClick={scrollToTop}
              data-cursor=""
              data-cursor-variant="hover"
            >
              Back to top
              <ArrowUp size={14} />
            </button>
          </nav>
        </div>
      </div>

      <div className="footer-giant" aria-hidden="true">
        OBLIQ°
      </div>
    </footer>
  )
}
