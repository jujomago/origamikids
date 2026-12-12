import { Sparkles } from 'lucide-react'
import Reveal from './ui/Reveal'
import WhatsAppIcon from './WhatsAppIcon'
import { CraneOutline, FoldDashes } from './art/Figures'
import { trackWhatsApp } from '../lib/analytics'
import { WA_ALT_LINK, WA_GENERAL_LINK, WA_MESSAGES, waLink } from '../lib/whatsapp'
import { LOCATION } from '../lib/location'

export default function CtaSection() {
  return (
    <section id="inscripciones" className="pb-16 sm:pb-20 lg:pb-24">
      <div className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-ink px-6 py-14 text-paper shadow-lift sm:px-10 sm:py-16 lg:px-14 lg:py-20">
            <div
              className="pointer-events-none absolute -left-24 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-leaf/15 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-[360px] w-[360px] rounded-full bg-sun/20 blur-3xl"
              aria-hidden="true"
            />
            <FoldDashes className="pointer-events-none absolute left-0 top-0 h-full w-1/2 opacity-20" />

            <CraneOutline
              className="pointer-events-none absolute right-2 top-1/2 hidden w-52 -translate-y-1/2 rotate-12 text-sun/30 xl:block"
              title="Grulla de papel"
            />

            <div className="relative mx-auto max-w-2xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-paper/20 bg-paper/10 px-3.5 py-1.5 text-[0.7rem] font-extrabold uppercase tracking-[0.18em] text-sun">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Inscripciones
              </span>

              <h2 className="mt-6 text-[2.1rem] font-extrabold leading-[1.03] tracking-[-0.03em] sm:text-5xl lg:text-[3.25rem]">
                ¡Reserva tu lugar y ven a crear con nosotros!
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-paper/75 sm:text-lg">
                Los esperamos para compartir tres días llenos de creatividad, imaginación y
                diversión.
              </p>

              <div className="mt-8 flex flex-col items-center gap-4">
                <a
                  href={WA_GENERAL_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsApp('cta', 'general')}
                  className="btn group w-full !bg-sun !text-ink shadow-[0_6px_0_0_rgba(0,0,0,0.28)] hover:-translate-y-0.5 hover:!bg-[#ffd166] active:translate-y-1 active:shadow-none sm:w-auto sm:!px-8 sm:!py-4"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  Reservar mi cupo por WhatsApp
                </a>
                <p className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-sm text-paper/70">
                  <span>o escríbenos directamente al</span>
                  <a
                    href={waLink(WA_MESSAGES.general)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackWhatsApp('cta_phone', 'general')}
                    className="font-bold text-paper underline decoration-sun decoration-2 underline-offset-4 hover:text-sun"
                  >
                    679 67091
                  </a>
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                    <span className="text-paper/50">o al</span>
                    <a
                      href={WA_ALT_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackWhatsApp('cta_phone_alt', 'general')}
                      className="font-bold text-paper underline decoration-sun decoration-2 underline-offset-4 hover:text-sun"
                    >
                      729 48528
                    </a>
                  </span>
                </p>
              </div>

              <p className="mt-8 text-[0.7rem] font-bold uppercase tracking-[0.18em] text-paper/55">
                Taller de Origami · {LOCATION.shortLabel} · Diciembre 2026
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
