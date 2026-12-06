import { useEffect, useRef, useState, type RefObject } from "react";
import { NAV, PROGRAMAS } from "../../types/data";
import { gsap, ScrollTrigger, useGSAP, prefersReduced } from "../../motion/gsap";
import { Button, Logo } from "../ui/Ui";
import { SOON_ACTIONS, useSoonNotice } from "../ui/soonNoticeContext";
import MobileMenu from "./MobileMenu";
import ProgramsDropdown from "../ProgramsDropdown";

type Props = { ready: boolean; onProgram: (i: number) => void; onMenu: (open: boolean) => void };

/** Seção atualmente no centro da tela */
function useActiveSection() {
  const [active, setActive] = useState("#inicio");
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    NAV.forEach(({ href }) => {
      const el = document.querySelector(href);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return active;
}

/** Sublinhado que desliza até o item ativo (ou sob o ponteiro) */
function useIndicator(nav: RefObject<HTMLElement | null>, active: string, ready: boolean) {
  const [hover, setHover] = useState<string | null>(null);
  const target = hover ?? active;
  useGSAP(
    () => {
      if (!ready) return;
      const place = (instant: boolean) => {
        const link = nav.current?.querySelector<HTMLElement>(`[data-link="${target}"]`);
        if (!link || !nav.current) return;
        const x = link.getBoundingClientRect().left - nav.current.getBoundingClientRect().left + link.offsetWidth / 2 - 12;
        gsap.to("[data-indicator]", { x, opacity: 1, duration: instant || prefersReduced() ? 0 : 0.55, ease: "rise", overwrite: "auto" });
      };
      place(false);
      const resize = () => place(true);
      window.addEventListener("resize", resize);
      return () => window.removeEventListener("resize", resize);
    },
    { scope: nav, dependencies: [target, ready] },
  );
  return setHover;
}

export default function Header({ ready, onProgram, onMenu }: Props) {
  const nav = useRef<HTMLElement>(null);
  const active = useActiveSection();
  const setHover = useIndicator(nav, active, ready);
  const [solid, setSolid] = useState(false);
  const showSoon = useSoonNotice();

  useGSAP(() => {
    const update = (self: ScrollTrigger) => setSolid(self.scroll() > 40);
    ScrollTrigger.create({ start: 0, end: "max", onUpdate: update, onRefresh: update });
  });

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div className={`absolute inset-0 border-b border-white/10 bg-ink/95 transition-opacity duration-300 ${solid ? "opacity-100" : "opacity-0"}`} />
      <div data-progress aria-hidden="true" className="absolute inset-x-0 top-0 z-[60] h-0.5 origin-left scale-x-0 bg-crimson" />
      <div className={`relative flex items-center justify-between px-5 transition-[padding] duration-300 sm:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-[3.3%] ${solid ? "py-3" : "py-5 lg:py-[1.7vw]"}`}>
        <div data-intro="logo" className="relative z-50 justify-self-start"><Logo /></div>

        <nav ref={nav} onPointerLeave={() => setHover(null)} className="relative hidden items-center gap-6 lg:flex xl:gap-[2.6vw]" aria-label="Principal">
          {NAV.map((item) => (
            <div data-intro="nav" key={item.href} className="flex items-center" onPointerEnter={() => setHover(item.href)}>
              <a data-link={item.href} href={item.href} aria-current={active === item.href ? "location" : undefined} className={`py-2 text-[clamp(.8125rem,1.15vw,1.05rem)] transition-colors hover:text-white ${active === item.href ? "text-white" : "text-white/70"}`}>
                {item.label}
              </a>
              {item.href === "#programas" && <ProgramsDropdown items={PROGRAMAS.map((p) => p.title)} onSelect={onProgram} />}
            </div>
          ))}
          <span data-indicator aria-hidden="true" className="pointer-events-none absolute -bottom-1 left-0 h-0.5 w-6 bg-white opacity-0" />
        </nav>

        <div className="hidden items-center justify-end gap-3 sm:ml-auto sm:mr-3 sm:flex lg:m-0 lg:gap-4">
          <div data-intro="nav"><Button onClick={() => showSoon(SOON_ACTIONS.entrar)} className="px-5 py-2.5 text-[13px] lg:px-[1.7vw] lg:py-[.75vw] lg:text-[clamp(.75rem,1.1vw,1rem)]">Entrar</Button></div>
          <div data-intro="nav"><Button onClick={() => showSoon(SOON_ACTIONS.criarConta)} tone="dark" className="px-5 py-2.5 text-[13px] lg:px-[1.7vw] lg:py-[.75vw] lg:text-[clamp(.75rem,1.1vw,1rem)]">Criar Conta</Button></div>
        </div>

        <div data-intro="nav" className="lg:hidden"><MobileMenu active={active} onToggle={onMenu} /></div>
      </div>
    </header>
  );
}