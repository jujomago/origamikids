import { ArrowUpRight, MapPin, MessageCircle } from 'lucide-react'
import Logo from './ui/Logo'
import WhatsAppIcon from './WhatsAppIcon'
import { LOCATION, MAPS_URL } from '../lib/location'
import { analyticsEnabled, trackMaps, trackWhatsApp } from '../lib/analytics'
import {
  WA_ALT_LINK,
  WA_GENERAL_LINK,
  WHATSAPP_ALT_DISPLAY,
  WHATSAPP_DISPLAY,
  waLink,
} from '../lib/whatsapp'

const footerLinks = [
  { label: 'El taller', href: '#aprender' },
  { label: 'Tu estilo', href: '#estilo' },
  { label: 'Información', href: '#informacion' },
  { label: 'Precios', href: '#precios' },
]

export default function Footer() {
  return (
    <footer className="border-t border-ink/[0.08] bg-paper">
      <div className="container-page pb-28 pt-12 sm:pb-24 sm:pt-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs font-hand text-3xl leading-tight text-ink-soft">
              Dobla, crea, decora y diviértete.
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-mute">
              Tres tardes para descubrir el origami, compartir en grupo y llevarse a casa un pedacito
              de papel convertido en arte.
            </p>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackMaps('footer')}
              className="mt-4 inline-flex items-start gap-2 text-sm font-semibold text-ink-soft transition-colors hover:text-ink"
            >
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-coral-deep" aria-hidden="true" />
              <span>{LOCATION.fullAddress}</span>
            </a>
          </div>

          <nav aria-label="Enlaces del pie de página">
            <h3 className="text-[0.7rem] font-extrabold uppercase tracking-[0.18em] text-ink-mute">
              Explora
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-sm font-semibold text-ink-soft transition-colors hover:text-ink"
                  >
                    {link.label}
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-ink-mute transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:pr-20">
            <h3 className="text-[0.7rem] font-extrabold uppercase tracking-[0.18em] text-ink-mute">
              Contacto
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={WA_GENERAL_LINK}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsApp('footer', 'general')}
                className="inline-flex items-center gap-2 rounded-full border border-leaf/20 bg-leaf-tint px-4 py-2.5 text-sm font-extrabold text-leaf-deep transition-colors hover:bg-leaf-soft"
              >
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp {WHATSAPP_DISPLAY}
              </a>
              <a
                href={WA_ALT_LINK}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsApp('footer', 'general_alt')}
                className="inline-flex items-center gap-2 rounded-full border border-leaf/20 bg-leaf-tint px-4 py-2.5 text-sm font-extrabold text-leaf-deep transition-colors hover:bg-leaf-soft"
              >
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp {WHATSAPP_ALT_DISPLAY}
              </a>
            </div>
            <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-ink-mute">
              <MessageCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              Atención por WhatsApp para consultas e inscripciones.
            </p>
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsApp('footer_link', 'general')}
              className="mt-4 inline-block text-sm font-bold text-ink underline decoration-sun decoration-2 underline-offset-4 hover:text-coral-deep"
            >
              Escribirnos ahora
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-dashed border-ink/10 pt-6 text-xs text-ink-mute sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
            <p>© 2026 Taller de Origami. Todos los derechos reservados.</p>
            {analyticsEnabled ? (
              <p className="text-[0.68rem] text-ink-mute/80">
                Usamos Google Analytics para mejorar esta página.
              </p>
            ) : null}
          </div>
          <p className="font-hand text-lg text-ink-mute">Hecho con papel, color e imaginación.</p>
        </div>
      </div>
    </footer>
  )
}
