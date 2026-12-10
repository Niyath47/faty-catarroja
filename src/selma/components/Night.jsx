import { useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { ArrowLink } from './ui'
import { evening, shop } from '../data'

export default function Night() {
  const [active, setActive] = useState(1)
  const item = evening[active]

  return (
    <section className="night section" id="noche" aria-labelledby="night-title">
      <div className="shell night-grid">
        <figure className="night-figure" data-image-reveal>
          <img
            src="/images/faty/look-noche.jpg"
            alt="Maniquíes con vestidos de fiesta en Faty Catarroja"
            width="1000"
            height="1400"
            loading="lazy"
            decoding="async"
          />
          <figcaption>
            <span>{item.name}</span>
            <span>{item.notes}</span>
          </figcaption>
        </figure>

        <div className="night-copy">
          <p className="kicker kicker--light">La hora de la noche</p>
          <h2 className="night-title display" id="night-title" data-reveal>
            Cuando toca <em>brillar.</em>
          </h2>
          <p className="night-lead" data-reveal>
            Vestidos de fiesta, trajes, monos y complementos para esos días en
            los que quieres algo más. Faty te ayuda a elegirlo.
          </p>

          <div className="scent-list" data-reveal-group>
            {evening.map((entry, index) => (
              <button
                type="button"
                key={entry.name}
                className={`scent ${index === active ? 'is-active' : ''}`}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                onClick={() => setActive(index)}
                aria-pressed={index === active}
              >
                <span>0{index + 1}</span>
                <span>
                  <strong>{entry.name}</strong>
                  <small>{entry.notes}</small>
                </span>
                <ChevronRight size={17} strokeWidth={1.4} aria-hidden="true" />
              </button>
            ))}
          </div>

          <p className="scent-copy" key={item.name}>
            {item.copy}
          </p>

          <div className="night-actions">
            <ArrowLink href={shop.whatsapp}>Pedir por WhatsApp</ArrowLink>
            <span>Envío a toda España</span>
          </div>
        </div>
      </div>
    </section>
  )
}
