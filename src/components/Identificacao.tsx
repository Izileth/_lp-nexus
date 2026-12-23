import { GALERIA_ROTINA, PARA_QUEM_NAO, SITUACOES } from "../types/data";
import { KineticHeading } from "../motion/KineticHeading";
import { Button, h2, section, wrap } from "./ui/Ui";

export default function Identificacao() {
  const imagem = GALERIA_ROTINA[0];

  return (
    <section id="para-quem" className={`overflow-hidden bg-bone text-ink ${section}`}>
      <div className={`${wrap} grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-20`}>
        <div>
          <KineticHeading variant="slide" text="Cansado de adiar e recomeçar toda semana?" className={h2} />
          <p data-reveal="up" className="mt-5 max-w-xl text-base leading-relaxed text-ink/75">
            Veja se alguma destas situações faz parte da sua rotina:
          </p>

          <ul className="mt-6 grid gap-3 min-[480px]:grid-cols-2">
            {SITUACOES.slice(0, 4).map((s) => (
              <li key={s.number} data-reveal="up" className="rounded-2xl bg-ink p-5 text-white sm:p-6">
                <p className="display text-4xl leading-none sm:text-5xl">{s.number}</p>
                <p className="mt-3 text-sm font-semibold leading-snug">{s.title}</p>
              </li>
            ))}
          </ul>

          <p data-reveal="up" className="mt-5 max-w-xl text-xs italic leading-relaxed text-ink/60">
            Reconhecer-se nesses pontos não é um diagnóstico. Os resultados com o método variam de pessoa para pessoa.
          </p>

          <details className="mt-4 max-w-xl text-sm text-ink/75">
            <summary className="cursor-pointer font-medium text-ink">Quando o EIXO não é indicado</summary>
            <ul className="mt-3 space-y-2">
              {PARA_QUEM_NAO.map((item) => (
                <li key={item}>— {item}</li>
              ))}
            </ul>
          </details>

          <Button
            href="#planos"
            className="mt-7 flex w-full items-center justify-center rounded-full! bg-ink! px-10 py-4 text-base font-medium text-white! transition-colors hover:bg-crimson! sm:w-max"
          >
            Conhecer o EIXO →
          </Button>
        </div>

        <img
          data-reveal="up"
          src={imagem.image}
          alt={imagem.label}
          loading="lazy"
          className="aspect-[4/3] w-full rounded-3xl object-cover lg:aspect-square"
        />
      </div>
    </section>
  );
}