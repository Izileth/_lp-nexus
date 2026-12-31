import { useRef } from "react";
import { FAQ, IMAGES, NAV, OFERTA_EIXO } from "../types/data";
import { gsap, MQ, ScrollTrigger, useGSAP } from "../motion/gsap";
import { KineticHeading } from "../motion/KineticHeading";
import { Magnetic } from "../motion/Magnetic";
import { Button, Eyebrow, h2, Logo, section, wrap } from "./ui/Ui";

export function Perguntas() {
  return (
    <section className={section}>
      <div className={`${wrap} grid gap-12 lg:grid-cols-[2fr_3fr]`}>
        <div>
          <Eyebrow chapter="09" label="Dúvidas" />
          <KineticHeading variant="slide" text="Antes de começar" className={h2} />
        </div>
        <div className="border-t border-white/15">
          {FAQ.map((f) => (
            <details key={f.q} data-reveal="up" onToggle={() => ScrollTrigger.refresh()} className="group border-b border-white/15 transition-colors hover:border-white/30">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-medium transition-colors hover:text-white/90 [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden="true" className="text-2xl font-light text-white/70 transition-all duration-300 group-hover:text-crimson group-open:rotate-45 group-open:text-crimson">+</span>
              </summary>
              <p className="max-w-xl pb-6 leading-relaxed text-white/70">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Chamada() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.fromTo(
          "[data-cta-glow]",
          { opacity: 0.35, scale: 0.85 },
          {
            opacity: 0.75,
            scale: 1.15,
            duration: 3.4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          },
        );
        gsap.fromTo(
          "[data-cta-badge]",
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "rise",
            scrollTrigger: { trigger: ref.current, start: "top 75%", once: true },
          },
        );
        gsap.fromTo(
          "[data-cta-trust] > span",
          { y: 12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.08,
            ease: "rise",
            scrollTrigger: { trigger: "[data-cta-trust]", start: "top 92%", once: true },
          },
        );
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="relative overflow-hidden py-28 text-center lg:py-44">
      <img data-parallax="9" src={IMAGES.cta} alt="" loading="lazy" className="absolute inset-x-0 -top-[12%] h-[124%] w-full object-cover" />
      <div className="absolute inset-0 bg-ink/70" />
      <div
        data-cta-glow
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 size-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-crimson/25 blur-[120px]"
      />
      <div className={`${wrap} relative`}>
        <p
          data-cta-badge
          className="mx-auto mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-ink/60 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-white/85 backdrop-blur-sm"
        >
          <span className="size-1.5 rounded-full bg-crimson" aria-hidden="true" />
          <span>{OFERTA_EIXO.discountLabel} · De R$ {OFERTA_EIXO.oldPrice} por R$ {OFERTA_EIXO.price}</span>
        </p>

        <h2 className="display text-[clamp(2.25rem,8vw,6.5rem)] leading-[0.95]">
          <span data-drift="-7" className="block">Mais foco</span>
          <span data-drift="7" className="block">mais eixo</span>
        </h2>

        <p data-reveal="up" className="mx-auto mt-6 max-w-lg text-lg text-white/80">
          Conquiste mais domínio sobre sua vida em 30 dias com o {OFERTA_EIXO.name}, da {OFERTA_EIXO.brand}.
        </p>

        <div data-reveal="up" className="mt-10 flex justify-center">
          <Magnetic>
            <Button
              href={OFERTA_EIXO.checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              shine
              arrow
              className="cta-halo px-10 py-4 text-sm sm:px-12 sm:text-base"
            >
              {`Acessar por R$ ${OFERTA_EIXO.price}`}
            </Button>
          </Magnetic>
        </div>

        <p
          data-cta-trust
          className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-white/65"
        >
          <span className="inline-flex items-center gap-1.5">
            <span className="text-crimson" aria-hidden="true">✓</span> Compra segura
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="text-crimson" aria-hidden="true">✓</span> Garantia de 7 dias
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="text-crimson" aria-hidden="true">✓</span> Acesso direto pelo celular
          </span>
        </p>
      </div>
    </section>
  );
}

export function Rodape() {
  return (
    <footer id="contato" className="py-14">
      <div className={`${wrap} flex flex-col gap-10 md:flex-row md:items-center md:justify-between`}>
        <Logo />
        <nav className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/70" aria-label="Rodapé">
          {NAV.map((n) => <a key={n.href} href={n.href} className="hover:text-white">{n.label}</a>)}
        </nav>
        {/* Confirme o e-mail oficial antes de publicar */}
        <a href="mailto:contato@nucleo.xv1.online" className="text-sm text-white/70 hover:text-white">contato@nucleo.xv1.online</a>
      </div>
      <p className={`${wrap} mt-10 text-xs text-white/40`}>© {new Date().getFullYear()} Nucleo Academy. Todos os direitos reservados.</p>
    </footer>
  );
}