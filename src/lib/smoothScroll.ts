import Lenis from 'lenis'

let lenis: Lenis | null = null
let rafId = 0

export function initSmoothScroll() {
  if (lenis) return () => {}
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return () => {}
  }

  lenis = new Lenis({
    lerp: 0.085,
    smoothWheel: true,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.6,
  })

  const raf = (time: number) => {
    lenis?.raf(time)
    rafId = requestAnimationFrame(raf)
  }
  rafId = requestAnimationFrame(raf)

  return () => {
    cancelAnimationFrame(rafId)
    lenis?.destroy()
    lenis = null
  }
}

export function scrollToSection(target: string | HTMLElement) {
  if (lenis) {
    lenis.scrollTo(target, {
      offset: -8,
      duration: 1.5,
      easing: (t: number) => 1 - Math.pow(1 - t, 4),
    })
    return
  }

  const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target
  el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function scrollToTop() {
  if (lenis) {
    lenis.scrollTo(0, { duration: 1.4, easing: (t: number) => 1 - Math.pow(1 - t, 4) })
    return
  }
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

export function stopScroll() {
  lenis?.stop()
}

export function startScroll() {
  lenis?.start()
}
