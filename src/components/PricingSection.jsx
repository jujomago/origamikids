import { Check, Cookie, MessageCircle, Scissors } from 'lucide-react'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import { FoldSquare, FoldTriangle, ParallaxShape } from './ui/PaperShapes'
import WhatsAppIcon from './WhatsAppIcon'
import { trackWhatsApp } from '../lib/analytics'
import { WA_MESSAGES, waLink } from '../lib/whatsapp'

const plans = [
  {
    id: 'taller',
    tag: 'Opción 1',
    name: 'Taller',
    description: 'La experiencia completa de tres tardes creativas.',
    price: 'Bs 80',
    note: 'los 3 días',
    accent: 'coral',
    icon: Scissors,
    features: [
      'Tres días de clases.',
      'Materiales incluidos.',
      'Todas las creaciones para llevar a casa.',
    ],
    cta: 'Inscribirme por WhatsApp',
    message: WA_MESSAGES.taller,
    accentBar: 'bg-sky',
    iconTone: 'bg-sky-soft text-sky-deep',
    checkTone: 'text-sky-deep',
    fold: 'bg-sky-soft/50',
  },
  {
    id: 'merienda',
    tag: 'Opción 2',
    name: 'Taller + merienda',
    description: 'Todo el taller, más una merienda para recargar energía.',
    price: 'Bs 90',
    note: 'los 3 días',
    accent: 'leaf',
    icon: Cookie,
    features: [
      'Tres días de clases.',
      'Materiales incluidos.',
      'Todas las creaciones para llevar a casa.',
      'Merienda incluida durante el taller.',
    ],
    cta: 'Inscribirme con merienda',
    message: WA_MESSAGES.merienda,
    accentBar: 'bg-leaf',
    iconTone: 'bg-leaf-soft text-leaf-deep',
    checkTone: 'text-leaf-deep',
    fold: 'bg-leaf-soft/50',
  },
]

export default function PricingSection() {
  return (
    <section id="precios" className="section-pad relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 hidden xl:block" aria-hidden="true">
        <ParallaxShape speed={-56} tilt={-2.6} className="-left-14 top-32 h-44 w-44">
          <FoldSquare className="h-full w-full rotate-12 opacity-55" />
        </ParallaxShape>
        <ParallaxShape speed={64} tilt={2.4} className="-right-12 bottom-24 h-40 w-40">
          <FoldTriangle className="h-full w-full -rotate-12 opacity-65" />
        </ParallaxShape>
      </div>

      <div className="container-page relative z-10">
        <SectionHeading
          eyebrow="Precios"
          title="Elige tu opción y reserva tu lugar"
          description="Dos formas de vivir el taller. Elige la que mejor se acomode a tu familia."
        />

        <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2 lg:mt-14">
          {plans.map((plan, index) => {
            const Icon = plan.icon
            return (
              <Reveal key={plan.name} delay={index * 100} className="h-full">
                <article className="relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-ink/[0.08] bg-white p-6 shadow-paper transition-shadow duration-300 hover:shadow-lift sm:p-8">
                  <span
                    className={`absolute inset-x-7 top-0 h-1.5 rounded-b-full ${plan.accentBar}`}
                    aria-hidden="true"
                  />
                  <span
                    className={`absolute right-0 top-0 h-20 w-20 [clip-path:polygon(100%_0,0_0,100%_100%)] ${plan.fold}`}
                    aria-hidden="true"
                  />

                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full border border-ink/10 bg-paper px-3 py-1.5 text-[0.65rem] font-extrabold uppercase tracking-[0.16em] text-ink-soft">
                      {plan.tag}
                    </span>
                    <span className={`grid h-11 w-11 place-items-center rounded-2xl ${plan.iconTone}`}>
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="mt-6 text-2xl font-extrabold tracking-[-0.02em]">{plan.name}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{plan.description}</p>

                  <div className="mt-6 flex items-end gap-2 border-b border-dashed border-ink/15 pb-6">
                    <span className="font-display text-5xl font-extrabold leading-none tracking-[-0.03em]">
                      {plan.price}
                    </span>
                    <span className="pb-1 text-sm font-semibold text-ink-mute">{plan.note}</span>
                  </div>

                  <ul className="mt-6 flex flex-1 flex-col gap-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm text-ink-soft">
                        <span
                          className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-paper-deep ${plan.checkTone}`}
                        >
                          <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={waLink(plan.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackWhatsApp('pricing', plan.id)}
                    className="btn-whatsapp mt-7 w-full !text-sm"
                  >
                    <WhatsAppIcon className="h-[18px] w-[18px]" />
                    {plan.cta}
                  </a>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={150}>
          <p className="mt-8 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-sm text-ink-mute">
            <MessageCircle className="h-4 w-4 text-leaf-deep" aria-hidden="true" />
            ¿Tienes dudas? Escríbenos por WhatsApp al
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsApp('pricing', 'general')}
              className="font-bold text-ink underline decoration-sun decoration-2 underline-offset-4 hover:text-leaf-deep"
            >
              679 67091
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
