import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import Logo from './ui/Logo'
import { trackCta } from '../lib/analytics'

const links = [
  { label: 'El taller', href: '#aprender' },
  { label: 'Tu estilo', href: '#estilo' },
  { label: 'Información', href: '#informacion' },
  { label: 'Precios', href: '#precios' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-40 pt-3 sm:pt-4">
      <div className="container-page">
        <nav
          aria-label="Navegación principal"
          className={`relative flex items-center justify-between gap-3 rounded-full border-2 px-3 py-2.5 transition-all duration-300 sm:px-4 ${
            scrolled || open
              ? 'border-ink/15 bg-white/95 shadow-[0_5px_0_0_rgba(18,32,51,0.08)] backdrop-blur-xl'
              : 'border-ink/10 bg-white/85 shadow-[0_3px_0_0_rgba(18,32,51,0.05)] backdrop-blur-md'
          }`}
        >
          <a
            href="#inicio"
            className="rounded-full focus-visible:outline-offset-4"
            aria-label="Taller de Origami — ir al inicio"
          >
            <Logo />
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-full px-4 py-2 text-sm font-bold text-ink-soft transition-colors hover:bg-sun-soft hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="#inscripciones"
              onClick={() => trackCta('navbar', 'inscripciones')}
              className="btn-primary hidden !px-5 !py-3 sm:inline-flex"
            >
              Inscribirme
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="menu-movil"
              aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
              className="grid h-11 w-11 place-items-center rounded-full border-2 border-ink/15 bg-white text-ink shadow-[0_3px_0_0_rgba(18,32,51,0.08)] transition-colors hover:bg-sun-tint lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        <div
          id="menu-movil"
          className={`absolute inset-x-5 top-[calc(100%+0.5rem)] origin-top rounded-4xl border-2 border-ink/15 bg-white p-3 shadow-[0_6px_0_0_rgba(18,32,51,0.1)] transition-all duration-300 sm:inset-x-7 lg:hidden ${
            open
              ? 'pointer-events-auto translate-y-0 scale-100 opacity-100'
              : 'pointer-events-none -translate-y-2 scale-[0.98] opacity-0'
          }`}
        >
          <ul className="flex flex-col">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-bold text-ink-soft transition-colors hover:bg-sun-tint hover:text-ink"
                >
                  {link.label}
                  <ArrowUpRight className="h-4 w-4 text-ink-mute" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#inscripciones"
            onClick={() => {
              trackCta('navbar_mobile', 'inscripciones')
              setOpen(false)
            }}
            className="btn-primary mt-2 w-full"
          >
            Reservar mi cupo
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  )
}
