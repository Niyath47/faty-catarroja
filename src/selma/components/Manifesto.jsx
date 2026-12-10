import { ArrowLink } from './ui'
import { shop } from '../data'

export default function Manifesto() {
  return (
    <section className="manifesto section" id="tienda" aria-labelledby="manifesto-title">
      <div className="shell">
        <div className="manifesto-grid">
          <div>
            <h2 className="manifesto-title display" id="manifesto-title">
              <span className="word">Tienda</span> <span className="word">pequeña.</span>{' '}
              <span className="word"><em>Armario</em></span> <span className="word">sin</span>{' '}
              <span className="word">fin.</span>
            </h2>
            <p className="manifesto-copy lead" data-reveal>
              Faty Catarroja es una tienda de ropa y complementos en el corazón
              de Catarroja. Piezas elegidas una a una, con novedades cada semana
              y una atención que se nota. Si no puedes venir, lo pedimos por
              WhatsApp y te lo enviamos a casa.
            </p>
            <div data-reveal>
              <ArrowLink href={shop.instagram} className="manifesto-link">
                Sígueme en Instagram
              </ArrowLink>
            </div>
          </div>

          <figure className="manifesto-figure" data-image-reveal>
            <img
              src="/images/faty/look-dia.jpg"
              alt="Ropa y complementos en la tienda de Faty"
              width="1000"
              height="1400"
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              <span>Dentro de la tienda</span>
              <span>Catarroja, Valencia</span>
            </figcaption>
          </figure>
        </div>

        <div className="stats" data-reveal-group>
          <div className="stat">
            <strong>Cada semana</strong>
            <span>Novedades en el perchero</span>
          </div>
          <div className="stat">
            <strong>España</strong>
            <span>Envíos a domicilio</span>
          </div>
          <div className="stat">
            <strong>Faty</strong>
            <span>Atención personal</span>
          </div>
        </div>
      </div>
    </section>
  )
}
