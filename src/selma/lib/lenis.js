import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

let lenis = null
let ticker = null

export function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

export function initLenis() {
  if (typeof window === 'undefined') return null
  if (prefersReducedMotion()) return null
  if (lenis) return lenis

  lenis = new Lenis({
    duration: 1.15,
    smoothWheel: true,
    wheelMultiplier: 0.9,
    touchMultiplier: 1.3,
  })

  lenis.on('scroll', ScrollTrigger.update)

  ticker = (time) => lenis.raf(time * 1000)
  gsap.ticker.add(ticker)
  gsap.ticker.lagSmoothing(0)

  return lenis
}

export function destroyLenis() {
  if (ticker) {
    gsap.ticker.remove(ticker)
    ticker = null
  }
  if (lenis) {
    lenis.destroy()
    lenis = null
  }
}

export function getLenis() {
  return lenis
}

export function scrollToId(id) {
  const target = document.querySelector(id)
  if (!target) return

  if (lenis) {
    lenis.scrollTo(target, { offset: -76, duration: 1.25 })
    return
  }

  target.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
