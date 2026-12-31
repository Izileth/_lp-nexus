import { DEPOIMENTOS, type Depoimento } from "../types/data";
import { KineticHeading } from "../motion/KineticHeading";
import { Eyebrow, h2, section, wrap } from "./ui/Ui";

export default function Provas() {
  const relatos: readonly Depoimento[] = DEPOIMENTOS;
  if (relatos.length === 0) return null;

  return (
    <section id="provas" className={`overflow-hidden bg-coal ${section}`}>
      <div className={wrap}>
        {/* Ao ativar DEPOIMENTOS, renumere Sobre, Acesso e Perguntas (+1) */}
        <Eyebrow chapter="05" label="Relatos" />
        <KineticHeading variant="slide" text="Quem já aplicou o EIXO conta como foi" className={h2} />

        <ul className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible">
          {relatos.map((d) => (
            <li key={`${d.author}-${d.context}`} className="flex w-[80%] shrink-0 snap-start flex-col bg-bone text-ink sm:w-[45%] lg:w-auto">
              {d.image && (
                <img src={d.image} alt={`Foto de ${d.author}`} loading="lazy" className="aspect-[4/5] w-full object-cover" />
              )}
              <figure className="flex flex-1 flex-col p-6">
                {d.title && <h3 className="display text-lg leading-tight">{d.title}</h3>}
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-ink/80">“{d.quote}”</blockquote>
                <figcaption className="mt-5 border-t border-ink/15 pt-4 text-xs text-ink/60">
                  <strong className="block text-ink">{d.author}</strong>
                  {d.context}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}