import { useEffect } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import Cursor from './components/Cursor'
import Header from './components/Header'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Statement from './components/Statement'
import Work from './components/Work'
import Services from './components/Services'
import Process from './components/Process'
import Lab from './components/Lab'
import Footer from './components/Footer'
import { initSmoothScroll } from './lib/smoothScroll'

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 })

  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />
}

export default function App() {
  useEffect(() => initSmoothScroll(), [])

  return (
    <div className="app">
      <Cursor />
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Statement />
        <Work />
        <Services />
        <Process />
        <Lab />
      </main>
      <Footer />
    </div>
  )
}
