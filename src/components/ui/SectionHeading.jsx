import Reveal from './Reveal'

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  className = '',
  children,
}) {
  const centered = align === 'center'
  return (
    <div
      className={`${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl text-left'} ${className}`}
    >
      {eyebrow ? (
        <Reveal>
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            {eyebrow}
          </span>
        </Reveal>
      ) : null}
      <Reveal delay={70}>
        <h2 className="mt-5 text-[2rem] font-extrabold leading-[1.08] tracking-[-0.025em] sm:text-[2.6rem] lg:text-[3.1rem]">
          {title}
        </h2>
      </Reveal>
      {description ? (
        <Reveal delay={140}>
          <p className="mt-4 text-base leading-relaxed text-ink-soft sm:text-lg">{description}</p>
        </Reveal>
      ) : null}
      {children ? <Reveal delay={200}>{children}</Reveal> : null}
    </div>
  )
}
