import { useLayoutEffect, useRef } from 'react'
import { MotionConfig } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import gsap from 'gsap'
import { shop } from './data'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Manifesto from './components/Manifesto'
import Collections from './components/Collections'
import SizeStory from './components/SizeStory'
import Night from './components/Night'
import Lookbook from './components/Lookbook'
import Reviews from './components/Reviews'
import Visit from './components/Visit'
import Footer from './components/Footer'
import { destroyLenis, initLenis, prefersReducedMotion } from './lib/lenis'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const rootRef = useRef(null)

  useLayoutEffect(() => {
    initLenis()

    const root = rootRef.current
    if (!root) return () => destroyLenis()

    let context

    if (!prefersReducedMotion()) {
      context = gsap.context(() => {
        const heroTimeline = gsap.timeline({
          defaults: { ease: 'power3.out' },
          delay: 0.12,
        })

        heroTimeline
          .from('.hero-title .line > span', {
            yPercent: 110,
            duration: 1.05,
            stagger: 0.1,
          })
          .from(
            '.hero-frame',
            {
              clipPath: 'inset(0 0 100% 0)',
              duration: 1.25,
              ease: 'power4.inOut',
            },
            0,
          )
          .from('.hero-inset', { y: 60, opacity: 0, duration: 0.95 }, 0.55)
          .from(
            '.hero-badge',
            { scale: 0.5, opacity: 0, rotate: -18, duration: 0.85 },
            0.82,
          )
          .from(
            '.hero-kicker, .hero-lead, .hero-actions, .hero-foot',
            { y: 22, opacity: 0, duration: 0.8, stagger: 0.08 },
            0.3,
          )

        gsap.from('.manifesto-title .word', {
          yPercent: 45,
          opacity: 0,
          duration: 0.9,
          stagger: 0.06,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.manifesto-title',
            start: 'top 84%',
            once: true,
          },
        })

        gsap.utils.toArray('[data-reveal]').forEach((element) => {
          gsap.from(element, {
            y: 32,
            opacity: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: element, start: 'top 90%', once: true },
          })
        })

        gsap.utils.toArray('[data-reveal-group]').forEach((group) => {
          gsap.from(group.children, {
            y: 28,
            opacity: 0,
            duration: 0.8,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: { trigger: group, start: 'top 89%', once: true },
          })
        })

        gsap.utils.toArray('[data-image-reveal]').forEach((element) => {
          gsap.from(element, {
            clipPath: 'inset(0 0 100% 0)',
            duration: 1.2,
            ease: 'power4.inOut',
            scrollTrigger: { trigger: element, start: 'top 88%', once: true },
          })
        })

        gsap.utils.toArray('[data-parallax] img').forEach((image) => {
          gsap.fromTo(
            image,
            { yPercent: -5, scale: 1.12 },
            {
              yPercent: 5,
              scale: 1.12,
              ease: 'none',
              scrollTrigger: {
                trigger: image.parentElement,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          )
        })

        gsap.utils.toArray('[data-parallax-alt] img').forEach((image) => {
          gsap.fromTo(
            image,
            { yPercent: -8, scale: 1.14 },
            {
              yPercent: 8,
              scale: 1.14,
              ease: 'none',
              scrollTrigger: {
                trigger: image.parentElement,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          )
        })

        ScrollTrigger.create({
          start: 0,
          end: 'max',
          onUpdate: (self) => {
            gsap.set('.progress-bar', { scaleX: self.progress })
          },
        })
      }, root)

      const refresh = () => ScrollTrigger.refresh()
      window.addEventListener('load', refresh)
      document.fonts?.ready.then(refresh)

      return () => {
        window.removeEventListener('load', refresh)
        context?.revert()
        destroyLenis()
      }
    }

    return () => destroyLenis()
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <div id="top-sentinel" aria-hidden="true" />
      <div className="progress" aria-hidden="true">
        <span className="progress-bar" />
      </div>
      <div className="grain" aria-hidden="true" />

      <a
        className="whatsapp-fab"
        href={shop.whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="Pedir por WhatsApp a Faty Catarroja"
      >
        <MessageCircle size={20} strokeWidth={1.8} aria-hidden="true" />
        <span>Pedir por WhatsApp</span>
      </a>

      <div ref={rootRef}>
        <Nav />
        <main id="contenido">
          <Hero />
          <Marquee />
          <Manifesto />
          <Collections />
          <SizeStory />
          <Night />
          <Lookbook />
          <Reviews />
          <Visit />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}
