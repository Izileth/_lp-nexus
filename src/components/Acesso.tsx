import { IMAGES } from "../data";
import { KineticHeading } from "../motion/KineticHeading";
import { Eyebrow, h2, section, wrap } from "../components/ui";

const VALORES = [
  ["Método", "Um plano claro, com metas semanais que você consegue medir."],
  ["Mentoria", "Direção de quem ajuda você a enxergar o próximo passo."],
  ["Irmandade", "Homens que cobram, apoiam e celebram a evolução uns dos outros."],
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
          <Eyebrow dark chapter="04" label="Sobre a Nexus" />
          <KineticHeading variant="scrub" text="Nenhum homem evolui por acaso" className={h2} />
          <p data-reveal="up" className="mt-8 max-w-xl text-lg leading-relaxed text-ink/75">
            A Nexus é uma aceleradora de desenvolvimento e inspiração masculina. Unimos método, mentoria e comunidade para transformar intenção em rotina e rotina em resultado.
          </p>
          <dl className="mt-10 border-t border-ink/15 lg:mt-24">
            {VALORES.map(([term, desc]) => (
              <div key={term} data-reveal="up" className="grid gap-1 border-b border-ink/15 py-6 sm:grid-cols-[10rem_1fr] sm:gap-6 lg:py-12">
                <dt className="display text-sm">{term}</dt>
                <dd className="text-ink/70">{desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}