import { useEffect, useState, type MouseEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { scrollToSection, scrollToTop, startScroll, stopScroll } from '../lib/smoothScroll'

const navItems = [
  { label: 'Work', href: '#work' },
  { label: 'Studio', href: '#studio' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Play', href: '#lab' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (open) {
      stopScroll()
    } else {
      startScroll()
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const handleNav = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault()
    if (open) {
      setOpen(false)
      startScroll()
    }
    window.setTimeout(() => scrollToSection(href), open ? 80 : 0)
  }

  const handleTop = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    if (open) {
      setOpen(false)
      startScroll()
    }
    scrollToTop()
  }

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="header-inner">
          <a href="#top" className="logo" onClick={handleTop} aria-label="OBLIQ — back to top">
            <span className="logo-mark" aria-hidden="true">
              <span />
            </span>
            <span className="logo-type">
              obliq<span className="logo-degree">°</span>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Primary">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={(event) => handleNav(event, item.href)}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a
              href="#contact"
              className="header-cta"
              onClick={(event) => handleNav(event, '#contact')}
            >
              Start a project
              <ArrowUpRight size={16} strokeWidth={2} />
            </a>
            <button
              type="button"
              className="menu-toggle"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mobile-menu-glow" aria-hidden="true" />
            <nav className="mobile-nav" aria-label="Mobile">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={(event) => handleNav(event, item.href)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + index * 0.055, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="mobile-index">0{index + 1}</span>
                  {item.label}
                  <ArrowUpRight size={26} />
                </motion.a>
              ))}
            </nav>
            <div className="mobile-menu-foot">
              <a href="mailto:hello@obliq.studio">hello@obliq.studio</a>
              <span>London · Working worldwide</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
