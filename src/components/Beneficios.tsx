import { BENEFICIOS, CARROSSEL_BENEFICIOS } from "../types/data";
import { KineticHeading } from "../motion/KineticHeading";
import EditorialCarousel from "./ui/EditorialCarousel";
import { Eyebrow, h2, section, wrap } from "./ui/Ui";

export default function Beneficios() {
  return (
    <section id="beneficios" className={`overflow-hidden bg-coal ${section}`}>
      <div className={wrap}>
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-14">
          <div>
            <Eyebrow chapter="04" label="Primeiros dias" />
            <KineticHeading variant="slide" text="O que pode começar a mudar nos primeiros 7 dias" className={`max-w-3xl ${h2}`} />
            <p data-reveal="up" className="mt-6 max-w-xl text-base leading-relaxed text-white/75">
              Nos primeiros dias de observação e prática, foco, autocontrole e bem-estar podem começar a se manifestar na forma como você conduz suas ações. O ritmo e o resultado variam de pessoa para pessoa — não se trata de garantia universal.
            </p>
          </div>

          <div data-reveal="up">
            <EditorialCarousel
              slides={CARROSSEL_BENEFICIOS}
              ariaLabel="Evolução inicial com o Método EIXO"
              aspect="16/9"
              theme="dark"
            />
          </div>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {BENEFICIOS.map((b) => (
            <article key={b.dimension} data-reveal="up" className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-ink">
              <div className="relative aspect-[16/10] overflow-hidden bg-coal">
                <img
                  src={b.image}
                  alt={b.alt}
                  loading="lazy"
                  className="size-full object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
                {b.status && (
                  <span className="absolute right-4 top-4 rounded-full bg-black/60 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-white/80 backdrop-blur-sm">
                    {b.status}
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col p-7">
                <p className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-white/60">
                  <span className="text-crimson">{b.number}</span>
                  <span>{b.dimension}</span>
                </p>
                <h3 className="display mt-4 text-xl leading-snug">{b.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-white/70">{b.text}</p>
                <p className="mt-6 border-t border-white/10 pt-4 text-xs text-white/50">{b.impact}</p>
              </div>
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
