import { JORNADA_PASSOS } from "../types/data";
import { KineticHeading } from "../motion/KineticHeading";
import { Button, Eyebrow, h2, section, wrap } from "./ui/Ui";

export default function Jornada() {
  return (
    <section id="jornada" className={`overflow-hidden bg-bone text-ink ${section}`}>
      <div className={wrap}>
        <Eyebrow dark chapter="05" label="Como funciona" />
        <KineticHeading variant="slide" text="Como funciona?" className={h2} />

        <ol className="mt-8 grid gap-10 md:grid-cols-3 md:gap-4">
          {JORNADA_PASSOS.map((p, i) => (
            <li key={p.title} data-reveal="up">
              <img src={p.image} alt={p.alt} loading="lazy" className="aspect-[3/2] w-full object-cover" />
              <h3 className="display mt-5 text-xl sm:text-2xl">
                Passo {i + 1}: {p.title}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-ink/75">{p.text}</p>
            </li>
          ))}
        </ol>

        <Button
          href="#planos"
          className="mt-10 flex w-full items-center justify-center rounded-full! bg-ink! px-10 py-4 text-base font-medium text-white! transition-colors hover:bg-crimson! sm:w-max"
        >
          Conhecer o acesso →
        </Button>
      </div>
    </section>
  );
}