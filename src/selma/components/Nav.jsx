import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Camera, Menu, Phone, X } from 'lucide-react'
import { nav, shop } from '../data'
import { getLenis, scrollToId } from '../lib/lenis'

const menuVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { duration: 0.35, when: 'beforeChildren', staggerChildren: 0.07 },
  },
  exit: { opacity: 0, transition: { duration: 0.25 } },
}

const linkVariants = {
  hidden: { y: 28, opacity: 0 },
  show: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
  exit: { y: 14, opacity: 0, transition: { duration: 0.2 } },
}

export default function Nav() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const menuButtonRef = useRef(null)
  const closeButtonRef = useRef(null)

  useEffect(() => {
    const sentinel = document.getElementById('top-sentinel')
    if (!sentinel) return

    const observer = new IntersectionObserver(
      ([entry]) => setSolid(!entry.isIntersecting),
      { rootMargin: '-48px 0px 0px 0px', threshold: 0 },
    )

    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)

    const lenis = getLenis()
    if (open) {
      lenis?.stop()
      window.setTimeout(() => closeButtonRef.current?.focus(), 80)
    } else {
      lenis?.start()
    }

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  useEffect(() => {
    if (open) return
    menuButtonRef.current?.focus({ preventScroll: true })
  }, [open])

  const handleLink = (event, href) => {
    event.preventDefault()
    setOpen(false)
    getLenis()?.start()
    window.setTimeout(() => scrollToId(href), 30)
  }

  return (
    <>
      <header className={`nav ${solid ? 'is-solid' : ''}`}>
        <div className="nav-inner shell">
          <a
            className="brand"
            href="#inicio"
            onClick={(event) => handleLink(event, '#inicio')}
            aria-label="Faty Catarroja, ir al inicio"
          >
            Faty <span>Catarroja</span>
          </a>

          <nav className="nav-links" aria-label="Navegación principal">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(event) => handleLink(event, item.href)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <a className="nav-phone" href={shop.whatsapp} target="_blank" rel="noreferrer">
              <Phone size={14} strokeWidth={1.5} aria-hidden="true" />
              <span>{shop.phoneDisplay}</span>
            </a>
            <a
              className="icon-btn nav-ig"
              href={shop.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram de Faty Catarroja"
            >
              <Camera size={16} strokeWidth={1.5} aria-hidden="true" />
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              className="menu-btn"
              aria-label="Abrir menú"
              aria-expanded={open}
              aria-controls="faty-menu"
              onClick={() => setOpen(true)}
            >
              <Menu size={22} strokeWidth={1.4} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="faty-menu"
            className="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menú"
            variants={menuVariants}
            initial="hidden"
            animate="show"
            exit="exit"
          >
            <div className="mobile-menu__top">
              <span className="brand">
                Faty <span>Catarroja</span>
              </span>
              <button
                ref={closeButtonRef}
                type="button"
                className="menu-btn is-close"
                aria-label="Cerrar menú"
                onClick={() => setOpen(false)}
              >
                <X size={24} strokeWidth={1.4} aria-hidden="true" />
              </button>
            </div>

            <nav className="mobile-menu__links" aria-label="Navegación móvil">
              {nav.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  variants={linkVariants}
                  onClick={(event) => handleLink(event, item.href)}
                >
                  <span className="mobile-menu__index">0{index + 1}</span>
                  {item.label}
                </motion.a>
              ))}
            </nav>

            <motion.div className="mobile-menu__foot" variants={linkVariants}>
              <a href={shop.whatsapp} target="_blank" rel="noreferrer">
                <Phone size={15} strokeWidth={1.5} aria-hidden="true" />
                WhatsApp · {shop.phoneDisplay}
              </a>
              <a href={shop.instagram} target="_blank" rel="noreferrer">
                <Camera size={15} strokeWidth={1.5} aria-hidden="true" />
                {shop.instagramHandle}
              </a>
              <p>
                {shop.address}
                <br />
                {shop.city}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
