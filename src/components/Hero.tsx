import { motion, useReducedMotion } from 'motion/react'
import { ArrowDown, ArrowDownRight, MousePointer2, Play } from 'lucide-react'
import CanvasBoundary from './CanvasBoundary'
import HeroScene from '../three/HeroScene'
import { scrollToSection } from '../lib/smoothScroll'

const EASE = [0.22, 1, 0.36, 1] as const
const TITLE_LINES = ['Ideas with', 'another']

function SparkMark() {
  return (
    <svg className="title-mark" viewBox="0 0 100 100" aria-hidden="true">
      <path
        d="M50 6v88M6 50h88M19 19l62 62M81 19 19 81"
        fill="none"
        stroke="currentColor"
        strokeWidth="9"
        strokeLinecap="round"
      />
    </svg>
  )
}

export default function Hero() {
  const reduce = useReducedMotion()

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />

      <div className="container hero-container">
        <div className="hero-copy">
          <motion.div
            className="hero-eyebrow"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <span className="status-pill">
              <span className="status-dot" />
              Available for Q1 2027
            </span>
            <span className="eyebrow-text">Independent creative studio — London · Worldwide</span>
          </motion.div>

          <h1 className="hero-title" id="hero-title">
            {TITLE_LINES.map((line, index) => (
              <span className="title-line" key={line}>
                <motion.span
                  className="title-inner"
                  initial={reduce ? false : { y: '112%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 1, delay: 0.08 + index * 0.1, ease: EASE }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
            <span className="title-line">
              <motion.span
                className="title-inner title-inner-accent"
                initial={reduce ? false : { y: '112%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1.05, delay: 0.28, ease: EASE }}
              >
                <em className="serif">dimension.</em>
                <SparkMark />
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="hero-lead"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55, ease: EASE }}
          >
            We are OBLIQ — a studio shaping immersive brands, websites and real-time 3D worlds
            for teams who refuse to blend in.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.68, ease: EASE }}
          >
            <button
              type="button"
              className="btn btn-primary"
              data-cursor=""
              data-cursor-variant="hover"
              onClick={() => scrollToSection('#work')}
            >
              <span>Explore our work</span>
              <span className="btn-icon">
                <ArrowDownRight size={18} />
              </span>
            </button>
            <button
              type="button"
              className="btn btn-ghost"
              data-cursor=""
              data-cursor-variant="hover"
              onClick={() => scrollToSection('#process')}
            >
              <span className="btn-play">
                <Play size={11} fill="currentColor" />
              </span>
              <span>See how we think</span>
            </button>
          </motion.div>

          <motion.div
            className="hero-trust"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
          >
            <div className="avatar-stack" aria-hidden="true">
              <span>L</span>
              <span>N</span>
              <span>S</span>
              <span>A</span>
            </div>
            <p>
              Trusted by bold teams at
              <strong>Lumen, Noma, Solace &amp; Aperture</strong>
            </p>
          </motion.div>
        </div>

        <motion.div
          className="hero-visual"
          initial={reduce ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.2, ease: EASE }}
          aria-hidden="true"
        >
          <div className="visual-halo" />
          <div className="canvas-wrap">
            <CanvasBoundary
              fallback={
                <div className="hero-fallback">
                  <div className="hero-fallback-orb" />
                </div>
              }
            >
              <HeroScene />
            </CanvasBoundary>
          </div>

          <div className="chip chip-top">
            <span className="chip-dot" />
            Real-time 3D
            <span className="chip-tag">WebGL</span>
          </div>

          <div className="chip chip-bottom">
            <MousePointer2 size={14} />
            Move your cursor
          </div>

          <div className="orbit-badge">
            <svg viewBox="0 0 140 140">
              <defs>
                <path
                  id="heroCircle"
                  d="M70,70 m-52,0 a52,52 0 1,1 104,0 a52,52 0 1,1 -104,0"
                />
              </defs>
              <text>
                <textPath href="#heroCircle" startOffset="0">
                  SCROLL TO EXPLORE · SCROLL TO EXPLORE ·
                </textPath>
              </text>
            </svg>
            <span className="orbit-badge-center">
              <ArrowDown size={18} />
            </span>
          </div>
        </motion.div>

        <motion.div
          className="hero-foot"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 1 }}
        >
          <span className="hero-foot-left">
            <span className="scroll-line" />
            Scroll to explore
          </span>
          <span className="hero-foot-mid">Independent by design · Est. 2019</span>
          <span className="hero-foot-right">
            <span>Awwwards ×3</span>
            <span>FWA ×2</span>
          </span>
        </motion.div>
      </div>
    </section>
  )
}
