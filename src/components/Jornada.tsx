import { KineticHeading } from "../motion/KineticHeading";
import { Button, h2, section, wrap } from "./ui/Ui";

const foto = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=75`;

const PASSOS = [
  {
    title: "Acessar",
    text: "Abra o guia do Método EIXO no seu celular.",
    image: foto("photo-1584091377126-3817650725fc"),
    alt: "Mãos segurando um celular sobre uma mesa",
  },
  {
    title: "Observar",
    text: "Anote os momentos em que você adia tarefas ou age por impulso.",
    image: foto("photo-1763729625610-f356196f587a"),
    alt: "Mãos escrevendo em um caderno ao lado de um celular",
  },
  {
    title: "Aplicar",
    text: "Escolha uma prática e leve para a sua rotina, um dia de cada vez.",
    image: foto("photo-1758874383881-cd90c326058e"),
    alt: "Homem sorrindo enquanto usa o celular no sofá",
  },
];

export default function Jornada() {
  return (
    <section id="jornada" className={`overflow-hidden bg-bone text-ink ${section}`}>
      <div className={wrap}>
        <KineticHeading variant="slide" text="Como aplicar" className={h2} />

        <ol className="mt-8 grid gap-10 md:grid-cols-3 md:gap-4">
          {PASSOS.map((p, i) => (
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