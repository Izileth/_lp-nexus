import { FAQ, IMAGES, NAV } from "../types/data";
import { ScrollTrigger } from "../motion/gsap";
import { KineticHeading } from "../motion/KineticHeading";
import { Button, Eyebrow, h2, Logo, section, wrap } from "./ui/Ui";

export function Perguntas() {
  return (
    <section className={section}>
      <div className={`${wrap} grid gap-12 lg:grid-cols-[2fr_3fr]`}>
        <div>
          <Eyebrow chapter="09" label="Dúvidas" />
          <KineticHeading variant="slide" text="Antes de começar" className={h2} />
        </div>
        <div className="border-t border-white/15">
          {FAQ.map((f) => (
            <details key={f.q} data-reveal="up" onToggle={() => ScrollTrigger.refresh()} className="group border-b border-white/15">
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
      <img data-parallax="9" src={IMAGES.cta} alt="" loading="lazy" className="absolute inset-x-0 -top-[12%] h-[124%] w-full object-cover" />
      <div className="absolute inset-0 bg-ink/65" />
      <div className={`${wrap} relative`}>
        <h2 className="display text-[clamp(2.25rem,8vw,6.5rem)] leading-[0.95]">
          <span data-drift="-7" className="block">Mais foco</span>
          <span data-drift="7" className="block">mais eixo</span>
        </h2>
        <p data-reveal="up" className="mx-auto mt-6 max-w-lg text-lg text-white/80">Conquiste mais domínio sobre sua vida em 30 dias com o Método EIXO, da Nucleo Academy.</p>
        <div data-reveal="up" className="mt-9">
          <Button
            href="https://pay.cakto.com.br/3adbrbf_1504731?sck=pagina-de-vendas"
            target="_blank"
            rel="noopener noreferrer"
            className="px-10 py-4 text-sm"
          >
            Acessar por R$ 27,90
          </Button>
        </div>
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
        {/* Confirme o e-mail oficial antes de publicar */}
        <a href="mailto:contato@nucleo.xv1.online" className="text-sm text-white/70 hover:text-white">contato@nucleo.xv1.online</a>
      </div>
      <p className={`${wrap} mt-10 text-xs text-white/40`}>© {new Date().getFullYear()} Nucleo Academy. Todos os direitos reservados.</p>
    </footer>
  );
}