import { Sparkles } from 'lucide-react'
import { ArrowLink, Magnetic } from './ui'
import { shop } from '../data'
import { scrollToId } from '../lib/lenis'

export default function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="hero-grid shell">
        <div className="hero-copy">
          <p className="hero-kicker">Catarroja · Valencia</p>

          <h1 className="hero-title" id="hero-title">
            <span className="line">
              <span>Tu próximo</span>
            </span>
            <span className="line">
              <span>look está en</span>
            </span>
            <span className="line">
              <span>
                <em>Catarroja.</em>
              </span>
            </span>
          </h1>

          <p className="hero-lead">
            Los elige Faty cada semana: vestidos, monos, conjuntos y
            complementos. Pídelo por WhatsApp y recíbelo donde estés.
          </p>

          <div className="hero-actions">
            <Magnetic>
              <a
                className="btn btn--solid"
                href={shop.whatsapp}
                target="_blank"
                rel="noreferrer"
              >
                Pedir por WhatsApp
              </a>
            </Magnetic>
            <ArrowLink
              href="#coleccion"
              onClick={(event) => {
                event.preventDefault()
                scrollToId('#coleccion')
              }}
            >
              Ver novedades
            </ArrowLink>
          </div>
        </div>

        <div className="hero-visual">
          <figure className="hero-frame" data-parallax>
            <img
              src="/images/faty/hero.jpg"
              alt="Fachada de la tienda Faty Catarroja en Camí Real"
              width="1000"
              height="1414"
              fetchPriority="high"
              decoding="async"
            />
          </figure>

          <figure className="hero-inset" data-parallax-alt>
            <img
              src="/images/faty/knitwear.jpg"
              alt="Percheros de ropa dentro de la tienda"
              width="800"
              height="533"
              decoding="async"
            />
          </figure>

          <div className="hero-badge" aria-label="Novedades cada semana">
            <Sparkles size={16} strokeWidth={1.4} aria-hidden="true" />
            <strong>Novedades</strong>
            <span>cada semana</span>
          </div>
        </div>
      </div>

      <div className="hero-foot shell">
        <span>{shop.address} · {shop.city}</span>
        <span className="scroll-cue">Desliza</span>
      </div>
    </section>
  )
}
