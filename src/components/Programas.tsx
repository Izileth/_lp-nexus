import { useRef } from "react";
import { PROGRAMAS } from "../types/data";
import { Flip, gsap, MQ, useGSAP } from "../motion/gsap";
import { KineticHeading } from "../motion/KineticHeading";
import { Arrow, Eyebrow, h2, section, wrap } from "./ui/Ui";
import { useSoonNotice } from "./ui/soonNoticeContext";
import PilaresTransversais from "./PilaresTransversais";

type Props = { active: number; onSelect: (i: number) => void };

export default function Programas({ active, onSelect }: Props) {
  const ref = useRef<HTMLElement>(null);
  const showSoon = useSoonNotice();

  // Reorganiza os painéis com Flip quando o programa ativo muda
  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-card]", ref.current);
      const apply = () => cards.forEach((c, i) => (c.dataset.active = String(i === active)));
      gsap.to("[data-tab-bar]", { xPercent: active * 100, duration: 0.6, ease: "cut" });

      const wide = window.matchMedia(MQ.desktop).matches;
      if (!wide || !cards.some((c) => c.dataset.active)) return apply();
      const state = Flip.getState(cards);
      Flip.killFlipsOf(cards);
      apply();
      Flip.from(state, { duration: 0.85, ease: "cut", absolute: true });
      gsap.fromTo(cards[active].querySelector("img"), { scale: 1.22 }, { scale: 1, duration: 1.3, ease: "rise", overwrite: true });
      gsap.fromTo(cards[active].querySelectorAll("[data-detail]"), { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, delay: 0.35, stagger: 0.08, ease: "rise", overwrite: true });
    },
    { scope: ref, dependencies: [active] },
  );

  return (
    <section ref={ref} id="programas" className={`relative overflow-hidden ${section}`}>
      <p aria-hidden="true" data-drift="14" className="outline-word display pointer-events-none absolute left-0 top-6 whitespace-nowrap text-[22vw] leading-none">EIXO</p>
      <div className={`${wrap} relative`}>
        <Eyebrow chapter="03" label="Método EIXO" />
        <KineticHeading text="Observação e prática para sair do ciclo repetitivo." className={`max-w-3xl ${h2}`} />
        <p data-reveal="up" className="mt-5 max-w-2xl text-base leading-relaxed text-white/70">
          O Método EIXO combina conteúdo estruturado, acompanhamento do que acontece além da percepção imediata e práticas simples para o dia a dia — sem prometer atalhos milagrosos.
        </p>

        <div className="mt-12 hidden lg:block">
          <div className="grid grid-cols-4" role="group" aria-label="Escolher pilar do Método EIXO">
            {PROGRAMAS.map((p, i) => (
              <button key={p.title} type="button" aria-pressed={i === active} onClick={() => onSelect(i)} className={`display flex items-baseline gap-3 pb-4 text-left text-sm transition-colors ${i === active ? "text-white" : "text-white/45 hover:text-white"}`}>
                <span className="text-[10px]">0{i + 1}</span>{p.title}
              </button>
            ))}
          </div>
          <div className="h-px bg-white/15"><div data-tab-bar className="h-0.5 w-1/4 bg-crimson" /></div>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:flex lg:h-[560px] lg:gap-3">
          {PROGRAMAS.map((p, i) => (
            <a key={p.title} data-card data-flip-id={p.title} href="#planos" onPointerEnter={(e) => e.pointerType === "mouse" && onSelect(i)} onFocus={() => onSelect(i)}
              onClick={(e) => {
                e.preventDefault();
                showSoon({
                  badge: "Em breve",
                  title: `Pilar ${p.title} · Método EIXO`,
                  description: `O detalhamento prático de ${p.title} dentro do Método EIXO (Nucleo Academy) será apresentado na abertura oficial do guia.`,
                });
              }}
              className="group relative flex aspect-[4/5] min-w-0 flex-col justify-end overflow-hidden rounded-2xl bg-coal p-6 lg:aspect-auto lg:flex-1 lg:data-[active=true]:flex-[2.8]">
              <div data-reveal="clip" className="absolute inset-0">
                <img src={p.image} alt="" loading="lazy" className="absolute inset-0 size-full object-cover transition-[filter] duration-700 lg:grayscale lg:group-data-[active=true]:grayscale-0" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              <div className="relative">
                <h3 className="display text-2xl lg:text-lg lg:group-data-[active=true]:text-4xl xl:text-xl">{p.title}</h3>
                <div className="lg:invisible lg:h-0 lg:group-data-[active=true]:visible lg:group-data-[active=true]:h-auto">
                  <p data-detail className="mt-2 max-w-sm text-sm leading-relaxed text-white/75">{p.text}</p>
                  <span data-detail className="mt-5 flex items-center gap-3 text-sm font-medium">Ver pilar <Arrow className="transition-transform group-hover:translate-x-1" /></span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Complemento visual: 6 pilares transversais do Método EIXO */}
      <PilaresTransversais />
    </section>
  );
}