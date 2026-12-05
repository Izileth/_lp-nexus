import { useEffect, useState } from "react";
import { NAV } from "./types/data";
import { Logo } from "./Ui";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#inicio");

  // Marca no menu a seção que está visível
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    NAV.forEach(({ href }) => {
      const el = document.querySelector(href);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="flex items-center justify-between px-5 py-5 sm:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-[3.3%] lg:py-[1.7vw]">
        <div className="relative z-50">
          <Logo />
        </div>

        <nav className="hidden items-center gap-6 lg:flex xl:gap-[3vw]" aria-label="Principal">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`relative py-2 text-[clamp(.8125rem,1.15vw,1.05rem)] transition-colors hover:text-white ${active === item.href ? "font-medium text-white" : "text-white/70"}`}
            >
              {item.label}
              {active === item.href && <span className="absolute -bottom-1 left-1/2 h-0.5 w-6 -translate-x-1/2 bg-white" />}
            </a>
          ))}
        </nav>

        <div className="hidden items-center justify-end gap-3 sm:ml-auto sm:mr-3 sm:flex lg:m-0 lg:gap-4">
          <a href="#planos" className="rounded-full bg-white px-5 py-2.5 text-[13px] font-semibold text-ink transition hover:bg-white/85 lg:px-[1.8vw] lg:py-[.8vw] lg:text-[clamp(.75rem,1.1vw,1rem)]">
            Entrar
          </a>
          <a href="#planos" className="rounded-full bg-ink px-5 py-2.5 text-[13px] font-medium transition hover:bg-black lg:px-[1.8vw] lg:py-[.8vw] lg:text-[clamp(.75rem,1.1vw,1rem)]">
            Criar Conta
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          className="relative z-50 grid size-11 place-items-center rounded-full bg-ink/70 backdrop-blur lg:hidden"
        >
          <span className="relative block h-3 w-5">
            <span className={`absolute left-0 h-0.5 w-5 bg-white transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 h-0.5 w-5 bg-white transition-all ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
        </button>
      </div>

      {open && (
        <div id="menu-mobile" className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-ink px-5 pb-8 pt-28 sm:px-8 lg:hidden">
          <nav className="flex flex-col" aria-label="Menu móvel">
            {NAV.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="display border-b border-white/10 py-5 text-2xl">
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-8 grid grid-cols-2 gap-3 text-sm font-semibold">
            <a href="#planos" onClick={() => setOpen(false)} className="rounded-full bg-white py-3.5 text-center text-ink">Entrar</a>
            <a href="#planos" onClick={() => setOpen(false)} className="rounded-full border border-white/30 py-3.5 text-center">Criar Conta</a>
          </div>
        </div>
      )}
    </header>
  );
}