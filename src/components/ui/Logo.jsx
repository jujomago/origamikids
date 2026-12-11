export default function Logo() {
  return (
    <span className="flex items-center gap-3">
      <span className="relative grid h-11 w-11 shrink-0 -rotate-3 place-items-center rounded-2xl border-2 border-ink bg-white shadow-[0_3px_0_0_#122033]">
        <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
          <polygon points="6,33 24,5 42,33 24,25" fill="#FFC21F" />
          <polygon points="24,25 42,33 24,43 15,36" fill="#1F5FA8" />
          <polygon points="6,33 24,25 15,36" fill="#122033" />
          <polygon points="24,25 30,29 24,32" fill="#FFFFFF" opacity=".85" />
        </svg>
      </span>
      <span className="leading-none">
        <span className="block font-sans text-[0.6rem] font-extrabold uppercase tracking-[0.24em] text-ink-mute">
          Taller de
        </span>
        <span className="mt-1 block font-display text-[1.4rem] font-extrabold leading-none tracking-[-0.01em] text-ink">
          Origami
        </span>
      </span>
    </span>
  )
}
