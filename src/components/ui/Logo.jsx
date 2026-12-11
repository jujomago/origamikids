export default function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-ink/10 bg-paper-deep shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
        <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
          <polygon points="6,33 24,5 42,33 24,25" fill="#FF6B5E" />
          <polygon points="24,25 42,33 24,43 15,36" fill="#FFC845" />
          <polygon points="6,33 24,25 15,36" fill="#1F2A24" />
          <polygon points="24,25 30,29 24,32" fill="#FFF7EA" opacity=".75" />
        </svg>
      </span>
      <span className="leading-none">
        <span className="block font-sans text-[0.62rem] font-extrabold uppercase tracking-[0.24em] text-ink-mute">
          Taller de
        </span>
        <span className="mt-1 block font-display text-xl font-extrabold tracking-tight text-ink">
          Origami
        </span>
      </span>
    </span>
  )
}
