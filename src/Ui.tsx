export function Logo() {
  return (
    <a href="#inicio" className="flex items-center gap-2.5 lg:gap-3" aria-label="Nexus — início">
      <svg viewBox="0 0 44 64" className="h-11 w-auto lg:h-[clamp(3rem,4.7vw,4.5rem)]" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true">
        <path d="M5 12 4 2l9 5 9-6 9 6 9-5-1 10z" fill="currentColor" stroke="none" />
        <path d="M3 17h38v28L22 61 3 45z" />
        <path d="M12 42V25l20 17V25" strokeWidth="4" />
      </svg>
      <span className="text-[13px] font-medium uppercase leading-[1.15] tracking-wide lg:text-[clamp(.875rem,1.35vw,1.3rem)]">
        Nexus
        <br />
        Academy
      </span>
    </a>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`size-5 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M3 12h18m-7-7 7 7-7 7" />
    </svg>
  );
}

type HeadingProps = { eyebrow: string; title: string; dark?: boolean };

export function Heading({ eyebrow, title, dark = false }: HeadingProps) {
  return (
    <div className="max-w-3xl">
      <p className={`text-xs font-medium uppercase tracking-[0.2em] ${dark ? "text-crimson" : "text-white/60"}`}>{eyebrow}</p>
      <h2 className="display mt-4 text-[clamp(1.75rem,5vw,3.75rem)] leading-[0.95] text-balance">{title}</h2>
    </div>
  );
}