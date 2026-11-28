import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* ---- Text clip reveal (parent must have overflow:hidden) ---- */
export function revealLines(targets, options = {}) {
  const els = typeof targets === 'string' ? document.querySelectorAll(targets) : [].concat(targets)
  els.forEach(el => {
    gsap.from(el, {
      y: '110%',
      duration: 1.1,
      ease: 'power4.out',
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      ...options,
    })
  })
}

/* ---- Fade up ---- */
export function fadeUp(targets, options = {}) {
  const els = typeof targets === 'string' ? document.querySelectorAll(targets) : [].concat(targets)
  els.forEach(el => {
    gsap.from(el, {
      y: 60, opacity: 0, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      ...options,
    })
  })
}

/* ---- Stagger children ---- */
export function staggerFadeUp(parent, childSel, options = {}) {
  const container = typeof parent === 'string' ? document.querySelector(parent) : parent
  if (!container) return
  gsap.from(container.querySelectorAll(childSel), {
    y: 50, opacity: 0, stagger: 0.12, duration: 0.9, ease: 'power3.out',
    scrollTrigger: { trigger: container, start: 'top 82%', once: true },
    ...options,
  })
}

/* ---- Image clip reveal ---- */
export function imageReveal(el, options = {}) {
  gsap.from(el, {
    clipPath: 'inset(100% 0 0 0)',
    duration: 1.4, ease: 'power4.inOut',
    scrollTrigger: { trigger: el, start: 'top 82%', once: true },
    ...options,
  })
}

export { gsap, ScrollTrigger }
