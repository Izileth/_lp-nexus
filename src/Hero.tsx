import { useState } from "react";
import { SLIDES } from "./types/data";
import { Arrow } from "./Ui";

export default function Hero() {
  const [index, setIndex] = useState(0);
  const slide = SLIDES[index];

  return (
    <section id="inicio" className="relative flex h-svh min-h-[640px] flex-col justify-end overflow-hidden bg-slate-sky lg:block lg:h-svh lg:max-h-[1100px] lg:min-h-[640px]">
      {/* Fundo */}
      {SLIDES.map((s, i) => (
        <img
          key={s.image}
          src={s.image}
          alt=""
          fetchPriority={i === 0 ? "high" : "auto"}
          className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ${s.position} ${i === index ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      {/* Véus para manter o texto legível sobre qualquer foto */}
      <div className="absolute inset-0 bg-slate-sky/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-transparent lg:bg-gradient-to-r lg:from-ink/70 lg:via-ink/20" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-ink/50 to-transparent" />

      {/* Texto principal */}
      <div className="relative z-10 px-5 pb-8 sm:px-8 lg:absolute lg:left-[3.3%] lg:top-[16.5%] lg:p-0">
        <h1 className="display text-[clamp(3.25rem,14vw,7.5rem)] leading-[0.93] tracking-[-0.01em] lg:text-[min(8.25vw,12.4svh,8.5rem)]">
          Força
          <br />
          que
          <br />
          move
          <br />
          você
        </h1>
        <p className="mt-5 max-w-md text-base font-light leading-snug text-white/85 sm:text-lg lg:mt-[min(2.2vw,3svh)] lg:max-w-[33vw] lg:text-[clamp(1rem,1.7vw,1.5rem)]">
          Treine corpo e mente. Descubra mentores. Construa o seu legado.
        </p>
        <div className="mt-7 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:items-center min-[420px]:gap-7 lg:mt-[min(3.4vw,4svh)] lg:gap-[3vw]">
          <a href="#planos" className="rounded-full bg-white px-8 py-3.5 text-center text-sm font-semibold text-ink transition hover:scale-[1.03] lg:px-[3.3vw] lg:py-[1.2vw] lg:text-[clamp(.875rem,1.25vw,1.15rem)]">
            Começar Agora
          </a>
          <a href="#programas" className="group flex items-center justify-center gap-4 py-2 text-sm lg:text-[clamp(.875rem,1.25vw,1.15rem)]">
            Explorar Premium
            <Arrow className="transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>

      {/* Rodapé do hero: marca + indicadores + destaque */}
      <div className="relative z-10 flex flex-col items-start gap-3 px-5 pb-6 min-[480px]:flex-row min-[480px]:items-end min-[480px]:justify-between sm:px-8 lg:contents">
        <div className="flex flex-col items-start md:absolute md:bottom-6 md:left-1/2 md:-translate-x-1/2 md:items-center lg:bottom-[2.6%] lg:z-10">
          <p className="display text-xl leading-none sm:text-2xl lg:text-[clamp(1.5rem,2.9vw,2.75rem)]">Nexusprime</p>
          <div className="mt-1 flex">
            {SLIDES.map((s, i) => (
              <button key={s.name} type="button" onClick={() => setIndex(i)} aria-label={`Mostrar destaque ${i + 1}`} aria-current={i === index} className="grid size-7 place-items-center lg:size-8">
                <span className={`size-2.5 rounded-full border border-white transition lg:size-3 ${i === index ? "bg-white" : ""}`} />
              </button>
            ))}
          </div>
        </div>

        <div className="border-r border-white/50 pr-3 text-left lg:absolute lg:bottom-[6%] lg:right-[3.3%] lg:z-10 lg:pr-[1.3vw]" aria-live="polite">
          <p className="text-[10px] uppercase tracking-wide text-white/80 lg:text-[clamp(.65rem,.9vw,.85rem)]">{slide.tag}</p>
          <p className="display text-base leading-tight sm:text-lg lg:text-[clamp(1.125rem,1.8vw,1.7rem)]">{slide.name}</p>
          <p className="text-[10px] uppercase text-white/80 lg:text-[clamp(.65rem,.9vw,.85rem)]">{slide.place}</p>
        </div>
      </div>
    </section>
  );
}