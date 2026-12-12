import { useEffect, useRef } from 'react'

/* Figuras geométricas de papel reutilizables. */

export function FoldTriangle({ className = '' }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <polygon points="100,12 190,190 10,190" fill="#FFEDB4" />
      <polygon points="100,12 100,190 10,190" fill="#FFD870" />
      <path
        d="M100 12 L100 190"
        stroke="#E0A800"
        strokeWidth="2"
        strokeDasharray="6 8"
        opacity=".6"
      />
    </svg>
  )
}

export function FoldSquare({ className = '' }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <rect x="20" y="20" width="160" height="160" rx="8" fill="#D6E7F8" />
      <polygon points="20,20 180,20 100,100" fill="#B7D9F5" />
      <polygon points="20,20 100,100 20,180" fill="#9CC4EE" />
      <path
        d="M20 180 L100 100 L180 180"
        fill="none"
        stroke="#1F5FA8"
        strokeWidth="2"
        strokeDasharray="5 7"
        opacity=".35"
      />
      <path
        d="M20 20 L180 180"
        stroke="#1F5FA8"
        strokeWidth="2"
        strokeDasharray="5 7"
        opacity=".28"
      />
    </svg>
  )
}

export function FoldRhombus({ className = '' }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <polygon points="100,10 190,100 100,190 10,100" fill="#D3F2E0" />
      <polygon points="100,10 190,100 100,100" fill="#A8E6C3" />
      <polygon points="100,100 100,190 10,100" fill="#7FD9A6" />
      <path
        d="M100 10 L100 190 M10 100 L190 100"
        stroke="#196B3B"
        strokeWidth="2"
        strokeDasharray="5 7"
        opacity=".4"
      />
    </svg>
  )
}

export function FoldTriangleLavender({ className = '' }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <polygon points="20,180 100,20 180,180" fill="#E6DEFF" />
      <polygon points="100,20 100,180 20,180" fill="#C3B4F4" />
      <path
        d="M100 20 L100 180"
        stroke="#4B2FA8"
        strokeWidth="2"
        strokeDasharray="5 7"
        opacity=".4"
      />
    </svg>
  )
}

/*
 * Un solo listener de scroll y un solo requestAnimationFrame para todas las
 * figuras. Cada figura se registra aquí al montarse.
 */
const shapes = new Set()
let frame = 0
let listening = false
let prefersReduced = false
let media

function schedule() {
  if (frame) return
  frame = requestAnimationFrame(paint)
}

function paint() {
  frame = 0

  shapes.forEach(({ outer, inner, speed, tilt }) => {
    if (!outer || !inner) return

    if (prefersReduced) {
      inner.style.transform = ''
      return
    }

    const rect = outer.getBoundingClientRect()
    const progress = Math.max(
      -1.15,
      Math.min(1.15, (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight),
    )

    inner.style.transform = `translate3d(0, ${(progress * speed).toFixed(1)}px, 0) rotate(${(
      progress * tilt
    ).toFixed(2)}deg)`
  })
}

function subscribe(shape) {
  if (!media) {
    media = window.matchMedia('(prefers-reduced-motion: reduce)')
    prefersReduced = media.matches
    media.addEventListener('change', (event) => {
      prefersReduced = event.matches
      schedule()
    })
  }

  shapes.add(shape)

  if (!listening) {
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    listening = true
  }

  schedule()

  return () => {
    shapes.delete(shape)
    if (!shapes.size && listening) {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      listening = false
    }
  }
}

/**
 * Envuelve una figura y la desplaza suavemente con el scroll.
 * `speed` positivo la mueve en un sentido y negativo en el contrario;
 * `tilt` añade una leve rotación mientras recorre la pantalla.
 * Con `prefers-reduced-motion` la figura se queda quieta.
 */
export function ParallaxShape({ children, speed = 60, tilt = 2.5, className = '' }) {
  const outerRef = useRef(null)
  const innerRef = useRef(null)

  useEffect(() => {
    return subscribe({
      outer: outerRef.current,
      inner: innerRef.current,
      speed,
      tilt,
    })
  }, [speed, tilt])

  return (
    <div ref={outerRef} className={`pointer-events-none absolute ${className}`} aria-hidden="true">
      <div ref={innerRef} className="h-full w-full will-change-transform">
        {children}
      </div>
    </div>
  )
}
