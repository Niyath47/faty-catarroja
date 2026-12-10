import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Clock, MessageCircle, Truck } from 'lucide-react'
import { routeLabels } from '../data'
import { prefersReducedMotion } from '../lib/lenis'

gsap.registerPlugin(ScrollTrigger)

export default function SizeStory() {
  const tapeRef = useRef(null)
  const fillRef = useRef(null)
  const markerRef = useRef(null)

  useEffect(() => {
    const tape = tapeRef.current
    const fill = fillRef.current
    const marker = markerRef.current
    if (!tape || !fill || !marker || prefersReducedMotion()) return

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: tape,
        start: 'top 82%',
        end: 'bottom 38%',
        scrub: 1,
        invalidateOnRefresh: true,
      },
    })

    timeline
      .fromTo(fill, { scaleX: 0 }, { scaleX: 1, ease: 'none' }, 0)
      .fromTo(
        marker,
        { x: 0 },
        { x: () => tape.clientWidth - marker.offsetWidth, ease: 'none' },
        0,
      )

    return () => {
      timeline.scrollTrigger?.kill()
      timeline.kill()
    }
  }, [])

  return (
    <section className="sizes section" id="envios" aria-labelledby="sizes-title">
      <div className="shell">
        <div className="sizes-head">
          <h2 className="sizes-title display" id="sizes-title" data-reveal>
            De Catarroja a <em>toda España.</em>
          </h2>
          <p className="lead" data-reveal>
            ¿No puedes pasar por la tienda? Nos lo dices por WhatsApp, lo
            preparamos y te lo enviamos. La misma ropa, la misma Faty, donde
            estés.
          </p>
        </div>

        <div className="tape" ref={tapeRef} aria-label="Envíos desde Catarroja a toda España">
          <div className="tape-fill" ref={fillRef} aria-hidden="true" />
          <div className="tape-ticks" aria-hidden="true" />
          <div className="tape-marker" ref={markerRef} aria-hidden="true">
            TÚ
          </div>
        </div>

        <div className="tape-labels" aria-hidden="true">
          {routeLabels.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>

        <div className="sizes-notes" data-reveal-group>
          <div className="size-note">
            <MessageCircle size={18} strokeWidth={1.4} aria-hidden="true" />
            <p>
              <strong>Pide por WhatsApp.</strong> Un mensaje y te atendemos.
            </p>
          </div>
          <div className="size-note">
            <Clock size={18} strokeWidth={1.4} aria-hidden="true" />
            <p>
              <strong>Novedades cada semana.</strong> Siempre hay algo nuevo.
            </p>
          </div>
          <div className="size-note">
            <Truck size={18} strokeWidth={1.4} aria-hidden="true" />
            <p>
              <strong>Envíos a toda España.</strong> Recíbelo donde estés.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
