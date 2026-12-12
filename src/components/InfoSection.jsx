import { CalendarDays, Clock3, ExternalLink, MapPin, Sparkles, Timer, Users } from 'lucide-react'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import { Plane } from './art/Figures'
import AreaMap from './AreaMap'
import { trackMaps } from '../lib/analytics'
import { LOCATION, MAPS_URL } from '../lib/location'

const days = [
  { weekday: 'Mié', number: '16', tone: 'bg-sun-soft text-sun-deep' },
  { weekday: 'Jue', number: '17', tone: 'bg-coral-soft text-coral-deep' },
  { weekday: 'Vie', number: '18', tone: 'bg-sky-soft text-sky-deep' },
]

const details = [
  { icon: CalendarDays, label: 'Duración', value: '3 días' },
  { icon: Timer, label: 'Tiempo diario', value: '2 horas' },
  { icon: Users, label: 'Edad recomendada', value: '6 a 12 años' },
  { icon: MapPin, label: 'Modalidad', value: 'Presencial · Tarija' },
]

export default function InfoSection() {
  return (
    <section id="informacion" className="section-pad relative">
      <div className="container-page">
        <SectionHeading
          eyebrow="Información del taller"
          title="Tres tardes para crear sin apuro"
          description="Un espacio tranquilo para doblar, imaginar y compartir. Solo necesitas traer tus ganas de crear."
        />

        <Reveal delay={120}>
          <div className="relative mx-auto mt-12 max-w-5xl overflow-hidden rounded-[2.25rem] border border-ink/[0.08] bg-white shadow-lift lg:mt-14">
            <div className="grid lg:grid-cols-[1.08fr_0.92fr]">
              {/* Calendar side */}
              <div className="relative p-6 sm:p-9 lg:p-10">
                <div className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-[0.16em] text-ink-mute">
                  <CalendarDays className="h-4 w-4 text-coral-deep" aria-hidden="true" />
                  Fechas del taller
                </div>

                <div className="mt-5 grid grid-cols-3 gap-2.5 sm:gap-3">
                  {days.map((day) => (
                    <div
                      key={day.number}
                      className={`flex flex-col items-center rounded-2xl border border-ink/[0.06] px-2 pb-3 pt-4 ${day.tone}`}
                    >
                      <span className="text-[0.65rem] font-extrabold uppercase tracking-[0.18em]">
                        {day.weekday}
                      </span>
                      <span className="font-display text-4xl font-extrabold leading-none tracking-tight sm:text-5xl">
                        {day.number}
                      </span>
                      <span className="mt-1 text-[0.6rem] font-bold uppercase tracking-wider opacity-80">
                        dic
                      </span>
                    </div>
                  ))}
                </div>

                <p className="mt-4 text-sm font-semibold text-ink-soft">
                  Miércoles 16, jueves 17 y viernes 18 de diciembre de 2026.
                </p>

                <div className="mt-6 flex items-center gap-3 rounded-2xl bg-ink px-4 py-4 text-paper sm:justify-between sm:px-5">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-paper/10 text-sun">
                      <Clock3 className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-paper/60">
                        Horario
                      </p>
                      <p className="whitespace-nowrap text-[0.95rem] font-extrabold sm:text-lg">
                        4:00 PM a 6:00 PM
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full border border-paper/20 px-3 py-1.5 text-[0.65rem] font-extrabold uppercase tracking-wider text-paper/80 max-sm:hidden sm:inline-block">
                    2 h / día
                  </span>
                </div>

                <p className="mt-5 flex items-start gap-2 text-sm text-ink-mute">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-sun-deep" aria-hidden="true" />
                  No se necesita experiencia previa: empezamos desde los pliegues más simples.
                </p>

                <div
                  className="mt-6 hidden items-center gap-4 lg:flex"
                  aria-hidden="true"
                >
                  <Plane className="w-20 -rotate-6 opacity-90" />
                  <svg viewBox="0 0 140 40" className="h-10 w-28 text-ink/25" fill="none">
                    <path
                      d="M6 32C34 30 44 12 74 14c20 1 34 8 54 6"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeDasharray="2 7"
                    />
                  </svg>
                  <p className="font-hand text-xl text-ink-mute">¡Nos vemos!</p>
                </div>
              </div>

              {/* Details side */}
              <div className="relative border-t border-dashed border-ink/15 bg-paper-deep/50 p-6 sm:p-9 lg:border-l lg:border-t-0 lg:p-10">
                <span
                  className="absolute -top-3 left-1/2 h-6 w-6 -translate-x-1/2 rounded-full bg-paper lg:-left-3 lg:top-8 lg:translate-x-0"
                  aria-hidden="true"
                />
                <span
                  className="absolute -bottom-3 left-1/2 h-6 w-6 -translate-x-1/2 rounded-full bg-paper lg:-left-3 lg:bottom-8 lg:translate-x-0"
                  aria-hidden="true"
                />

                <h3 className="font-hand text-2xl text-ink-mute">Todo clarito:</h3>

                <dl className="mt-3 divide-y divide-dashed divide-ink/15">
                  {details.map((detail) => {
                    const Icon = detail.icon
                    return (
                      <div key={detail.label} className="flex items-center gap-3.5 py-4">
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink/[0.08] bg-white text-ink-soft">
                          <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <dt className="text-[0.65rem] font-extrabold uppercase tracking-[0.15em] text-ink-mute">
                            {detail.label}
                          </dt>
                          <dd className="mt-0.5 text-base font-extrabold text-ink">{detail.value}</dd>
                        </div>
                      </div>
                    )
                  })}
                </dl>

                <div className="mt-3 rounded-2xl border border-coral/20 bg-coral-tint px-4 py-3 text-sm font-semibold text-coral-deep">
                  Materiales básicos incluidos en el taller.
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={160}>
          <div
            id="ubicacion"
            className="mx-auto mt-8 max-w-5xl overflow-hidden rounded-[2.25rem] border border-ink/[0.08] bg-white p-6 shadow-lift sm:p-8 lg:mt-10 lg:p-10"
          >
            <div className="grid items-center gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
              <div>
                <div className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-[0.16em] text-ink-mute">
                  <MapPin className="h-4 w-4 text-coral-deep" aria-hidden="true" />
                  ¿Dónde nos vemos?
                </div>

                <h3 className="mt-4 text-2xl font-extrabold leading-tight tracking-[-0.02em] text-ink sm:text-[1.75rem]">
                  {LOCATION.street}
                </h3>

                <p className="mt-2 text-base font-bold text-ink-soft">
                  {LOCATION.neighborhood} · {LOCATION.city}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-ink-mute">
                  Zona sobre Av. Belgrano, entre Av. Julio Delio Echazú y Calle Godofredo Arnold.
                  Al confirmar tu inscripción te compartimos la ubicación exacta por WhatsApp.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackMaps('info')}
                    className="btn-primary group w-full sm:w-auto"
                  >
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    Ver zona en Google Maps
                    <ExternalLink
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>

              <AreaMap />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
