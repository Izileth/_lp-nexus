import { BENEFICIOS } from "../types/data";
import { KineticHeading } from "../motion/KineticHeading";
import { Button, h2, section, wrap } from "./ui/Ui";

const SINAIS = [
  "Adia o que é importante até o último minuto",
  "Pega o celular sem perceber e perde o fio do que fazia",
  "Começa um plano na segunda e abandona na quinta",
  "Age por impulso e se arrepende depois",
  "Sabe o que precisa fazer, mas não consegue manter",
];

const IMAGENS = [
  ...BENEFICIOS.map((b) => ({ src: b.image, alt: b.alt })),
  {
    src: "https://images.unsplash.com/photo-1758874383881-cd90c326058e?auto=format&fit=crop&w=800&q=75",
    alt: "Homem sorrindo enquanto usa o celular no sofá",
  },
].slice(0, 4);

export default function Beneficios() {
  return (
    <section id="beneficios" className={`overflow-hidden bg-coal ${section}`}>
      <div className={`${wrap} grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16`}>
        <div className="max-w-xl">
          <KineticHeading variant="slide" text="Disciplina de forma simples." className={h2} />
          <p data-reveal="up" className="mt-5 text-base leading-relaxed text-white/75">
            O Método EIXO ajuda você a identificar os padrões por trás da procrastinação e dos impulsos e a praticar ações mais consistentes, direto pelo celular.
          </p>

          <h3 data-reveal="up" className="mt-8 text-lg font-semibold">É pra você se:</h3>
          <ul data-reveal="up" className="mt-4 space-y-3 text-sm leading-relaxed text-white/80 sm:text-base">
            {SINAIS.map((s) => (
              <li key={s} className="flex gap-3">
                <span aria-hidden="true" className="text-crimson">✓</span>
                <span>{s}</span>
              </li>
            ))}
          </ul>

          <Button
            href="#planos"
            className="mt-9 flex w-full items-center justify-center rounded-full! bg-white! px-10 py-4 text-base font-medium text-ink! transition-colors hover:bg-crimson! hover:text-white! sm:w-max"
          >
            Conhecer o EIXO →
          </Button>
          <p className="mt-5 text-xs leading-relaxed text-white/50">
            Os resultados variam de pessoa para pessoa e não são garantidos. O método não substitui acompanhamento psicológico ou médico.
          </p>
        </div>

        <div data-reveal="up" className="grid grid-cols-2 gap-1.5">
          {IMAGENS.map((img) => (
            <img key={img.src} src={img.src} alt={img.alt} loading="lazy" className="aspect-square size-full object-cover" />
          ))}
        </div>
      </div>
    </section>
  );
}