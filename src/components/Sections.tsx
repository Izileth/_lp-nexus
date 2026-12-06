import { FAQ, IMAGES, JORNADA, PILARES, PLANOS, PROGRAMAS, NAV } from "../types/data";
import { Arrow, Heading, Logo } from "../components/ui/Ui";

const wrap = "mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12";
const section = "py-20 lg:py-32";

export function Pilares() {
  return (
    <div className="border-y border-white/10 bg-crimson py-5">
      <ul className={`${wrap} grid grid-cols-3 gap-y-3 text-center lg:flex lg:justify-between`}>
        {PILARES.map((p) => (
          <li key={p} className="display text-xs sm:text-base lg:text-lg">{p}</li>
        ))}
      </ul>
    </div>
  );
}

export function Sobre() {
  return (
    <section id="sobre" className={`bg-bone text-ink ${section}`}>
      <div className={`${wrap} grid items-center gap-12 lg:grid-cols-2 lg:gap-20`}>
        <img src={IMAGES.manifesto} alt="Homem no topo de uma montanha" loading="lazy" className="aspect-[4/3] w-full rounded-2xl bg-neutral-300 object-cover lg:aspect-[4/5]" />
        <div>
          <Heading dark eyebrow="Sobre o Nucleo" title="Nenhum homem evolui por acaso" />
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink/75">
            O Nucleo é uma aceleradora de desenvolvimento e inspiração masculina. Unimos método, mentoria e comunidade para transformar intenção em rotina e rotina em resultado.
          </p>
          <dl className="mt-10 divide-y divide-ink/15 border-y border-ink/15">
            {[
              ["Método", "Um plano claro, com metas semanais que você consegue medir."],
              ["Mentoria", "Direção de quem ajuda você a enxergar o próximo passo."],
              ["Irmandade", "Homens que cobram, apoiam e celebram a evolução uns dos outros."],
            ].map(([term, desc]) => (
              <div key={term} className="grid gap-1 py-5 sm:grid-cols-[10rem_1fr] sm:gap-6">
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

export function Programas() {
  return (
    <section id="programas" className={section}>
      <div className={wrap}>
        <Heading eyebrow="Programas" title="Quatro frentes. Um homem completo." />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {PROGRAMAS.map((p) => (
            <a key={p.title} href="#planos" className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-2xl bg-coal p-6">
              <img src={p.image} alt="" loading="lazy" className="absolute inset-0 size-full object-cover grayscale transition duration-500 group-hover:scale-105 group-hover:grayscale-0" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              <div className="relative">
                <h3 className="display text-2xl">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">{p.text}</p>
                <span className="mt-5 flex items-center gap-3 text-sm font-medium">Ver trilha <Arrow className="transition-transform group-hover:translate-x-1" /></span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Jornada() {
  return (
    <section id="jornada" className={`bg-coal ${section}`}>
      <div className={wrap}>
        <Heading eyebrow="A jornada" title="90 dias para mudar de nível" />
        <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {JORNADA.map((j) => (
            <li key={j.title} className="border-t-2 border-crimson pt-6">
              <p className="text-xs uppercase tracking-widest text-white/50">{j.phase}</p>
              <h3 className="display mt-3 text-xl">{j.title}</h3>
              <p className="mt-3 leading-relaxed text-white/70">{j.text}</p>
            </li>
          ))}
        </ol>
        <div className="relative mt-20 overflow-hidden rounded-2xl">
          <img src={IMAGES.comunidade} alt="Homens reunidos em volta de uma mesa" loading="lazy" className="h-[420px] w-full bg-ink object-cover lg:h-[520px]" />
          <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/40 to-transparent p-6 sm:p-10">
            <h3 className="display max-w-2xl text-2xl leading-tight sm:text-4xl">Sozinho você começa. Em irmandade você sustenta.</h3>
            <a href="#planos" className="mt-6 self-start rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-ink">Entrar na comunidade</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Planos() {
  return (
    <section id="planos" className={`bg-bone text-ink ${section}`}>
      <div className={wrap}>
        <Heading dark eyebrow="Planos" title="Escolha seu compromisso" />
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {PLANOS.map((p) => (
            <article key={p.name} className={`flex flex-col rounded-2xl p-8 ${p.featured ? "bg-ink text-white" : "border border-ink/15 bg-white"}`}>
              <div className="flex items-center justify-between">
                <h3 className="display text-xl">{p.name}</h3>
                {p.featured && <span className="rounded-full bg-crimson px-3 py-1 text-xs font-medium">Recomendado</span>}
              </div>
              <p className="mt-6"><span className="display text-5xl">R$ {p.price}</span><span className="opacity-60"> /mês</span></p>
              <ul className="mb-8 mt-8 flex-1 space-y-3">
                {p.perks.map((perk) => (
                  <li key={perk} className="flex gap-3"><span aria-hidden="true" className={p.featured ? "text-white" : "text-crimson"}>✓</span>{perk}</li>
                ))}
              </ul>
              {/* Troque o href pelo link do seu checkout */}
              <a href="#contato" className={`rounded-full py-3.5 text-center text-sm font-semibold transition hover:opacity-85 ${p.featured ? "bg-white text-ink" : "bg-ink text-white"}`}>
                Assinar {p.name}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Perguntas() {
  return (
    <section className={section}>
      <div className={`${wrap} grid gap-12 lg:grid-cols-[2fr_3fr]`}>
        <Heading eyebrow="Dúvidas" title="Antes de começar" />
        <div className="border-t border-white/15">
          {FAQ.map((f) => (
            <details key={f.q} className="group border-b border-white/15">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-medium [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden="true" className="text-2xl font-light transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="max-w-xl pb-6 leading-relaxed text-white/70">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Chamada() {
  return (
    <section className="relative overflow-hidden py-28 text-center lg:py-44">
      <img src={IMAGES.cta} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0 bg-ink/65" />
      <div className={`${wrap} relative`}>
        <h2 className="display text-[clamp(2.25rem,8vw,6.5rem)] leading-[0.9]">Sua melhor<br />versão espera</h2>
        <p className="mx-auto mt-6 max-w-md text-lg text-white/80">O primeiro passo é decidir. O resto é constância.</p>
        <a href="#planos" className="mt-9 inline-block rounded-full bg-white px-10 py-4 text-sm font-semibold text-ink transition hover:scale-[1.03]">Começar Agora</a>
      </div>
    </section>
  );
}

export function Rodape() {
  return (
    <footer id="contato" className="py-14">
      <div className={`${wrap} flex flex-col gap-10 md:flex-row md:items-center md:justify-between`}>
        <Logo />
        <nav className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/70" aria-label="Rodapé">
          {NAV.map((n) => <a key={n.href} href={n.href} className="hover:text-white">{n.label}</a>)}
        </nav>
        {/* Troque pelo seu e-mail real */}
        <a href="mailto:contato@seudominio.com.br" className="text-sm text-white/70 hover:text-white">contato@seudominio.com.br</a>
      </div>
      <p className={`${wrap} mt-10 text-xs text-white/40`}>© {new Date().getFullYear()} Nucleo. Todos os direitos reservados.</p>
    </footer>
  );
}