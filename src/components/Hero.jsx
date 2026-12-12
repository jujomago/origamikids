import { useEffect, useState } from 'react'
import { ArrowRight, CalendarDays, Clock3, MapPin, Scissors, Sparkles, Users } from 'lucide-react'
import Reveal from './ui/Reveal'
import {
  FoldRhombus,
  FoldSquare,
  FoldTriangle,
  FoldTriangleLavender,
  ParallaxShape,
} from './ui/PaperShapes'
import { Plane } from './art/Figures'
import { LOCATION } from '../lib/location'
import { trackCta } from '../lib/analytics'

function HeroVideo() {
  const [autoPlay, setAutoPlay] = useState(true)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setAutoPlay(!query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  return (
    <div className="relative mx-auto w-full min-w-0 max-w-[620px] px-2 sm:px-4">
      <p className="relative z-20 mb-4 flex items-center justify-center gap-2 font-hand text-2xl text-ink-soft sm:justify-start sm:pl-6">
        <Sparkles className="h-5 w-5 shrink-0 text-coral" aria-hidden="true" />
        Así se vive el taller
        <svg
          viewBox="0 0 80 22"
          className="hidden h-5 w-16 text-ink/30 sm:block"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M2 4c22 1 38 6 54 14"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="2 6"
          />
        </svg>
        <Plane className="hidden w-14 -rotate-6 sm:block" />
      </p>

      <div className="relative">
        <div
          className="absolute inset-x-3 -bottom-4 -top-4 rotate-1 rounded-[2.5rem] border-2 border-ink/10 bg-sun-soft/70"
          aria-hidden="true"
        />

        <div className="relative z-10 overflow-hidden rounded-[1.9rem] border-[6px] border-white bg-ink shadow-[0_8px_0_0_rgba(18,32,51,0.14),0_32px_60px_-34px_rgba(18,32,51,0.45)] ring-2 ring-ink/10">
          <video
            className="aspect-video w-full max-w-full"
            poster="/videoHero-poster.jpg"
            autoPlay={autoPlay}
            muted
            loop
            playsInline
            controls
            preload="metadata"
            aria-label="Video de presentación del taller de origami para niños"
          >
            <source src="/videoHero-web.mp4" type="video/mp4" />
            Tu navegador no puede reproducir el video.{' '}
            <a href="/videoHero-web.mp4" className="underline">
              Descárgalo aquí
            </a>
            .
          </video>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:mt-9">
        <span className="inline-flex items-center gap-2 rounded-full border-2 border-ink/10 bg-white px-4 py-2 text-xs font-bold text-ink-soft shadow-[0_3px_0_0_rgba(18,32,51,0.07)]">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-leaf-soft text-leaf-deep">
            <Users className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          6 a 12 años
        </span>
        <span className="inline-flex items-center gap-2 rounded-full border-2 border-ink/10 bg-white px-4 py-2 text-xs font-bold text-ink-soft shadow-[0_3px_0_0_rgba(18,32,51,0.07)]">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-coral-soft text-coral-deep">
            <Scissors className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          Materiales incluidos
        </span>
      </div>
    </div>
  )
}

function HeroShapes() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Triángulo doblado */}
      <ParallaxShape speed={78} tilt={3.4} className="-left-24 -top-16 h-64 w-64 sm:h-80 sm:w-80">
        <FoldTriangle className="h-full w-full rotate-[18deg] opacity-60 sm:opacity-80" />
      </ParallaxShape>

      {/* Cuadrado doblado */}
      <ParallaxShape
        speed={-64}
        tilt={-2.8}
        className="-right-24 top-24 hidden h-60 w-60 lg:block lg:h-64 lg:w-64"
      >
        <FoldSquare className="h-full w-full -rotate-12 opacity-70" />
      </ParallaxShape>

      {/* Rombo doblado */}
      <ParallaxShape
        speed={54}
        tilt={2.2}
        className="-left-12 bottom-0 h-44 w-44 sm:h-56 sm:w-56"
      >
        <FoldRhombus className="h-full w-full rotate-12 opacity-60 sm:opacity-70" />
      </ParallaxShape>

      {/* Triángulo lavanda */}
      <ParallaxShape
        speed={-70}
        tilt={-3}
        className="-right-14 bottom-6 h-40 w-40 sm:h-52 sm:w-52"
      >
        <FoldTriangleLavender className="h-full w-full -rotate-6 opacity-60 sm:opacity-70" />
      </ParallaxShape>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pb-10 pt-8 sm:pt-12 lg:pb-20 lg:pt-16">
      <HeroShapes />

      <div className="container-page relative grid items-center gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10">
        <div className="relative z-10">
          <Reveal>
            <span className="eyebrow">
              <span className="relative flex h-2 w-2">
                <span className="absolute inset-0 rounded-full bg-leaf animate-ping opacity-60" />
                <span className="relative h-2 w-2 rounded-full bg-leaf" />
              </span>
              16, 17 y 18 de diciembre · Presencial · Tarija
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-5 text-[2.6rem] font-extrabold leading-[0.98] tracking-[-0.02em] sm:text-[3.5rem] lg:text-[4rem]">
              ¡Descubre el{' '}
              <span className="relative inline-block">
                maravilloso
                <svg
                  viewBox="0 0 300 24"
                  className="absolute -bottom-1 left-0 h-3.5 w-full text-sun"
                  aria-hidden="true"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M4 16C62 8 132 6 296 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="9"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{' '}
              mundo del{' '}
              <span className="relative mt-1 inline-block -rotate-1 rounded-2xl border-2 border-ink bg-sun px-3 pb-1 text-ink shadow-[5px_5px_0_0_#122033]">
                Origami!
              </span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
              Aprende a transformar simples hojas de papel en increíbles figuras. Tres días de
              creatividad, imaginación y diversión.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#precios"
                onClick={() => trackCta('hero', 'precios')}
                className="btn-primary group w-full sm:w-auto"
              >
                ¡Quiero inscribirme!
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
              <a
                href="#aprender"
                onClick={() => trackCta('hero', 'aprender')}
                className="btn-ghost w-full sm:w-auto"
              >
                Conocer el taller
              </a>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <dl className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-semibold text-ink-soft">
              <div className="flex items-center gap-2">
                <CalendarDays className="h-4 w-4 text-coral-deep" aria-hidden="true" />
                <dt className="sr-only">Duración</dt>
                <dd>3 días</dd>
              </div>
              <div className="flex items-center gap-2">
                <Clock3 className="h-4 w-4 text-sky-deep" aria-hidden="true" />
                <dt className="sr-only">Horario</dt>
                <dd>4:00 a 6:00 PM</dd>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-sun-deep" aria-hidden="true" />
                <dt className="sr-only">Nivel</dt>
                <dd>Desde cero, sin experiencia</dd>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-leaf-deep" aria-hidden="true" />
                <dt className="sr-only">Ubicación</dt>
                <dd>
                  <a
                    href="#ubicacion"
                    className="underline decoration-sun decoration-2 underline-offset-4 hover:text-ink"
                  >
                    {LOCATION.shortLabel}
                  </a>
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <Reveal delay={160} className="relative min-w-0">
          <HeroVideo />
        </Reveal>
      </div>
    </section>
  )
}
