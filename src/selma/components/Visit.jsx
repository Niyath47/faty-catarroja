import { useEffect, useState } from 'react'
import { ArrowLink, Magnetic } from './ui'
import { dayNames, hours, schedule, shop } from '../data'

const weekdayMap = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
}

function madridNow() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Madrid',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date())

  const value = (type) => parts.find((part) => part.type === type)?.value
  const day = weekdayMap[value('weekday')] ?? 0
  const minutes = Number(value('hour')) * 60 + Number(value('minute'))

  return { day, minutes }
}

function getStatus() {
  const { day, minutes } = madridNow()
  const slots = schedule[day] ?? []
  const isOpen = slots.some(([start, end]) => minutes >= start && minutes < end)

  if (isOpen) return { open: true, label: 'Abierto ahora' }

  for (let offset = 0; offset < 7; offset += 1) {
    const nextDay = (day + offset) % 7
    for (const [start] of schedule[nextDay] ?? []) {
      if (offset > 0 || minutes < start) {
        const time = `${String(Math.floor(start / 60)).padStart(2, '0')}:${String(start % 60).padStart(2, '0')}`
        const when = offset === 0 ? `abre a las ${time}` : `abre el ${dayNames[nextDay]}`
        return { open: false, label: `Cerrado · ${when}` }
      }
    }
  }

  return { open: false, label: 'Cerrado' }
}

export default function Visit() {
  const [status, setStatus] = useState(() => getStatus())

  useEffect(() => {
    const interval = window.setInterval(() => setStatus(getStatus()), 60000)
    return () => window.clearInterval(interval)
  }, [])

  return (
    <section className="visit section" id="visitanos" aria-labelledby="visit-title">
      <div className="shell visit-grid">
        <div className="visit-copy">
          <h2 className="visit-title display" id="visit-title" data-reveal>
            Te esperamos en Camí Real, 91.
          </h2>
          <p className="visit-lead lead" data-reveal>
            Estamos en Catarroja, con la puerta abierta y el perchero lleno.
            Pásate a ver las novedades o escríbenos por WhatsApp: también
            enviamos a toda España.
          </p>

          <div className={`status ${status.open ? 'is-open' : ''}`} data-reveal>
            <span className="status__dot" aria-hidden="true" />
            {status.label}
          </div>

          <dl className="visit-info" data-reveal-group>
            <div>
              <dt>Dirección</dt>
              <dd>
                {shop.address}
                <br />
                {shop.city}
              </dd>
            </div>
            <div>
              <dt>WhatsApp y pedidos</dt>
              <dd>
                <a href={shop.whatsapp} target="_blank" rel="noreferrer">
                  {shop.phoneDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt>Instagram</dt>
              <dd>
                <a href={shop.instagram} target="_blank" rel="noreferrer">
                  {shop.instagramHandle}
                </a>
              </dd>
            </div>
            <div>
              <dt>TikTok</dt>
              <dd>
                <a href={shop.tiktok} target="_blank" rel="noreferrer">
                  @fatycatarroja1
                </a>
              </dd>
            </div>
          </dl>

          <div className="hours" data-reveal>
            {hours.map((item) => (
              <div className="hours-row" key={item.day}>
                <span>{item.day}</span>
                <span>{item.time}</span>
              </div>
            ))}
          </div>

          <div className="visit-actions" data-reveal>
            <Magnetic>
              <a className="btn btn--solid" href={shop.whatsapp} target="_blank" rel="noreferrer">
                Pedir por WhatsApp
              </a>
            </Magnetic>
            <ArrowLink href={shop.maps}>Cómo llegar</ArrowLink>
          </div>
        </div>

        <div className="visit-media" data-reveal>
          <div className="visit-map">
            <iframe
              title="Mapa de Faty Catarroja, Camí Real 91"
              src="https://www.google.com/maps?q=Cam%C3%AD%20Real%2C%2091%2C%2046470%20Catarroja%2C%20Valencia&output=embed&hl=es"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="visit-map__label">Camí Real 91 · Catarroja</div>
          </div>

          <div className="visit-strip" aria-label="Inspiración de estilo">
            <img
              src="/images/faty/pearls.jpg"
              alt="Bisutería y bolsos en la tienda"
              width="400"
              height="400"
              loading="lazy"
              decoding="async"
            />
            <img
              src="/images/faty/knitwear.jpg"
              alt="Percheros de ropa en la tienda"
              width="400"
              height="400"
              loading="lazy"
              decoding="async"
            />
            <img
              src="/images/faty/look-noche.jpg"
              alt="Escaparate con vestidos de fiesta"
              width="400"
              height="400"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
