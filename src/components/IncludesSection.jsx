import { CalendarHeart, Check, Home, ListChecks, PackageOpen, Sparkles } from 'lucide-react'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import { PaperFan } from './art/Figures'

const benefits = [
  {
    icon: CalendarHeart,
    text: 'Tres días de actividades creativas.',
    tone: 'bg-coral-soft text-coral-deep',
  },
  {
    icon: PackageOpen,
    text: 'Materiales básicos incluidos.',
    tone: 'bg-sun-soft text-sun-deep',
  },
  {
    icon: ListChecks,
    text: 'Aprendizaje práctico paso a paso.',
    tone: 'bg-sky-soft text-sky-deep',
  },
  {
    icon: Home,
    text: 'Todas las figuras realizadas se las llevan a casa.',
    tone: 'bg-leaf-soft text-leaf-deep',
  },
  {
    icon: Sparkles,
    text: 'Actividades para desarrollar creatividad, concentración y habilidades manuales.',
    tone: 'bg-grape-soft text-grape-deep',
  },
]

export default function IncludesSection() {
  return (
    <section className="relative overflow-hidden bg-paper-deep/60 py-16 sm:py-20 lg:py-24">
      <div className="container-page">
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="relative">
            <SectionHeading
              eyebrow="¿Qué incluye?"
              title="Todo listo para empezar a doblar"
              align="left"
              description="Solo tienes que llegar con ganas de crear. Lo demás ya está sobre la mesa."
            />

            <Reveal delay={160}>
              <div className="relative mt-8 flex items-center gap-4">
                <PaperFan className="h-24 w-24 shrink-0 rotate-[-12deg] drop-shadow-[0_14px_18px_rgba(31,42,36,0.16)]" />
                <p className="max-w-[13rem] font-hand text-2xl leading-tight text-ink-soft">
                  ¡Las mejores ideas nacen doblando papel!
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={100}>
            <div className="rounded-[2rem] border border-ink/[0.07] bg-white p-2 shadow-lift sm:p-3">
              <ul className="divide-y divide-dashed divide-ink/10">
                {benefits.map((benefit) => {
                  const Icon = benefit.icon
                  return (
                    <li key={benefit.text} className="group flex items-center gap-3.5 px-3 py-4 sm:px-4">
                      <span
                        className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${benefit.tone}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <p className="flex-1 text-sm font-semibold leading-snug text-ink sm:text-base">
                        {benefit.text}
                      </p>
                      <Check
                        className="h-5 w-5 shrink-0 text-leaf opacity-40 transition-opacity group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    </li>
                  )
                })}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
