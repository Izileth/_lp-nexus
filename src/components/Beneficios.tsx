import { BENEFICIOS, IMAGES } from "../types/data";
import { KineticHeading } from "../motion/KineticHeading";
import { Eyebrow, h2, section, wrap } from "./ui/Ui";

export default function Beneficios() {
  return (
    <section id="beneficios" className={`overflow-hidden bg-coal ${section}`}>
      <div className={wrap}>
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
          <div>
            <Eyebrow chapter="04" label="Primeiros dias" />
            <KineticHeading variant="slide" text="O que pode começar a mudar nos primeiros 7 dias" className={`max-w-3xl ${h2}`} />
            <p data-reveal="up" className="mt-6 max-w-xl text-base leading-relaxed text-white/75">
              Nos primeiros dias de observação e prática, foco, autocontrole e bem-estar podem começar a se manifestar na forma como você conduz suas ações. O ritmo e o resultado variam de pessoa para pessoa — não se trata de garantia universal.
            </p>
          </div>

          <div data-reveal="clip" className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-ink">
            <img
              data-parallax="6"
              src={IMAGES.eixo.beneficios}
              alt="Composição escultórica minimalista com dois blocos alinhados por uma linha central vertical"
              loading="lazy"
              className="absolute inset-x-0 -top-[8%] h-[116%] w-full object-cover"
            />
          </div>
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
          * Os 7 dias são apresentados como marco inicial esperado, não como promessa garantida ou alegação clínica. A categoria “Dimensional” segue pendente de definição final pelo projeto.
        </p>
      </div>
    </section>
  );
}
