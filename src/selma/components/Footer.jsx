import { ArrowLink, Magnetic } from './ui'
import { hours, nav, shop } from '../data'
import { scrollToId } from '../lib/lenis'

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="shell">
        <div className="footer-top" data-reveal>
          <h2 className="display">
            ¿Hablamos de <em>tu próximo look?</em>
          </h2>
          <Magnetic>
            <a className="btn btn--light" href={shop.whatsapp} target="_blank" rel="noreferrer">
              Pedir por WhatsApp
            </a>
          </Magnetic>
        </div>

        <div className="footer-grid">
          <div className="footer-col footer-brand" data-reveal>
            <span className="footer-mark">Faty Catarroja</span>
            <p>
              Ropa y complementos elegidos por Faty en Catarroja. Novedades
              cada semana y envíos a toda España.
            </p>
          </div>

          <nav className="footer-col" aria-label="Enlaces del pie de página" data-reveal>
            <h3>Explorar</h3>
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(event) => {
                  event.preventDefault()
                  scrollToId(item.href)
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="footer-col" data-reveal>
            <h3>Contacto</h3>
            <a href={shop.whatsapp} target="_blank" rel="noreferrer">
              WhatsApp · {shop.phoneDisplay}
            </a>
            <a href={shop.instagram} target="_blank" rel="noreferrer">
              Instagram ↗
            </a>
            <a href={shop.tiktok} target="_blank" rel="noreferrer">
              TikTok ↗
            </a>
            <p>
              {shop.address}
              <br />
              {shop.city}
            </p>
          </div>

          <div className="footer-col" data-reveal>
            <h3>Horario</h3>
            {hours.map((item) => (
              <p key={item.day}>
                <span className="footer-day">{item.day}</span>
                {item.time}
              </p>
            ))}
          </div>
        </div>

        <div className="footer-wordmark" aria-hidden="true">
          FATY
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Faty Catarroja</span>
          <span>
            <ArrowLink href={shop.tiktok}>TikTok</ArrowLink>
          </span>
          <span>Hecho en Catarroja, Valencia</span>
        </div>
      </div>
    </footer>
  )
}
