import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowLink } from './ui'
import { looks, shop } from '../data'
import { prefersReducedMotion } from '../lib/lenis'

gsap.registerPlugin(ScrollTrigger)

export default function Lookbook() {
  const rootRef = useRef(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root || prefersReducedMotion()) return

    const mm = gsap.matchMedia()

    mm.add('(min-width: 768px)', () => {
      const panels = Array.from(root.querySelectorAll('.look-panel'))
      const tweens = []

      panels.forEach((panel, index) => {
        const image = panel.querySelector('img')
        const content = panel.querySelector('.look-panel__content')

        tweens.push(
          gsap.fromTo(
            image,
            { scale: 1.12 },
            {
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: panel,
                start: 'top bottom',
                end: 'top top',
                scrub: true,
              },
            },
          ),
        )

        if (index < panels.length - 1) {
          tweens.push(
            gsap.to(content, {
              opacity: 0,
              y: -28,
              ease: 'none',
              scrollTrigger: {
                trigger: panels[index + 1],
                start: 'top bottom',
                end: 'top 45%',
                scrub: true,
              },
            }),
          )
        }
      })

      return () => {
        tweens.forEach((tween) => {
          tween.scrollTrigger?.kill()
          tween.kill()
        })
      }
    })

    return () => mm.revert()
  }, [])

  return (
    <section className="lookbook section" id="lookbook" ref={rootRef} aria-labelledby="lookbook-title">
      <div className="lookbook-head shell" data-reveal>
        <h2 className="section-title display" id="lookbook-title">
          Tres formas de salir.
        </h2>
        <ArrowLink href={shop.instagram}>Más looks en Instagram</ArrowLink>
      </div>

      <div className="lookbook-stack">
        {looks.map((look) => (
          <article className="look-panel" key={look.number}>
            <img
              src={look.image}
              alt={look.alt}
              width="1000"
              height="1400"
              loading="lazy"
              decoding="async"
            />
            <div className="look-panel__content shell">
              <div>
                <p className="look-panel__index">
                  {look.number} · {look.label}
                </p>
                <h3>{look.title}</h3>
                <p className="look-panel__copy">{look.copy}</p>
              </div>
              <p className="look-panel__tag">{look.tag}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
