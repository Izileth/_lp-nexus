import { useRef } from "react";
import { FLUXO_OPERACIONAL, IMAGES, JORNADA } from "../types/data";
import { gsap, MQ, useGSAP } from "../motion/gsap";
import { KineticHeading } from "../motion/KineticHeading";
import { Button, Eyebrow, h2, section, wrap } from "./ui/Ui";
import { SOON_ACTIONS, useSoonNotice } from "./ui/soonNoticeContext";

export default function Jornada() {
  const ref = useRef<HTMLElement>(null);
  const showSoon = useSoonNotice();

  // A linha de progresso avança com a rolagem e acende cada etapa
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ desktop: MQ.desktop, compact: MQ.compact }, (ctx) => {
        const desktop = ctx.conditions!.desktop;
        const steps = gsap.utils.toArray<HTMLElement>("[data-step]", ref.current);
        const light = (progress: number) =>
          steps.forEach((s, i) => (s.dataset.on = String(progress > i / steps.length + 0.02)));
        light(0);
        gsap.fromTo("[data-line]", desktop ? { scaleX: 0 } : { scaleY: 0 }, {
          scaleX: 1,
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-steps]",
            start: "top 75%",
            end: desktop ? "top 25%" : "bottom 55%",
            scrub: 0.4,
            onUpdate: (self) => light(self.progress),
            onRefresh: (self) => light(self.progress),
          },
        });
        return () => steps.forEach((s) => delete s.dataset.on);
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id="jornada" className={`overflow-hidden bg-ink ${section}`}>
      <div className={wrap}>
        <Eyebrow chapter="05" label="Como funciona" />
        <KineticHeading variant="slide" text="Da consciência à constância" className={`max-w-3xl ${h2}`} />

        <div data-steps className="relative mt-14">
          <div aria-hidden="true" className="absolute bottom-0 left-[5px] top-0 w-px bg-white/15 lg:bottom-auto lg:left-0 lg:right-0 lg:top-[5px] lg:h-px lg:w-auto">
            <div data-line className="size-full origin-top-left bg-crimson shadow-[0_0_0_0.5px_var(--color-crimson)]" />
          </div>
          <ol className="grid gap-12 lg:grid-cols-4 lg:gap-8">
            {JORNADA.map((j) => (
              <li key={j.title} data-step className="group relative pl-10 lg:pl-0 lg:pt-10">
                <span aria-hidden="true" className="absolute left-0 top-0 size-[11px] rounded-full border border-white bg-white transition-all duration-500 group-data-[on=false]:border-white/30 group-data-[on=false]:bg-ink group-data-[on=true]:border-crimson group-data-[on=true]:bg-crimson group-data-[on=true]:shadow-[0_0_0_6px_rgb(159_18_24/.25)]" />
                <div className="transition duration-700 group-data-[on=false]:translate-y-3 group-data-[on=false]:opacity-55">
                  <p className="text-xs uppercase tracking-widest text-white/60">{j.phase}</p>
                  <h3 className="display mt-3 text-xl">{j.title}</h3>
                  <p className="mt-3 leading-relaxed text-white/75">{j.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-16 rounded-2xl border border-white/10 bg-coal p-7 sm:p-9">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h3 className="display text-lg">Fluxo prático após o acesso</h3>
            <p className="text-xs uppercase tracking-[0.18em] text-white/50">Mecanismo e uso no dia a dia</p>
          </div>
          <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FLUXO_OPERACIONAL.map((item) => (
              <li key={item.step} data-reveal="up" className="border-t border-white/10 pt-4">
                <p className="text-[11px] font-medium tracking-[0.2em] text-crimson">{item.step}</p>
                <h4 className="display mt-2 text-sm">{item.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <div data-reveal="clip" className="relative mt-20 h-[420px] overflow-hidden rounded-2xl bg-ink lg:h-[520px]">
          <img data-parallax="8" src={IMAGES.comunidade} alt="Homens reunidos em volta de uma mesa" loading="lazy" className="absolute inset-x-0 -top-[10%] h-[120%] w-full object-cover" />
          <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/40 to-transparent p-6 sm:p-10">
            <KineticHeading as="h3" text="Clareza para decidir. Estrutura para sustentar." className="max-w-2xl text-2xl leading-tight sm:text-4xl" />
            <Button onClick={() => showSoon(SOON_ACTIONS.comunidade)} className="mt-6 self-start px-8 py-3.5 text-sm">Conhecer o ecossistema</Button>
          </div>
        </div>
      </div>
    </section>
  );
}