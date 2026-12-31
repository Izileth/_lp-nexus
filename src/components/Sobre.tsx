import { IMAGES } from "../types/data";
import { KineticHeading } from "../motion/KineticHeading";
import { Eyebrow, h2, section, wrap } from "./ui/Ui";

const VALORES = [
  ["Conhecimento", "Base clara para compreender padrões que alimentam procrastinação, impulsos e perda de foco."],
  ["Observação", "Olhar estruturado sobre o próprio comportamento além da percepção imediata."],
  ["Prática", "Aplicação realista e consistente no cotidiano, apoiada em direção e autocontrole."],
];

export default function Sobre() {
  return (
    <section id="sobre" className={`overflow-clip bg-bone text-ink ${section}`}>
      <div className={`${wrap} grid gap-12 lg:grid-cols-2 lg:gap-20`}>
        {/* Composição fixa via CSS: a foto acompanha a leitura no desktop */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div data-reveal="clip" className="relative aspect-square overflow-hidden rounded-2xl bg-neutral-300 lg:aspect-auto lg:h-[min(720px,calc(100svh-9rem))]">
            <img data-parallax="7" src={IMAGES.manifesto} alt="Checklist de Autogestão — O ritual da manhã em 1 página, em livro e celular" loading="lazy" className="absolute inset-x-0 -top-[9%] h-[118%] w-full object-cover object-center" />
          </div>
        </div>
        <div className="lg:py-16">
          <Eyebrow dark chapter="06" label="A marca por trás do EIXO" />
          <KineticHeading variant="scrub" text="Por trás do Método EIXO está a Nucleo Academy" className={h2} />
          <p data-reveal="up" className="mt-8 max-w-xl text-lg leading-relaxed text-ink/75">
            A Nucleo Academy é a marca-mãe: um ecossistema de desenvolvimento pessoal fundamentado no domínio próprio. O Método EIXO nasce dessa base como uma aplicação direta e acessível para foco, autocontrole e consistência em 30 dias.
          </p>
          <dl className="mt-10 border-t border-ink/15 lg:mt-20">
            {VALORES.map(([term, desc]) => (
              <div key={term} data-reveal="up" className="grid gap-1 border-b border-ink/15 py-6 sm:grid-cols-[10rem_1fr] sm:gap-6 lg:py-10">
                <dt className="display text-sm">{term}</dt>
                <dd className="text-ink/70">{desc}</dd>
              </div>
            ))}
          </dl>

          <div data-reveal="up" className="mt-10 rounded-2xl border border-ink/12 bg-white/80 p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="display text-xs">Uso pela equipe Nucleo Academy</p>
              <span className="rounded-full border border-ink/15 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-ink/60">
                Em uso
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-ink/70">
              Um método utilizado pela própria equipe da Nucleo Academy e que já está sendo compartilhado pela sua rede — sem números ou endossos não verificados.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
