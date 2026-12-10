import { useEffect, useRef } from 'react'
import { ArrowUpRight, Star } from 'lucide-react'
import gsap from 'gsap'

export function ArrowLink({ href, children, className = '', ...props }) {
  return (
    <a href={href} className={`arrow-link ${className}`.trim()} {...props}>
      <span>{children}</span>
      <ArrowUpRight size={15} strokeWidth={1.4} aria-hidden="true" />
    </a>
  )
}

export function Stars({ size = 13, className = '' }) {
  return (
    <span
      className={`stars ${className}`.trim()}
      role="img"
      aria-label="5 de 5 estrellas"
    >
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          size={size}
          strokeWidth={1.2}
          fill="currentColor"
          aria-hidden="true"
        />
      ))}
    </span>
  )
}

export function Magnetic({ children, className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (window.matchMedia('(hover: none)').matches) return

    const xTo = gsap.quickTo(element, 'x', { duration: 0.5, ease: 'power3' })
    const yTo = gsap.quickTo(element, 'y', { duration: 0.5, ease: 'power3' })

    const onMove = (event) => {
      const bounds = element.getBoundingClientRect()
      xTo((event.clientX - bounds.left - bounds.width / 2) * 0.18)
      yTo((event.clientY - bounds.top - bounds.height / 2) * 0.18)
    }

    const onLeave = () => {
      xTo(0)
      yTo(0)
    }

    element.addEventListener('mousemove', onMove)
    element.addEventListener('mouseleave', onLeave)

    return () => {
      element.removeEventListener('mousemove', onMove)
      element.removeEventListener('mouseleave', onLeave)
      gsap.killTweensOf(element)
    }
  }, [])

  return (
    <span ref={ref} className={`magnetic ${className}`.trim()}>
      {children}
    </span>
  )
}
