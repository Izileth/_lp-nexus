import { BENEFICIOS } from "../types/data";
import { KineticHeading } from "../motion/KineticHeading";
import { Eyebrow, h2, section, wrap } from "./ui/Ui";

export default function Beneficios() {
  return (
    <section id="beneficios" className={`overflow-hidden bg-coal ${section}`}>
      <div className={wrap}>
        <div className="grid gap-8 lg:grid-cols-[3fr_2fr] lg:items-end">
          <div>
            <Eyebrow chapter="03" label="Benefícios" />
            <KineticHeading variant="slide" text="Por que isso importa no dia a dia" className={`max-w-3xl ${h2}`} />
          </div>
          <p data-reveal="up" className="max-w-md text-base leading-relaxed text-white/70 lg:justify-self-end lg:pb-2">
            Mais do que características de produto, o foco está nos ganhos que você percebe, organiza e aplica com consistência.
          </p>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {BENEFICIOS.map((b) => (
            <article key={b.dimension} data-reveal="up" className="flex flex-col rounded-2xl border border-white/10 bg-ink p-7 lg:p-8">
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
                <p className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-white/60">
                  <span className="text-crimson">{b.number}</span>
                  <span>{b.dimension}</span>
                </p>
                {b.status && (
                  <span className="rounded-full border border-white/15 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-white/65">
                    {b.status}
                  </span>
                )}
              </div>
              <h3 className="display mt-6 text-xl leading-snug">{b.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-white/70">{b.text}</p>
              <p className="mt-6 border-t border-white/10 pt-4 text-xs text-white/50">{b.impact}</p>
            </article>
          ))}
        </div>

        <p data-reveal="up" className="mt-8 max-w-2xl text-xs leading-relaxed text-white/45">
          * A categoria “Dimensional” está preservada conforme o guia do projeto e será refinada assim que sua definição operacional for confirmada.
        </p>
      </div>
    </section>
  );
}
