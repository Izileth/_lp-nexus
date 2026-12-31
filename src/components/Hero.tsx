import { useRef } from "react";
import { preload } from "react-dom";
import { SLIDES } from "../types/data";
import { useMentorCarousel } from "../motion/useMentorCarousel";
import { gsap, MQ, SplitText, useGSAP } from "../motion/gsap";
import { Magnetic } from "../motion/Magnetic";
import { Arrow, Button } from "./ui/Ui";

const control = "grid size-9 place-items-center rounded-full transition-colors hover:bg-white/15";

export default function Hero({ introDone }: { introDone: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { index, go, step, playing, toggle } = useMentorCarousel(ref, SLIDES.length, introDone);
  preload(SLIDES[0].image, { as: "image", fetchPriority: "high" });

  // SplitText do título (por linha) e da marca (por letra)
  useGSAP(
    () => {
      SplitText.create("[data-hero-line]", { type: "lines", mask: "lines", linesClass: "split-line", aria: "none" });
      SplitText.create('[data-intro="brand"]', { type: "chars", mask: "chars", charsClass: "brand-char", aria: "none" });
    },
    { scope: ref },
  );

  // Saída do topo conduzida pela rolagem + parallax do ponteiro
  useGSAP(
    () => {
      if (!introDone) return;
      const mm = gsap.matchMedia();
      mm.add({ desktop: MQ.desktop, compact: MQ.compact }, (ctx) => {
        const desktop = ctx.conditions!.desktop;
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true },
        });
        tl.to("[data-hero-media]", { yPercent: desktop ? 18 : 7, scale: desktop ? 1.08 : 1.03 }, 0);
        if (desktop)
          tl.to("[data-hero-line]", { xPercent: (i) => (i % 2 ? 18 : -22), opacity: 0.1 }, 0)
            .to("[data-hero-copy]", { y: -70, opacity: 0 }, 0)
            .to("[data-hero-foot]", { y: 60 }, 0);
      });
      mm.add(MQ.pointer, () => {
        const x = gsap.quickTo("[data-hero-pointer]", "x", { duration: 1.2, ease: "power3" });
        const y = gsap.quickTo("[data-hero-pointer]", "y", { duration: 1.2, ease: "power3" });
        const move = (e: PointerEvent) => {
          x((e.clientX / window.innerWidth - 0.5) * -18);
          y((e.clientY / window.innerHeight - 0.5) * -12);
        };
        const el = ref.current!;
        el.addEventListener("pointermove", move);
        return () => el.removeEventListener("pointermove", move);
      });
    },
    { scope: ref, dependencies: [introDone] },
  );

  return (
    <section
      ref={ref}
      id="inicio"
      aria-roledescription="carrossel"
      aria-label="Destaques Método EIXO — Nucleo Academy"
      className="relative flex min-h-[max(660px,100svh)] touch-pan-y select-none flex-col justify-end overflow-hidden bg-ink pt-24 lg:block lg:h-svh lg:pt-0 lg:max-h-[1100px] lg:min-h-[560px]"
    >
      {/* Fotografia: rolagem > ponteiro > máscara de abertura > zoom > slides */}
      <div data-hero-media className="absolute inset-0 isolate">
        <div data-hero-pointer className="absolute -inset-3">
          <div data-intro="photo" className="absolute inset-0 overflow-hidden bg-slate-sky">
            <div data-intro="zoom" className="absolute inset-0">
              <div data-wipe aria-hidden="true" className="invisible absolute inset-0 z-[2] bg-crimson" />
              {SLIDES.map((s, i) => (
                <div key={s.name} data-slide className={`absolute inset-0 overflow-hidden bg-slate-sky ${i ? "invisible" : ""}`}>
                  <img data-slide-img src={s.image} alt="" draggable={false} fetchPriority={i ? "low" : "high"} className={`absolute inset-0 size-full object-cover ${s.position}`} />
                  {s.foreground && (
                    <img data-slide-img data-parallax="-3" src={s.foreground} alt="" draggable={false} className={`absolute inset-0 size-full object-cover ${s.position}`} />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/25 lg:bg-gradient-to-r lg:from-ink/75 lg:via-ink/20 lg:to-transparent" />
      <div data-intro="veil" aria-hidden="true" className="pointer-events-none absolute inset-0 bg-ink opacity-0" />

      {/* Texto principal */}
      <div data-hero-copy className="relative z-10 px-5 pb-8 sm:px-8 lg:absolute lg:left-[3.3%] lg:top-[calc(clamp(5rem,13%,9rem)+var(--offer-banner-h,0px))] lg:p-0 lg:transition-[top] lg:duration-300">
        <p data-intro="lead" className="mb-4 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.12em] text-white/80 sm:tracking-[0.22em] lg:text-xs">
          <span className="h-px w-7 shrink-0 bg-crimson" aria-hidden="true" />
          <span>Nucleo Academy · Método EIXO</span>
        </p>
        <h1 data-intro="title" aria-label="Domínio sobre sua vida em 30 dias" className="display text-[clamp(2.25rem,12.5vw,6.8rem)] leading-[0.93] tracking-[-0.01em] lg:text-[min(5.4vw,8.5svh,5.75rem)]">
          {["Domínio", "sobre", "sua vida", "em 30 dias"].map((line) => (
            <span key={line} data-hero-line aria-hidden="true" className="flex flex-col">{line}</span>
          ))}
        </h1>
        <p data-intro="lead" className="mt-4 max-w-md text-[0.9375rem] min-[375px]:text-base sm:mt-5 font-light leading-snug text-white/85 sm:text-lg lg:mt-[min(1.4vw,2svh)] lg:max-w-[min(36vw,30rem)] lg:text-[clamp(.875rem,min(1.15vw,2svh),1.125rem)]">
          Identifique os padrões que alimentam a procrastinação e os impulsos, desenvolva autocontrole e transforme intenções em ações consistentes — com o Método EIXO.
        </p>
        <div className="mt-6 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:items-center min-[480px]:gap-7 sm:mt-7 lg:mt-[min(2vw,2.8svh)] lg:gap-8">
          <div data-intro="cta" className="grid">
            <Magnetic className="grid w-full min-[480px]:inline-flex">
              <Button
                href="#planos"
                shine
                arrow
                className="px-8 py-3.5 text-sm lg:px-8 lg:py-[clamp(.625rem,1.5svh,.875rem)] lg:text-[clamp(.875rem,1vw,1rem)]"
              >
                Conhecer o EIXO
              </Button>
            </Magnetic>
          </div>
          <div data-intro="cta">
            <a href="#programas" className="group flex items-center justify-center gap-4 py-2 text-sm lg:text-[clamp(.875rem,1vw,1rem)]">
              <span className="underline-grow">Entender o método</span>
              <Arrow className="transition-transform duration-300 group-hover:translate-x-2" />
            </a>
          </div>
        </div>
      </div>

      {/* Marca, controles e destaque */}
      <div className="relative z-10 flex flex-col items-start gap-3 px-5 pb-6 sm:px-8 md:flex-row md:items-end md:justify-between lg:contents">
        <div data-hero-foot className="flex max-w-full flex-col items-start md:order-2 md:items-center lg:absolute lg:inset-x-0 lg:bottom-[2.2%] lg:z-10 lg:mx-auto lg:w-max">
          <span className="sr-only">Método EIXO</span>
          <p data-intro="brand" aria-hidden="true" className="display text-xl leading-none sm:text-2xl lg:text-[clamp(1.25rem,1.8vw,1.75rem)]">Método EIXO</p>
          <div className="-ml-2 mt-1 flex max-w-full flex-wrap items-center md:ml-0 md:justify-center lg:flex-nowrap">
            <button data-intro="control" type="button" onClick={() => step(-1)} aria-label="Destaque anterior" className={control}>
              <Arrow className="size-4! rotate-180" />
            </button>
            {SLIDES.map((s, i) => (
              <button data-intro="control" key={s.name} type="button" onClick={() => go(i)} aria-label={`Mostrar ${s.name}`} aria-current={i === index} className="grid h-9 place-items-center px-2">
                <span className={`relative block h-2.5 overflow-hidden rounded-full border border-white transition-[width,background-color] duration-500 lg:h-3 ${i === index ? `w-8 ${playing ? "" : "bg-white"}` : "w-2.5 lg:w-3"}`}>
                  <span data-timer className="absolute inset-0 origin-left scale-x-0 bg-white" />
                </span>
              </button>
            ))}
            <button data-intro="control" type="button" onClick={() => step(1)} aria-label="Próximo destaque" className={control}>
              <Arrow className="size-4!" />
            </button>
            <button data-intro="control" type="button" onClick={toggle} aria-label={playing ? "Pausar reprodução automática" : "Iniciar reprodução automática"} className={control}>
              <svg viewBox="0 0 16 16" className="size-3.5" fill="currentColor" aria-hidden="true">
                {playing ? <path d="M4 3h3v10H4zm5 0h3v10H9z" /> : <path d="M4 3l9 5-9 5z" />}
              </svg>
            </button>
          </div>
        </div>

        <div data-hero-foot className="min-w-0 max-w-full md:order-1 lg:absolute lg:bottom-[6%] lg:right-[3.3%] lg:z-10">
          <div data-intro="feature" className="grid grid-cols-[minmax(0,1fr)] border-r border-white/50 pr-3 lg:pr-[1.3vw]">
            {SLIDES.map((s, i) => (
              <div key={s.name} data-identity aria-hidden={i !== index} className={`[grid-area:1/1] ${i ? "invisible" : ""}`}>
                <div className="overflow-hidden"><p data-id-item className="text-[10px] uppercase tracking-wide text-white/80 lg:text-[clamp(.65rem,.9vw,.85rem)]">{s.tag}</p></div>
                <div className="overflow-hidden"><p data-id-item className="display break-words py-0.5 text-base leading-tight sm:text-lg lg:whitespace-nowrap lg:text-[clamp(1rem,1.3vw,1.35rem)]">{s.name}</p></div>
                <div className="overflow-hidden"><p data-id-item className="text-[10px] uppercase text-white/80 lg:text-[clamp(.65rem,.9vw,.85rem)]">{s.place}</p></div>
              </div>
            ))}
          </div>
        </div>
        <p className="sr-only" aria-live={playing ? "off" : "polite"}>
          {`Destaque ${index + 1} de ${SLIDES.length}: ${SLIDES[index].name}`}
        </p>
      </div>
    </section>
  );
}