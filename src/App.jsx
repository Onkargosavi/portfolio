import React, { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import Navbar        from './components/Navbar.jsx'
import Hero          from './components/Hero.jsx'
import Projects      from './components/Projects.jsx'
import Services      from './components/Services.jsx'
import About         from './components/About.jsx'
import VisualStories from './components/VisualStories.jsx'
import Process       from './components/Process.jsx'
import Footer        from './components/Footer.jsx'

import './styles/global.css'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  useEffect(() => {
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
  }, [])

  return (
    <>
      <Navbar loaded={true} />
      <main>
        <Hero loaded={true} />
        <Projects />
        <Services />
        <About />
        <VisualStories />
        <Process />
      </main>
      <Footer />
    </>
  )
}
