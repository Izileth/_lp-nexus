import { IMAGES } from "../types/data";
import { KineticHeading } from "../motion/KineticHeading";
import { Eyebrow, h2, section, wrap } from "./ui/Ui";

const VALORES = [
  ["Conhecimento", "Conteúdo claro para compreender padrões de pensamento, emoções e comportamentos."],
  ["Métodos", "Processos objetivos para organizar prioridades, escolhas e rotina no dia a dia."],
  ["Ferramentas", "Recursos práticos que apoiam a aplicação contínua em diferentes etapas."],
];

export default function Sobre() {
  return (
    <section id="sobre" className={`overflow-clip bg-bone text-ink ${section}`}>
      <div className={`${wrap} grid gap-12 lg:grid-cols-2 lg:gap-20`}>
        {/* Composição fixa via CSS: a foto acompanha a leitura no desktop */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div data-reveal="clip" className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-neutral-300 lg:aspect-auto lg:h-[min(720px,calc(100svh-9rem))]">
            <img data-parallax="7" src={IMAGES.manifesto} alt="Homem no topo de uma montanha" loading="lazy" className="absolute inset-x-0 -top-[9%] h-[118%] w-full object-cover" />
          </div>
        </div>
        <div className="lg:py-16">
          <Eyebrow dark chapter="06" label="Sobre a Nucleo Academy" />
          <KineticHeading variant="scrub" text="Transformação começa no domínio próprio" className={h2} />
          <p data-reveal="up" className="mt-8 max-w-xl text-lg leading-relaxed text-ink/75">
            A Nucleo Academy é um ecossistema de desenvolvimento pessoal fundamentado no domínio próprio. Reunimos conhecimento, métodos, ferramentas e produtos para ajudar você a compreender e governar pensamentos, emoções, impulsos e comportamentos — com clareza e aplicação real.
          </p>
          <dl className="mt-10 border-t border-ink/15 lg:mt-24">
            {VALORES.map(([term, desc]) => (
              <div key={term} data-reveal="up" className="grid gap-1 border-b border-ink/15 py-6 sm:grid-cols-[10rem_1fr] sm:gap-6 lg:py-12">
                <dt className="display text-sm">{term}</dt>
                <dd className="text-ink/70">{desc}</dd>
              </div>
            ))}
          </dl>

          <div data-reveal="up" className="mt-10 rounded-2xl border border-dashed border-ink/20 bg-white/70 p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="display text-xs">Quem conduz · Autoridade</p>
              <span className="rounded-full border border-ink/15 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-ink/60">
                A confirmar
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-ink/70">
              Espaço reservado para apresentar quem criou a Nucleo Academy, formação verificável, especialistas ou parcerias reais — sem endossos não confirmados.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}