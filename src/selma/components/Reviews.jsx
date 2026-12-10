import { ArrowLink } from './ui'
import { reasons, shop } from '../data'

export default function Reviews() {
  const [feature, ...side] = reasons

  return (
    <section className="reviews section" id="faty" aria-labelledby="reviews-title">
      <div className="shell">
        <div className="reviews-head" data-reveal>
          <h2 className="section-title display" id="reviews-title">
            Por qué Faty.
          </h2>
          <div className="reviews-score">
            <strong>Faty</strong>
            <span>Tienda en Catarroja</span>
          </div>
        </div>

        <div className="reviews-grid">
          <div className="review-feature" data-reveal>
            <blockquote>
              Te ayuda a encontrar tu look, no solo a comprar ropa.
            </blockquote>
            <div className="review-meta">
              <span>Atención personal · Camí Real 91</span>
            </div>
          </div>

          <div className="review-side" data-reveal-group>
            {side.map((reason) => (
              <div className="review-small" key={reason.title}>
                <p>{reason.title}</p>
                <span className="reason-copy">{reason.copy}</span>
              </div>
            ))}
            <div data-reveal>
              <ArrowLink href={shop.instagram} className="reviews-link">
                Ver novedades en Instagram
              </ArrowLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
