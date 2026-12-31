import { useRef } from "react";
import { IMAGES, OFERTA_EIXO } from "../types/data";
import { gsap, MQ, useGSAP } from "../motion/gsap";
import { KineticHeading } from "../motion/KineticHeading";
import { Magnetic } from "../motion/Magnetic";
import { Button, Eyebrow, h2, section, wrap } from "./ui/Ui";

const MOTIVOS = [
  { title: "7 dias para desistir", text: "Mudou de ideia? Peça o cancelamento em até 7 dias e receba seu dinheiro de volta." },
  { title: "Prática no celular", text: "Um guia feito para você aplicar o Método EIXO no dia a dia." },
  { title: "Oferta única", text: "Um só produto, sem planos confusos nem cobranças escondidas." },
];

export default function Acesso() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.fromTo(
          "[data-acesso-media-wrap]",
          { clipPath: "inset(12% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.05,
            ease: "cut",
            scrollTrigger: { trigger: ref.current, start: "top 78%", once: true },
          },
        );
        gsap.fromTo(
          "[data-acesso-badge]",
          { y: -14, opacity: 0, scale: 0.92 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            delay: 0.35,
            ease: "back.out(1.6)",
            scrollTrigger: { trigger: ref.current, start: "top 78%", once: true },
          },
        );
        gsap.fromTo(
          "[data-acesso-motivo]",
          { x: -18, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.1,
            ease: "rise",
            scrollTrigger: { trigger: "[data-acesso-motivos]", start: "top 85%", once: true },
          },
        );
        gsap.fromTo(
          "[data-acesso-strike]",
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.55,
            delay: 0.2,
            ease: "cut",
            scrollTrigger: { trigger: "[data-acesso-price]", start: "top 90%", once: true },
          },
        );
        gsap.fromTo(
          "[data-acesso-price-val]",
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "rise",
            scrollTrigger: { trigger: "[data-acesso-price]", start: "top 90%", once: true },
          },
        );
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} id="planos" className={`overflow-hidden bg-bone text-ink ${section}`}>
      <div className={`${wrap} grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-20`}>
        <div
          data-acesso-media-wrap
          className="relative aspect-square w-full overflow-hidden rounded-2xl bg-neutral-300 lg:aspect-[8/9] lg:max-h-[80svh]"
        >
          <img
            data-parallax="6"
            src={IMAGES.acesso}
            alt="Método EIXO — O início do domínio pessoal, em livro e celular"
            loading="lazy"
            className="absolute inset-x-0 -top-[7%] h-[114%] w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
          />
          <div
            data-acesso-badge
            className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-ink/90 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white shadow-lg backdrop-blur-sm sm:left-6 sm:top-6"
          >
            <span className="size-1.5 rounded-full bg-crimson" aria-hidden="true" />
            <span>{OFERTA_EIXO.discountLabel}</span>
          </div>
        </div>

        <div className="max-w-xl">
          <Eyebrow dark chapter="06" label="Acesso e oferta" />
          <KineticHeading variant="slide" text="7 dias para decidir com calma." className={h2} />

          <ul data-acesso-motivos className="mt-8 space-y-6">
            {MOTIVOS.map((m) => (
              <li key={m.title} data-acesso-motivo className="border-l-2 border-crimson/70 pl-4 transition-colors hover:border-crimson">
                <h3 className="display text-lg sm:text-xl">{m.title}</h3>
                <p className="mt-1 text-base leading-relaxed text-ink/75">{m.text}</p>
              </li>
            ))}
          </ul>

          <details className="group mt-6 border-y border-ink/15 py-3">
            <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-medium [&::-webkit-details-marker]:hidden">
              <span>Ver o que está previsto no guia</span>
              <span aria-hidden="true" className="text-lg font-light text-ink/60 transition-transform duration-300 group-open:rotate-45">+</span>
            </summary>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink/75">
              {OFERTA_EIXO.includes.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-crimson" aria-hidden="true">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </details>

          <div data-acesso-price className="mt-6">
            <p className="flex items-center gap-2 text-sm text-ink/70">
              <span>{OFERTA_EIXO.name}</span>
              <span className="rounded-full bg-crimson/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-crimson">
                {OFERTA_EIXO.discountLabel}
              </span>
            </p>
            <p className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="text-base text-ink/60">
                De{" "}
                <span className="relative inline-block">
                  <span>R$ {OFERTA_EIXO.oldPrice}</span>
                  <span
                    data-acesso-strike
                    aria-hidden="true"
                    className="absolute inset-x-0 top-1/2 h-0.5 origin-left -translate-y-1/2 -rotate-6 bg-crimson"
                  />
                </span>
              </span>
              <span className="text-base text-ink/70">
                por{" "}
                <strong data-acesso-price-val className="display inline-block text-4xl text-ink sm:text-5xl">
                  R$ {OFERTA_EIXO.price}
                </strong>
              </span>
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:items-start">
            <Magnetic className="inline-flex w-full sm:w-auto">
              <Button
                to="/checkout"
                tone="dark"
                shine
                arrow
                className="flex w-full items-center justify-center rounded-full! bg-ink! px-10 py-4 text-base font-medium text-white! shadow-lg shadow-ink/20 transition-colors hover:bg-crimson! hover:shadow-crimson/30 sm:w-auto sm:min-w-[19rem]"
              >
                Garantir meu acesso
              </Button>
            </Magnetic>

            <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink/65">
              <span>✓ Pagamento seguro</span>
              <span>✓ Acesso direto no celular</span>
              <span>✓ Garantia de 7 dias</span>
            </p>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-ink/55">
            Você será direcionado ao checkout seguro para concluir a compra do {OFERTA_EIXO.name}. Condições de pagamento e reembolso em até 7 dias exibidas antes da confirmação.
          </p>
        </div>
      </div>
    </section>
  );
}