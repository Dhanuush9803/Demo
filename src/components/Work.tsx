import { useEffect, useState, type KeyboardEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, X } from 'lucide-react'
import { projects, type Project } from '../data'
import { startScroll, stopScroll } from '../lib/smoothScroll'

const EASE = [0.22, 1, 0.36, 1] as const

export default function Work() {
  const [selected, setSelected] = useState<Project | null>(null)

  useEffect(() => {
    if (!selected) return
    stopScroll()

    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', onKey)

    return () => {
      window.removeEventListener('keydown', onKey)
      startScroll()
    }
  }, [selected])

  const openProject = (project: Project) => setSelected(project)

  const handleKey = (event: KeyboardEvent<HTMLDivElement>, project: Project) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      openProject(project)
    }
  }

  const nextProject = selected
    ? projects[(projects.findIndex((project) => project.id === selected.id) + 1) % projects.length]
    : null

  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <div className="container">
        <div className="work-head">
          <div>
            <p className="label">(01) — Selected work</p>
            <h2 className="section-title" id="work-title">
              Work that
              <br />
              makes a <em className="serif accent">mark.</em>
            </h2>
          </div>
          <div className="work-head-side">
            <p>
              Four recent launches where strategy, design and technology pull in the same
              direction. Tap any project to look inside.
            </p>
            <span className="work-count">04 projects · 2025—2026</span>
          </div>
        </div>

        <div className="work-grid">
          {projects.map((project, index) => (
            <motion.article
              className="project-card"
              key={project.id}
              initial={{ opacity: 0, y: 56 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.85, delay: (index % 2) * 0.1, ease: EASE }}
            >
              <div
                className="project-media"
                data-cursor="View"
                data-cursor-variant="view"
                role="button"
                tabIndex={0}
                aria-label={`Open case study: ${project.title}`}
                onClick={() => openProject(project)}
                onKeyDown={(event) => handleKey(event, project)}
              >
                <img src={project.image} alt={`${project.title} — ${project.subtitle}`} loading="lazy" />
                <div className="project-shade" aria-hidden="true" />
                <span className="project-index">0{index + 1}</span>
                <span className="project-open" aria-hidden="true">
                  <ArrowUpRight size={22} />
                </span>
                <span className="project-view-pill" aria-hidden="true">
                  View case
                </span>
              </div>

              <div className="project-info">
                <div className="project-title-row">
                  <h3>{project.title}</h3>
                  <span className="project-year">{project.year}</span>
                </div>
                <p className="project-sub">{project.subtitle}</p>
                <ul className="project-tags" aria-label="Services">
                  {project.services.slice(0, 3).map((service) => (
                    <li key={service}>{service}</li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="case-overlay"
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="case-panel"
              role="dialog"
              aria-modal="true"
              aria-labelledby="case-title"
              initial={{ opacity: 0, y: 48, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 32, scale: 0.98 }}
              transition={{ duration: 0.5, ease: EASE }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                className="case-close"
                onClick={() => setSelected(null)}
                aria-label="Close case study"
                autoFocus
                data-cursor=""
                data-cursor-variant="hover"
              >
                <X size={20} />
              </button>

              <div className="case-scroll" data-lenis-prevent key={selected.id}>
                <div className="case-hero">
                  <img src={selected.image} alt={`${selected.title} — project artwork`} />
                  <span className="case-badge">{selected.category}</span>
                </div>

                <div className="case-body">
                  <div className="case-head">
                    <div>
                      <p className="case-kicker">{selected.year} — Case study</p>
                      <h2 id="case-title">{selected.title}</h2>
                      <p className="case-sub">{selected.subtitle}</p>
                    </div>
                    <div className="case-stat">
                      <strong style={{ color: selected.accent }}>{selected.statValue}</strong>
                      <span>{selected.statLabel}</span>
                    </div>
                  </div>

                  <div className="case-cols">
                    <div>
                      <h4>The challenge</h4>
                      <p>{selected.challenge}</p>
                    </div>
                    <div>
                      <h4>The outcome</h4>
                      <p>{selected.outcome}</p>
                    </div>
                  </div>

                  <div className="case-foot">
                    <ul className="case-services" aria-label="What we did">
                      {selected.services.map((service) => (
                        <li key={service}>{service}</li>
                      ))}
                    </ul>
                    {nextProject && (
                      <button
                        type="button"
                        className="case-next"
                        onClick={() => setSelected(nextProject)}
                        data-cursor=""
                        data-cursor-variant="hover"
                      >
                        Next project
                        <span>
                          {nextProject.title}
                          <ArrowUpRight size={16} />
                        </span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
