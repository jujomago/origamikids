import { useEffect, useRef } from 'react'

/**
 * Avión de papel amarillo que vuela solo, de izquierda a derecha,
 * subiendo y bajando por toda la pantalla en un bucle continuo.
 */
export default function FlightPlane() {
  const planeRef = useRef(null)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const FLIGHT_MS = 17000
    let frame = 0
    let start = performance.now()

    const tick = (now) => {
      frame = requestAnimationFrame(tick)
      const el = planeRef.current
      if (!el) return

      if (media.matches) {
        el.style.opacity = '0'
        return
      }

      const vw = window.innerWidth
      const vh = window.innerHeight
      const p = ((now - start) % FLIGHT_MS) / FLIGHT_MS

      const x = -90 + p * (vw + 180)
      const phase = p * Math.PI * 3 + 0.4
      const amplitude = vh * 0.24
      const y = vh * 0.52 + Math.sin(phase) * amplitude

      // Inclina el avión siguiendo la dirección real del vuelo.
      const dy = Math.cos(phase) * amplitude * Math.PI * 3
      const angle = Math.atan(dy / (vw + 180)) * (180 / Math.PI) * 0.38

      // Se desvanece al entrar y salir por los bordes.
      const edge = Math.min(1, p * 10, (1 - p) * 10)

      el.style.setProperty('--plane-x', `${x.toFixed(1)}px`)
      el.style.setProperty('--plane-y', `${y.toFixed(1)}px`)
      el.style.setProperty('--plane-r', `${angle.toFixed(1)}deg`)
      el.style.opacity = (0.2 + 0.75 * edge).toFixed(2)
    }

    frame = requestAnimationFrame(tick)
    const restart = () => {
      start = performance.now()
    }
    const onVisibility = () => {
      if (!document.hidden) restart()
    }

    window.addEventListener('resize', restart)
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', restart)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden motion-reduce:hidden"
      aria-hidden="true"
    >
      <div
        ref={planeRef}
        className="absolute left-0 top-0 opacity-0 will-change-transform"
        style={{ transform: 'translate3d(var(--plane-x, -100px), var(--plane-y, 45vh), 0)' }}
      >
        <div className="relative" style={{ transform: 'rotate(var(--plane-r, -6deg))' }}>
          <svg
            viewBox="0 0 1131.53 379.304"
            className="h-auto w-24 drop-shadow-[0_10px_12px_rgba(18,32,51,0.22)] sm:w-28"
          >
            <g strokeLinejoin="round">
              <polygon
                points="72.008,0 274.113,140.173 274.113,301.804 390.796,221.102 601.682,367.302 1131.53,0.223"
                fill="#FFD34D"
              />
              <polygon
                points="1131.53,0.223 274.113,140.173 274.113,301.804 390.796,221.102"
                fill="#F2AE12"
              />
              <path
                d="M1131.53 0.223 L390.796 221.102 L601.682 367.302"
                fill="none"
                stroke="#B77900"
                strokeWidth="5"
                strokeLinejoin="round"
                opacity=".3"
              />
              <path
                d="M274.113 140.173 L274.113 301.804"
                fill="none"
                stroke="#B77900"
                strokeWidth="4"
                opacity=".22"
              />
            </g>
          </svg>
        </div>
      </div>
    </div>
  )
}
