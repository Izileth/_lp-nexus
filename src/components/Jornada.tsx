import { useRef } from "react";
import { FLUXO_OPERACIONAL, IMAGES, JORNADA } from "../types/data";
import { gsap, MQ, useGSAP } from "../motion/gsap";
import { KineticHeading } from "../motion/KineticHeading";
import { Button, Eyebrow, h2, section, wrap } from "./ui/Ui";

export default function Jornada() {
  const ref = useRef<HTMLElement>(null);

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
        <KineticHeading variant="slide" text="Acesse pelo celular e aplique no seu dia a dia" className={`max-w-3xl ${h2}`} />

        <div className="mt-12 grid gap-10 rounded-2xl border border-white/10 bg-coal p-6 sm:p-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-14">
          <div data-reveal="clip" className="relative aspect-[4/3] overflow-hidden rounded-xl bg-ink">
            <img
              data-parallax="6"
              src={IMAGES.eixo.celular}
              alt="Smartphone preto sobre mesa escura ao lado de caderno e caneta, simbolizando acesso simples no dia a dia"
              loading="lazy"
              className="absolute inset-x-0 -top-[8%] h-[116%] w-full object-cover"
            />
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-crimson">Guia simples</p>
            <h3 className="display mt-4 text-2xl leading-tight sm:text-3xl">Sem complicação para começar</h3>
            <p data-reveal="up" className="mt-4 max-w-lg text-base leading-relaxed text-white/75">
              O Método EIXO é acessado por meio de um guia simples, diretamente pelo celular. Você consulta, observa seus padrões e aplica as práticas na própria rotina — sem precisar depender de ferramentas complexas.
            </p>
            <div className="mt-7 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-2">
              {FLUXO_OPERACIONAL.map((item) => (
                <div key={item.step} data-reveal="up">
                  <p className="text-[11px] font-medium tracking-[0.2em] text-crimson">{item.step}</p>
                  <h4 className="display mt-1.5 text-sm">{item.title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/65">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div data-steps className="relative mt-16">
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

        <div data-reveal="clip" className="relative mt-20 h-[380px] overflow-hidden rounded-2xl bg-coal lg:h-[460px]">
          <img data-parallax="8" src={IMAGES.comunidade} alt="Pessoas reunidas em volta de uma mesa em ambiente de trabalho" loading="lazy" className="absolute inset-x-0 -top-[10%] h-[120%] w-full object-cover" />
          <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/45 to-transparent p-6 sm:p-10">
            <KineticHeading as="h3" text="Transforme intenção em prática, um dia de cada vez." className="max-w-2xl text-2xl leading-tight sm:text-4xl" />
            <Button href="#planos" className="mt-6 self-start px-8 py-3.5 text-sm">Conhecer o acesso</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
