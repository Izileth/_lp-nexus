import { GALERIA_ROTINA, PARA_QUEM_NAO, SITUACOES } from "../types/data";
import { KineticHeading } from "../motion/KineticHeading";
import { Button, Eyebrow, h2, section, wrap } from "./ui/Ui";

const ILUSTRACOES = [
  // Relógio: adiamento
  <>
    <circle cx="32" cy="32" r="27" strokeDasharray="2 6" />
    <circle cx="32" cy="32" r="18" />
    <path d="M32 21v11l8 5" />
  </>,
  // Ciclo: recomeçar
  <>
    <path d="M50 32a18 18 0 0 1-31 12.5" />
    <path d="M14 32a18 18 0 0 1 31-12.5" />
    <path d="M45 9v11H34M19 55V44h11" />
  </>,
  // Emaranhado: falta de clareza
  <>
    <path d="M8 46C14 16 40 10 38 28S14 46 18 30s34-20 32-2-22 22-16 6 18-4 22 12" />
    <circle cx="8" cy="46" r="3" fill="currentColor" />
    <circle cx="56" cy="46" r="3" fill="currentColor" />
  </>,
  // Lista: tarefas inacabadas
  <>
    <rect x="8" y="10" width="12" height="12" rx="3" />
    <path d="M11 16l3 3 5-6M28 16h28" />
    <rect x="8" y="27" width="12" height="12" rx="3" />
    <path d="M28 33h20" />
    <rect x="8" y="44" width="12" height="12" rx="3" strokeDasharray="3 3" />
    <path d="M28 50h24" strokeDasharray="3 5" />
  </>,
];

export default function Identificacao() {
  const imagem = GALERIA_ROTINA[0];

  return (
    <section id="para-quem" className={`overflow-hidden bg-bone text-ink ${section}`}>
      <div className={`${wrap} grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-20`}>
        <div>
          <Eyebrow dark chapter="02" label="Identificação" />
          <KineticHeading variant="slide" text="Cansado de adiar e recomeçar toda semana?" className={h2} />
          <p data-reveal="up" className="mt-5 max-w-xl text-base leading-relaxed text-ink/75">
            Veja se alguma destas situações faz parte da sua rotina:
          </p>

          <ul className="mt-6 grid gap-3 min-[480px]:grid-cols-2">
            {SITUACOES.slice(0, 4).map((s, i) => {
              const escuro = i === 0 || i === 3;

              return (
                <li
                  key={s.number}
                  data-reveal="up"
                  className={`rounded-2xl border p-5 sm:p-6 ${escuro ? "border-ink bg-ink text-white" : "border-ink/10 bg-white text-ink"
                    }`}
                >
                  <div className="flex items-start justify-between">
                    <span className="display text-3xl leading-none sm:text-4xl">{s.number}</span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 64 64"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="size-10 opacity-70"
                    >
                      {ILUSTRACOES[i]}
                    </svg>
                  </div>
                  <p className="mt-4 text-sm font-semibold leading-snug">{s.title}</p>
                </li>
              );
            })}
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
            className="mt-7 flex w-full items-center justify-center rounded-full! bg-ink! px-10 py-4 text-base font-medium text-white! transition-colors hover:bg-neutral-700! sm:w-max"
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