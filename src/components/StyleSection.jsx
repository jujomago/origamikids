import { Palette, Pencil, Sparkles } from 'lucide-react'
import Reveal from './ui/Reveal'
import { Butterfly, Crane, Flower } from './art/Figures'

const swatches = ['#FF3B63', '#FFC21F', '#2F9E5B', '#1F5FA8', '#7B5AE0', '#122033']

function PencilStick({ color, className = '' }) {
  return (
    <svg viewBox="0 0 24 120" className={className} aria-hidden="true">
      <rect x="4" y="22" width="16" height="82" rx="3" fill={color} />
      <rect x="4" y="22" width="5" height="82" rx="2.5" fill="#fff" opacity=".22" />
      <path d="M4 22h16l-8 14z" fill={color} />
      <path d="M4 104h16l-8 12z" fill="#F5E6CE" />
      <path d="M10 110h4l-2 6z" fill="#122033" />
      <rect x="2" y="96" width="20" height="8" rx="2" fill="#C3CDD9" />
    </svg>
  )
}

function ColorCard() {
  return (
    <div className="absolute bottom-[3%] left-[-2%] z-30 w-[46%] -rotate-6 rounded-3xl border border-ink/10 bg-paper p-4 shadow-lift">
      <p className="font-hand text-xl leading-none text-ink">Elige tus colores</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {swatches.map((color) => (
          <span
            key={color}
            className="h-5 w-5 rounded-full border border-ink/10"
            style={{ backgroundColor: color }}
            aria-hidden="true"
          />
        ))}
      </div>
      <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-sun-soft px-2 py-1 text-[0.6rem] font-extrabold uppercase tracking-wider text-sun-deep">
        <Sparkles className="h-3 w-3" aria-hidden="true" />
        Opcional
      </span>
    </div>
  )
}

export default function StyleSection() {
  return (
    <section id="estilo" className="relative py-10 sm:py-14">
      <div className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-ink px-6 py-12 text-paper shadow-lift sm:px-10 sm:py-16 lg:px-14 lg:py-20">
            {/* Texture + glow */}
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-sun/15 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-sky/10 blur-3xl"
              aria-hidden="true"
            />
            <svg
              viewBox="0 0 400 400"
              className="pointer-events-none absolute right-0 top-0 h-full w-1/2 opacity-[0.12]"
              aria-hidden="true"
              preserveAspectRatio="xMaxYMin slice"
            >
              <g fill="none" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="5 9">
                <path d="M120 0 L400 280 M0 120 L280 400 M280 0 L400 120 M0 280 L120 400" />
                <circle cx="300" cy="90" r="150" />
              </g>
            </svg>

            <div className="relative grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-paper/20 bg-paper/10 px-3.5 py-1.5 text-[0.7rem] font-extrabold uppercase tracking-[0.18em] text-sun">
                  <Palette className="h-3.5 w-3.5" aria-hidden="true" />
                  Tu toque personal
                </span>

                <h2 className="mt-6 text-[2.1rem] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-5xl lg:text-[3.4rem]">
                  ¡Dale tu{' '}
                  <span className="relative inline-block text-sun">
                    propio
                    <svg
                      viewBox="0 0 200 16"
                      className="absolute -bottom-1 left-0 h-2.5 w-full"
                      aria-hidden="true"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M2 11C48 4 108 3 198 8"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="5"
                        strokeLinecap="round"
                        opacity=".7"
                      />
                    </svg>
                  </span>{' '}
                  estilo!
                </h2>

                <p className="mt-6 max-w-lg text-base leading-relaxed text-paper/75 sm:text-lg">
                  Cada figura es una oportunidad para dejar volar tu imaginación. Además de
                  aprender a doblar papel, podrás personalizar y decorar tus creaciones con tus
                  propios colores.
                </p>

                <div className="mt-8 rounded-3xl border border-paper/10 bg-paper p-5 text-ink shadow-lift sm:p-6">
                  <p className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-[0.14em] text-ink-mute">
                    <Pencil className="h-4 w-4 text-coral-deep" aria-hidden="true" />
                    Sobre los materiales
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft sm:text-base">
                    Los materiales básicos, principalmente hojas de papel, están incluidos en el
                    taller. Si deseas decorar tus figuras, puedes traer tus colores, marcadores o
                    lápices de color.{' '}
                    <span className="font-bold text-ink">¡Es totalmente opcional!</span>
                  </p>
                </div>
              </div>

              {/* Decorated paper collage */}
              <div className="relative mx-auto aspect-[5/5.4] w-full max-w-[420px]">
                <div
                  className="absolute inset-x-[6%] top-[4%] h-[74%] -rotate-6 rounded-[2rem] border border-white/20 bg-white shadow-lift"
                  aria-hidden="true"
                />
                <div
                  className="absolute inset-x-[10%] top-[8%] h-[70%] -rotate-6 rounded-[1.6rem] border border-dashed border-ink/15"
                  aria-hidden="true"
                />
                <Crane className="absolute left-[10%] top-[5%] z-10 w-[66%] -rotate-6 drop-shadow-[0_20px_25px_rgba(0,0,0,0.25)]" />

                {/* Painted details around the crane */}
                <div className="absolute left-[14%] top-[12%] z-20 flex gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-sun" />
                  <span className="h-2.5 w-2.5 rounded-full bg-sky" />
                  <span className="h-2.5 w-2.5 rounded-full bg-grape" />
                </div>

                <div className="absolute bottom-[1%] right-[-3%] z-20 w-[48%] rotate-6 rounded-[1.75rem] border border-ink/10 bg-sky-tint p-3 shadow-lift">
                  <Butterfly className="w-full" title="Mariposa decorada" />
                  <span className="mt-1 block text-center font-hand text-lg leading-none text-sky-deep">
                    con tus colores
                  </span>
                </div>

                <Flower
                  tone="coral"
                  stem={false}
                  className="absolute right-[3%] top-[3%] z-30 w-[21%] rotate-12 drop-shadow-[0_10px_14px_rgba(0,0,0,0.3)] animate-float-slow"
                />
                <Flower
                  tone="grape"
                  stem={false}
                  className="absolute bottom-[30%] left-[0%] z-30 w-[17%] -rotate-12 drop-shadow-[0_10px_14px_rgba(0,0,0,0.3)] animate-float"
                />

                <PencilStick color="#FFC21F" className="absolute -right-2 bottom-[6%] z-30 h-32 rotate-[18deg]" />
                <PencilStick color="#FF3B63" className="absolute -right-8 bottom-[4%] z-20 h-28 rotate-[30deg]" />
                <PencilStick color="#2E74BC" className="absolute -right-12 bottom-[2%] z-10 h-24 rotate-[42deg]" />

                <ColorCard />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
