import { useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'

const SENTENCE = 'We turn ambitious ideas into digital experiences you can feel.'
const WORDS = SENTENCE.split(' ')
const ACCENT_FROM = 7

function Word({
  children,
  progress,
  range,
  accent,
}: {
  children: string
  progress: MotionValue<number>
  range: [number, number]
  accent: boolean
}) {
  const opacity = useTransform(progress, range, [0.16, 1])

  return (
    <motion.span
      style={{ opacity }}
      className={accent ? 'statement-word is-accent' : 'statement-word'}
    >
      {children}{' '}
    </motion.span>
  )
}

export default function Statement() {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.86', 'end 0.56'],
  })

  return (
    <section className="section statement" id="studio" aria-labelledby="statement-title">
      <div className="container">
        <div className="section-topline">
          <span className="label">(00) — The short version</span>
          <span className="label label-muted">Strategy · Design · Code · Motion</span>
        </div>

        <h2 className="sr-only" id="statement-title">
          We turn ambitious ideas into digital experiences you can feel.
        </h2>

        <p className="statement-text" ref={ref} aria-hidden="true">
          {WORDS.map((word, index) => (
            <Word
              key={`${word}-${index}`}
              progress={scrollYProgress}
              range={[index / WORDS.length, (index + 1) / WORDS.length]}
              accent={index >= ACCENT_FROM}
            >
              {word}
            </Word>
          ))}
        </p>

        <div className="statement-foot">
          <div className="statement-pillars">
            <span>Strategy-led</span>
            <span>Design-obsessed</span>
            <span>Engineer-built</span>
          </div>
          <p>
            One senior team from first workshop to final launch. No hand-offs, no layers,
            no generic templates.
          </p>
        </div>
      </div>
    </section>
  )
}
