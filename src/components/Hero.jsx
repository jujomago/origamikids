import { useEffect, useState } from 'react'
import { ArrowRight, CalendarDays, Clock3, Scissors, Sparkles, Users } from 'lucide-react'
import Reveal from './ui/Reveal'
import { Plane } from './art/Figures'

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
          className="absolute inset-x-3 -bottom-4 -top-4 rotate-1 rounded-[2.5rem] border border-ink/10 bg-white/85 shadow-lift"
          aria-hidden="true"
        />

        <div className="relative z-10 overflow-hidden rounded-[1.9rem] border-[6px] border-white bg-ink shadow-[0_32px_60px_-34px_rgba(31,42,36,0.5)] ring-1 ring-ink/10">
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
        <span className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/80 px-4 py-2 text-xs font-bold text-ink-soft shadow-[0_10px_24px_-18px_rgba(31,42,36,0.5)]">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-leaf-soft text-leaf-deep">
            <Users className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          6 a 12 años
        </span>
        <span className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/80 px-4 py-2 text-xs font-bold text-ink-soft shadow-[0_10px_24px_-18px_rgba(31,42,36,0.5)]">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-coral-soft text-coral-deep">
            <Scissors className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          Materiales incluidos
        </span>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pb-10 pt-8 sm:pt-12 lg:pb-20 lg:pt-16">
      {/* Ambience */}
      <div
        className="pointer-events-none absolute -left-40 top-10 h-[420px] w-[420px] rounded-full bg-sun-soft/70 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-32 top-1/3 h-[380px] w-[380px] rounded-full bg-coral-soft/50 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ink/10 to-transparent"
        aria-hidden="true"
      />

      <div className="container-page relative grid items-center gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10">
        <div className="relative z-10">
          <Reveal>
            <span className="eyebrow">
              <span className="relative flex h-2 w-2">
                <span className="absolute inset-0 rounded-full bg-coral animate-ping opacity-60" />
                <span className="relative h-2 w-2 rounded-full bg-coral" />
              </span>
              16, 17 y 18 de diciembre · Presencial
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-5 text-[2.55rem] font-extrabold leading-[0.98] tracking-[-0.035em] sm:text-6xl lg:text-[4.15rem]">
              ¡Descubre el{' '}
              <span className="relative inline-block">
                maravilloso
                <svg
                  viewBox="0 0 300 24"
                  className="absolute -bottom-1 left-0 h-3 w-full text-sun"
                  aria-hidden="true"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M4 16C62 8 132 6 296 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{' '}
              mundo del <span className="text-coral-deep">Origami</span>!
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
              <a href="#precios" className="btn-primary group w-full sm:w-auto">
                ¡Quiero inscribirme!
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
              <a href="#aprender" className="btn-ghost w-full sm:w-auto">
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
