import React, { useState, useEffect, useCallback } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import TwistBand     from './components/TwistBand.jsx'
import Navbar        from './components/Navbar.jsx'
import Hero          from './components/Hero.jsx'
import Projects      from './components/Projects.jsx'
import Services      from './components/Services.jsx'
import About         from './components/About.jsx'
import VisualStories from './components/VisualStories.jsx'
import Process       from './components/Process.jsx'
import Testimonials  from './components/Testimonials.jsx'
import Pricing       from './components/Pricing.jsx'
import FAQ           from './components/FAQ.jsx'
import Footer        from './components/Footer.jsx'

import './styles/global.css'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (loading) return
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    })

    let rafId
    const raf = (time) => {
      lenis.raf(time)
      ScrollTrigger.update()
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [loading])

  const handleIntroComplete = useCallback(() => {
    setLoading(false)
  }, [])

  return (
    <>
      {loading && <TwistBand onComplete={handleIntroComplete} />}
      <div style={{ visibility: loading ? 'hidden' : 'visible' }}>
        <Navbar loaded={!loading} />
        <main>
          <Hero loaded={!loading} />
          <Projects />
          <Services />
          <About />
          <VisualStories />
          <Process />
          <Testimonials />
          <Pricing />
          <FAQ />
        </main>
        <Footer />
      </div>
    </>
  )
}
