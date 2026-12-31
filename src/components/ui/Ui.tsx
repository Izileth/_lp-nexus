import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { Link, type LinkProps } from "react-router";

export function Logo({ to }: { to?: string } = {}) {
  const content = (
    <>
      <svg viewBox="0 0 44 64" className="h-11 w-auto lg:h-[clamp(2.75rem,4.4vw,4.25rem)]" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true">
        <path d="M5 12 4 2l9 5 9-6 9 6 9-5-1 10z" fill="currentColor" stroke="none" />
        <path d="M3 17h38v28L22 61 3 45z" />
        <path d="M12 42V25l20 17V25" strokeWidth="4" />
      </svg>
      <span className="text-[13px] font-medium uppercase leading-[1.15] tracking-wide lg:text-[clamp(.875rem,1.35vw,1.3rem)]">
        Nucleo<br />Academy
      </span>
    </>
  );

  if (to) {
    return (
      <Link to={to} className="flex items-center gap-2.5 lg:gap-3" aria-label="Nucleo Academy — início">
        {content}
      </Link>
    );
  }

  return (
    <a href="#inicio" className="flex items-center gap-2.5 lg:gap-3" aria-label="Nucleo Academy — início">
      {content}
    </a>
  );
}

type SharedButtonProps = {
  children: string;
  tone?: "light" | "dark";
  className?: string;
  shine?: boolean;
  arrow?: boolean;
};
type AnchorButtonProps = SharedButtonProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; to?: undefined };
type RouterButtonProps = SharedButtonProps & Omit<LinkProps, "children" | "className"> & { to: string; href?: undefined };
type NativeButtonProps = SharedButtonProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined; to?: undefined };
type ButtonProps = AnchorButtonProps | RouterButtonProps | NativeButtonProps;

/** Botão com troca de texto vertical no hover/foco, brilho opcional e seta animada */
export function Button({ children, tone = "light", className = "", shine = false, arrow = false, ...props }: ButtonProps) {
  const colors = tone === "light" ? "bg-white text-ink" : "bg-ink text-white ring-1 ring-inset ring-white/20";
  const shineClass = shine ? (tone === "light" ? "cta-shine cta-shine-light" : "cta-shine") : "";
  const classes = `group/btn inline-flex cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-full font-semibold transition-transform duration-300 active:scale-[.97] ${colors} ${shineClass} ${className}`;
  const label = (
    <>
      <span className="relative z-10 block overflow-hidden whitespace-nowrap leading-[1.4]">
        <span className="block transition-transform duration-500 ease-[cubic-bezier(.76,0,.18,1)] group-hover/btn:-translate-y-full group-focus-visible/btn:-translate-y-full">{children}</span>
        <span aria-hidden="true" className="absolute inset-0 translate-y-full transition-transform duration-500 ease-[cubic-bezier(.76,0,.18,1)] group-hover/btn:translate-y-0 group-focus-visible/btn:translate-y-0">{children}</span>
      </span>
      {arrow && (
        <svg
          viewBox="0 0 24 24"
          className="relative z-10 size-4 shrink-0 transition-transform duration-300 ease-[cubic-bezier(.16,1,.3,1)] group-hover/btn:translate-x-1 group-focus-visible/btn:translate-x-1"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M5 12h14m-6-6 6 6-6 6" />
        </svg>
      )}
    </>
  );

  if ("to" in props && props.to !== undefined) {
    return <Link {...(props as RouterButtonProps)} className={classes}>{label}</Link>;
  }

  if ("href" in props && props.href !== undefined) {
    return <a {...(props as AnchorButtonProps)} className={classes}>{label}</a>;
  }

  const { type = "button", ...buttonProps } = props as NativeButtonProps;
  return <button type={type} {...buttonProps} className={classes}>{label}</button>;
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`size-5 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M3 12h18m-7-7 7 7-7 7" />
    </svg>
  );
}

export function Eyebrow({ chapter, label, dark = false, className = "" }: { chapter: string; label: string; dark?: boolean; className?: string }) {
  return (
    <p data-reveal="left" className={`flex items-center gap-4 text-xs font-medium uppercase tracking-[0.2em] ${dark ? "text-crimson" : "text-white/60"} ${className}`}>
      <span>{chapter}</span>
      <span className="h-px w-10 bg-current" />
      <span>{label}</span>
    </p>
  );
}

export const wrap = "mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12";
export const section = "py-20 lg:py-32";
export const h2 = "mt-5 text-[clamp(1.75rem,5vw,3.75rem)] leading-[1] text-balance";



type HeadingProps = { eyebrow: string; title: string; dark?: boolean };

export function Heading({ eyebrow, title, dark = false }: HeadingProps) {
  return (
    <div className="max-w-3xl">
      <p className={`text-xs font-medium uppercase tracking-[0.2em] ${dark ? "text-crimson" : "text-white/60"}`}>{eyebrow}</p>
      <h2 className="display mt-4 text-[clamp(1.75rem,5vw,3.75rem)] leading-[0.95] text-balance">{title}</h2>
    </div>
  );
}