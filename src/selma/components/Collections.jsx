import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { collections } from '../data'

gsap.registerPlugin(ScrollTrigger)
import { prefersReducedMotion } from '../lib/lenis'

export default function Collections() {
  const pinRef = useRef(null)
  const viewportRef = useRef(null)
  const trackRef = useRef(null)
  const fillRef = useRef(null)
  const counterRef = useRef(null)

  useEffect(() => {
    const viewport = viewportRef.current
    const track = trackRef.current
    const fill = fillRef.current
    const counter = counterRef.current
    if (!viewport || !track || !fill || !counter) return

    const paintProgress = (progress) => {
      gsap.set(fill, { scaleX: progress })
      const index = Math.min(
        collections.length,
        Math.floor(progress * collections.length) + 1,
      )
      counter.textContent = String(index).padStart(2, '0')
    }

    const onNativeScroll = () => {
      const max = viewport.scrollWidth - viewport.clientWidth
      if (max <= 0) return
      paintProgress(viewport.scrollLeft / max)
    }

    viewport.addEventListener('scroll', onNativeScroll, { passive: true })

    if (prefersReducedMotion()) {
      return () => viewport.removeEventListener('scroll', onNativeScroll)
    }

    const mm = gsap.matchMedia()

    mm.add('(min-width: 900px)', () => {
      const pin = pinRef.current
      const getDistance = () => Math.max(0, track.scrollWidth - viewport.clientWidth)

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: pin,
          start: 'top top',
          end: () => `+=${getDistance() + window.innerHeight * 0.35}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => paintProgress(self.progress),
        },
      })

      return () => {
        tween.kill()
        gsap.set(track, { x: 0 })
      }
    })

    return () => {
      viewport.removeEventListener('scroll', onNativeScroll)
      mm.revert()
    }
  }, [])

  return (
    <section className="collections section" id="coleccion" aria-labelledby="collections-title">
      <div className="collections-head shell" data-reveal>
        <h2 className="section-title display" id="collections-title">
          Lo que vas a encontrar.
        </h2>
        <p className="collections-hint">
          <span aria-hidden="true">↔</span> Recorre la tienda
        </p>
      </div>

      <div className="collections-pin" ref={pinRef}>
        <div className="collections-viewport shell" ref={viewportRef}>
          <div className="collections-track" ref={trackRef}>
            {collections.map((item) => (
              <article className="collection-card" key={item.id}>
                <div className="collection-card__image">
                  <img
                    src={item.image}
                    alt={item.alt}
                    width="600"
                    height="800"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="collection-card__meta">
                  <span>{item.title}</span>
                  <span>{item.number}</span>
                </div>
                <h3>{item.headline}</h3>
                <p>{item.copy}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="collections-progress shell" aria-hidden="true">
          <span ref={counterRef}>01</span>
          <div className="collections-progress__bar">
            <span className="collections-progress__fill" ref={fillRef} />
          </div>
          <span>05</span>
        </div>
      </div>
    </section>
  )
}
