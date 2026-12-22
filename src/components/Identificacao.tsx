import { CARROSSEL_IDENTIFICACAO, GALERIA_ROTINA, PARA_QUEM_NAO, PARA_QUEM_SIM, SITUACOES } from "../types/data";
import { KineticHeading } from "../motion/KineticHeading";
import EditorialCarousel from "./ui/EditorialCarousel";
import { Eyebrow, h2, section, wrap } from "./ui/Ui";

export default function Identificacao() {
  return (
    <section id="para-quem" className={`overflow-hidden bg-bone text-ink ${section}`}>
      <div className={wrap}>
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
          <div>
            <Eyebrow dark chapter="02" label="O problema" />
            <KineticHeading variant="slide" text="Você sabe o que precisa fazer, mas trava na constância?" className={`max-w-3xl ${h2}`} />
            <p data-reveal="up" className="mt-6 max-w-xl text-base leading-relaxed text-ink/75 sm:text-lg">
              A procrastinação não precisa definir sua rotina. O primeiro passo é reconhecer, sem culpa nem exagero, os padrões que interrompem o seu progresso.
            </p>
          </div>

          <div data-reveal="up">
            <EditorialCarousel
              slides={CARROSSEL_IDENTIFICACAO}
              ariaLabel="Cenários de identificação do Método EIXO"
              aspect="4/3"
              theme="light"
            />
          </div>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SITUACOES.map((s) => (
            <article key={s.number} data-reveal="up" className="flex flex-col rounded-2xl border border-ink/12 bg-white p-6">
              <p className="text-xs font-medium tracking-[0.2em] text-crimson">{s.number}</p>
              <h3 className="display mt-4 text-lg leading-snug">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/70">{s.text}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {GALERIA_ROTINA.map((g) => (
            <figure key={g.label} data-reveal="up" className="group relative aspect-[16/10] overflow-hidden rounded-2xl bg-neutral-300">
              <img
                src={g.image}
                alt={g.label}
                loading="lazy"
                className="size-full object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-5 text-white">
                <p className="display text-xs tracking-wide">{g.label}</p>
                <p className="mt-1 text-xs text-white/75">{g.text}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <div data-reveal="up" className="rounded-2xl bg-ink p-8 text-white lg:p-10">
            <h3 className="display text-lg">Faz sentido para você se</h3>
            <ul className="mt-6 space-y-3.5 text-sm leading-relaxed text-white/85">
              {PARA_QUEM_SIM.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden="true" className="text-crimson">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div data-reveal="up" className="rounded-2xl border border-ink/15 bg-white p-8 text-ink lg:p-10">
            <h3 className="display text-lg">Não é indicado se</h3>
            <ul className="mt-6 space-y-3.5 text-sm leading-relaxed text-ink/75">
              {PARA_QUEM_NAO.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden="true" className="text-ink/40">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
