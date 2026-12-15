import { useState } from 'react'
import { motion } from 'motion/react'
import CanvasBoundary from './CanvasBoundary'
import LabScene, { type Finish } from '../three/LabScene'

const EASE = [0.22, 1, 0.36, 1] as const

const FINISHES: Finish[] = ['chrome', 'aurora', 'glass']

const META: Record<
  Finish,
  { label: string; title: string; description: string; swatch: string }
> = {
  chrome: {
    label: 'Chrome',
    title: 'Liquid chrome.',
    description: 'Polished metal, pure reflection. Every angle tells a different story.',
    swatch: 'linear-gradient(135deg, #ffffff 0%, #9aa1b3 48%, #3b3f4c 100%)',
  },
  aurora: {
    label: 'Aurora',
    title: 'Aurora metal.',
    description: 'A thin-film shimmer that drifts from violet to teal as light moves across it.',
    swatch: 'linear-gradient(135deg, #f0abfc 0%, #7c5cff 52%, #5eead4 100%)',
  },
  glass: {
    label: 'Neon glass',
    title: 'Neon glass.',
    description: 'Solid light with a lime heart. Refraction bends the world behind it.',
    swatch: 'linear-gradient(135deg, #f4ffd0 0%, #c8ff3d 55%, #7ba800 100%)',
  },
}

export default function Lab() {
  const [finish, setFinish] = useState<Finish>('chrome')

  return (
    <section className="section lab" id="lab" aria-labelledby="lab-title">
      <div className="container">
        <div className="lab-head">
          <div>
            <p className="label">(04) — The play lab</p>
            <h2 className="section-title" id="lab-title">
              Pick a finish.
              <br />
              <em className="serif accent">Spin it.</em>
            </h2>
          </div>
          <p className="lab-lead">
            This gem is real-time 3D, rendered live in your browser. Drag to rotate it.
            Switch finishes to see how light changes everything.
          </p>
        </div>

        <motion.div
          className="lab-wrap"
          initial={{ opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <div className="lab-stage">
            <div className="lab-grid-bg" aria-hidden="true" />
            <div className="lab-glow lab-glow-a" aria-hidden="true" />
            <div className="lab-glow lab-glow-b" aria-hidden="true" />
            <div className="lab-canvas">
              <CanvasBoundary
                fallback={
                  <div className="lab-fallback">
                    <span>Your browser cannot show live 3D.</span>
                  </div>
                }
              >
                <LabScene finish={finish} />
              </CanvasBoundary>
            </div>

            <div className="lab-hud lab-hud-top">
              <span className="lab-live">
                <span className="live-dot" />
                Live WebGL
              </span>
              <span className="lab-id">OBLIQ / Play lab — 001</span>
            </div>

            <div className="lab-hud lab-hud-bottom">
              <span className="lab-drag-pill">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M12 3v18M3 12h18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Drag to rotate
              </span>
            </div>
          </div>

          <div className="lab-bar">
            <div className="finish-tabs" role="group" aria-label="Choose a material finish">
              {FINISHES.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`finish-tab ${finish === item ? 'is-active' : ''}`}
                  aria-pressed={finish === item}
                  onClick={() => setFinish(item)}
                  data-cursor=""
                  data-cursor-variant="hover"
                >
                  <span className="finish-swatch" style={{ background: META[item].swatch }} />
                  {META[item].label}
                </button>
              ))}
            </div>

            <div className="lab-readout" aria-live="polite">
              <motion.div
                key={finish}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                <strong>{META[finish].title}</strong>
                <p>{META[finish].description}</p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
