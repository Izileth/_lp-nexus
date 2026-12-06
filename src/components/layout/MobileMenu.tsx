import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { NAV } from "../../types/data";
import { gsap, prefersReduced, useGSAP } from "../../motion/gsap";
import { SOON_ACTIONS, useSoonNotice } from "../ui/soonNoticeContext";

export default function MobileMenu({ active, onToggle }: { active: string; onToggle: (open: boolean) => void }) {
  const [open, setOpen] = useState(false);
  const showSoon = useSoonNotice();
  const panel = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const timeline = useRef<gsap.core.Timeline>(null);

  useGSAP(
    () => {
      timeline.current = gsap
        .timeline({ paused: true })
        .fromTo(panel.current, { autoAlpha: 0, clipPath: "inset(0 0 100% 0)" }, { autoAlpha: 1, clipPath: "inset(0 0 0% 0)", duration: 0.65, ease: "cut" })
        .from("[data-menu-item]", { yPercent: 120, duration: 0.6, stagger: 0.06, ease: "rise" }, 0.3)
        .from("[data-menu-foot]", { y: 24, opacity: 0, duration: 0.4 }, 0.55);
    },
    { scope: panel },
  );

  useEffect(() => {
    const tl = timeline.current;
    if (!tl) return;
    if (prefersReduced()) tl.progress(open ? 1 : 0).pause();
    else if (open) tl.timeScale(1).play();
    else tl.timeScale(1.8).reverse();
    document.documentElement.style.overflow = open ? "hidden" : "";
    onToggle(open);
    if (!open) return;
    const close = () => { setOpen(false); button.current?.focus(); };
    const key = (e: KeyboardEvent) => e.key === "Escape" && close();
    const resize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener("keydown", key);
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("resize", resize);
    };
  }, [open, onToggle]);

  /** Fecha e libera a rolagem antes de o navegador seguir a âncora */
  const leave = () => {
    document.documentElement.style.overflow = "";
    setOpen(false);
  };

  return (
    <>
      <button ref={button} type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu-mobile" aria-label={open ? "Fechar menu" : "Abrir menu"} className="relative z-50 grid size-11 place-items-center rounded-full bg-ink/70">
        <span className="relative block h-3 w-5">
          <span className={`absolute left-0 h-0.5 w-5 bg-white transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
          <span className={`absolute left-0 h-0.5 w-5 bg-white transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
        </span>
      </button>

      {createPortal(
        <div ref={panel} id="menu-mobile" inert={!open} className="invisible fixed inset-0 z-30 flex flex-col justify-between overflow-y-auto bg-ink px-5 pb-8 pt-28 sm:px-8 lg:hidden">
          <nav className="flex flex-col" aria-label="Menu móvel">
            {NAV.map((item, i) => (
              <a key={item.href} href={item.href} onClick={leave} aria-current={active === item.href ? "location" : undefined} className="block overflow-hidden border-b border-white/10 py-4">
                <span data-menu-item className="display flex items-baseline gap-4 text-2xl">
                  <span className="text-xs text-white/40">0{i + 1}</span>
                  {item.label}
                </span>
              </a>
            ))}
          </nav>
          <div data-menu-foot className="mt-8 grid grid-cols-2 gap-3 text-sm font-semibold">
            <button type="button" onClick={() => { leave(); showSoon(SOON_ACTIONS.entrar); }} className="cursor-pointer rounded-full bg-white py-3.5 text-center text-ink">Entrar</button>
            <button type="button" onClick={() => { leave(); showSoon(SOON_ACTIONS.criarConta); }} className="cursor-pointer rounded-full border border-white/30 py-3.5 text-center">Criar Conta</button>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}