import { useEffect, useId, useRef, useState } from "react";
import { gsap, prefersReduced, useGSAP } from "../motion/gsap";

/** Padrão "disclosure": botão + lista de links, navegável por Tab, fecha com Esc */
export default function ProgramsDropdown({ items, onSelect }: { items: string[]; onSelect: (i: number) => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const id = useId();

  useGSAP(
    () => {
      const d = prefersReduced() ? 0 : 1;
      if (open) {
        gsap.timeline()
          .fromTo("ul", { autoAlpha: 1, clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.5 * d, ease: "cut" })
          .fromTo("li", { x: -14, opacity: 0 }, { x: 0, opacity: 1, duration: 0.4 * d, stagger: 0.05 * d, ease: "rise" }, 0.18 * d);
      } else gsap.to("ul", { autoAlpha: 0, duration: 0.2 * d });
    },
    { scope: ref, dependencies: [open] },
  );

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const outside = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    window.addEventListener("keydown", key);
    window.addEventListener("pointerdown", outside);
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("pointerdown", outside);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative" onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}>
      <button ref={button} type="button" aria-expanded={open} aria-controls={id} aria-label="Ver lista de programas" onClick={() => setOpen(!open)} className="grid size-7 place-items-center text-white/70 hover:text-white">
        <svg viewBox="0 0 12 12" className={`size-3 transition-transform duration-300 ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="m2 4 4 4 4-4" /></svg>
      </button>
      <ul id={id} className="invisible absolute right-0 top-full mt-3 w-52 border-t-2 border-crimson bg-ink py-2 shadow-2xl">
        {items.map((title, i) => (
          <li key={title}>
            <a href="#programas" onClick={() => { onSelect(i); setOpen(false); }} className="display block px-5 py-3 text-xs hover:bg-white/10">{title}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}