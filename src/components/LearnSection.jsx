import { ArrowUpRight } from 'lucide-react'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import { FoldRhombus, FoldTriangleLavender, ParallaxShape } from './ui/PaperShapes'
import { Boat, Crane, Flower, Frog } from './art/Figures'

const items = [
  {
    title: 'Animales de papel',
    description:
      'Ranas que saltan, zorros y mariposas. Aprende los pliegues base para crear tus animales favoritos.',
    figure: Frog,
    tone: 'leaf',
    label: '01',
    bg: 'bg-leaf-tint',
    accent: 'text-leaf-deep',
    ring: 'group-hover:border-leaf/40',
  },
  {
    title: 'Flores y plantas',
    description:
      'Tulipanes, flores y hojas que nunca se marchitan. Arma tu propio jardín de papel y coloréalo a tu gusto.',
    figure: Flower,
    tone: 'coral',
    label: '02',
    bg: 'bg-coral-tint',
    accent: 'text-coral-deep',
    ring: 'group-hover:border-coral/40',
  },
  {
    title: 'Barquitos y aviones',
    description:
      'Barcos para navegar y aviones para volar. Figuras clásicas que siempre sorprenden a todos en casa.',
    figure: Boat,
    tone: 'sky',
    label: '03',
    bg: 'bg-sky-tint',
    accent: 'text-sky-deep',
    ring: 'group-hover:border-sky/40',
  },
  {
    title: 'Otras figuras creativas',
    description:
      'Corazones, estrellas, cadenas y más. Combina lo aprendido y crea figuras únicas con tu propio sello.',
    figure: Crane,
    tone: 'sun',
    label: '04',
    bg: 'bg-sun-tint',
    accent: 'text-sun-deep',
    ring: 'group-hover:border-sun/50',
  },
]

export default function LearnSection() {
  return (
    <section id="aprender" className="section-pad relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 hidden xl:block" aria-hidden="true">
        <ParallaxShape speed={62} tilt={2.4} className="-left-16 top-24 h-40 w-40">
          <FoldTriangleLavender className="h-full w-full rotate-[16deg] opacity-60" />
        </ParallaxShape>
        <ParallaxShape speed={-48} tilt={-2} className="-right-12 bottom-10 h-36 w-36">
          <FoldRhombus className="h-full w-full -rotate-12 opacity-60" />
        </ParallaxShape>
      </div>

      <div className="container-page relative z-10">
        <SectionHeading
          eyebrow="¿Qué aprenderán?"
          title="¡De una hoja de papel a una gran creación!"
          description="Cuatro mundos para explorar con las manos. Cada día suman pliegues nuevos y se llevan a casa sus propias figuras."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {items.map((item, index) => {
            const Figure = item.figure
            return (
              <Reveal key={item.title} delay={index * 80} className="h-full">
                <article
                  className={`group relative flex h-full flex-col overflow-hidden rounded-[1.9rem] border border-ink/[0.07] bg-white shadow-paper transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift ${item.ring}`}
                >
                  <div className={`relative ${item.bg} px-5 pb-2 pt-6`}>
                    <span
                      className={`absolute left-4 top-4 text-[0.65rem] font-extrabold tracking-[0.2em] ${item.accent}`}
                      aria-hidden="true"
                    >
                      {item.label}
                    </span>
                    <Figure
                      className="mx-auto h-36 w-full max-w-[11rem] transition-transform duration-500 group-hover:-rotate-3 group-hover:scale-105"
                      title={item.title}
                    />
                    <span
                      className="washi-tape absolute -bottom-2 left-1/2 h-4 w-20 -translate-x-1/2 -rotate-2"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="flex flex-1 flex-col gap-2 px-5 pb-6 pt-5">
                    <h3 className="text-lg font-extrabold leading-tight tracking-[-0.01em]">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-ink-soft">{item.description}</p>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={120}>
          <p className="mt-9 flex items-center justify-center gap-2 text-center font-hand text-2xl text-ink-mute">
            <ArrowUpRight className="h-5 w-5 text-coral" aria-hidden="true" />
            y muchas figuras más para descubrir
          </p>
        </Reveal>
      </div>
    </section>
  )
}
