import { GALERIA_ROTINA, PARA_QUEM_NAO, SITUACOES } from "../types/data";
import { KineticHeading } from "../motion/KineticHeading";
import { Button, Eyebrow, h2, section, wrap } from "./ui/Ui";

export default function Identificacao() {
  const imagem = GALERIA_ROTINA[0];

  return (
    <section id="para-quem" className={`overflow-hidden bg-bone text-ink ${section}`}>
      <div className={`${wrap} grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-20`}>
        <div>
          <Eyebrow dark chapter="02" label="Identificação" />
          <KineticHeading variant="slide" text="Cansado de adiar e recomeçar toda semana?" className={h2} />
          <p data-reveal="up" className="mt-5 max-w-xl text-base leading-relaxed text-ink/75">
            <strong className="font-semibold text-ink">
              Você não está apenas adiando uma tarefa. Pode estar evitando o desconforto que ela provoca.
            </strong>{" "}
            Veja se alguma destas situações faz parte da sua rotina:
          </p>

          <ul className="mt-8 border-t border-ink/15">
            {SITUACOES.slice(0, 4).map((s) => (
              <li
                key={s.number}
                data-reveal="up"
                className="flex items-baseline gap-5 border-b border-ink/15 py-5"
              >
                <span className="display text-xs text-ink/40">{s.number}</span>
                <p className="display text-lg uppercase leading-tight sm:text-xl">{s.title}</p>
              </li>
            ))}
          </ul>

          <div data-reveal="up" className="border-b border-ink/15 py-6">
            <p className="display text-xs uppercase text-ink/40">O que a psicologia explica</p>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-ink/75">
              Muitas vezes, o problema não é falta de capacidade ou de conhecimento. Ansiedade,
              insegurança, frustração e tédio podem fazer você trocar o que importa por uma
              satisfação imediata. O alívio vem agora, mas o peso fica para depois.
            </p>
            <cite className="mt-3 block text-xs not-italic leading-relaxed text-ink/60">
              Sirois, F. M.; Pychyl, T. A. (2013). Procrastination and the priority of short-term
              mood regulation: consequences for future self.{" "}
              <em>Social and Personality Psychology Compass</em>, 7(2), 115–127.{" "}
              <a
                href="https://doi.org/10.1111/spc3.12011"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-ink"
              >
                DOI: 10.1111/spc3.12011
              </a>
            </cite>
          </div>

          <details className="group border-b border-ink/15 text-sm text-ink/75">
            <summary className="flex cursor-pointer list-none items-center justify-between py-5 font-medium text-ink [&::-webkit-details-marker]:hidden">
              Quando o EIXO não é indicado
              <span aria-hidden="true" className="text-lg transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <ul className="space-y-2 pb-5">
              {PARA_QUEM_NAO.map((item) => (
                <li key={item}>— {item}</li>
              ))}
            </ul>
          </details>

          <Button
            href="#planos"
            className="mt-8 flex w-full items-center justify-center rounded-full! bg-ink! px-10 py-4 text-base font-medium text-white! transition-colors hover:bg-neutral-700! sm:w-max"
          >
            Conhecer o EIXO →
          </Button>

          <p data-reveal="up" className="mt-5 max-w-xl text-xs leading-relaxed text-ink/60">
            Reconhecer-se nesses pontos não é um diagnóstico. Os resultados com o método variam de
            pessoa para pessoa.
          </p>
        </div>

        <img
          data-reveal="up"
          src={imagem.image}
          alt={imagem.label}
          loading="lazy"
          className="aspect-[4/3] w-full object-cover lg:aspect-square"
        />
      </div>
    </section>
  );
}