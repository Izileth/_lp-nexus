import { BONUS_SLOTS, PLANOS } from "../types/data";
import { KineticHeading } from "../motion/KineticHeading";
import { Button, Eyebrow, h2, section, wrap } from "./ui/Ui";
import { useSoonNotice } from "./ui/soonNoticeContext";

export default function Acesso() {
  const showSoon = useSoonNotice();

  return (
    <section id="planos" className={`overflow-hidden bg-bone text-ink ${section}`}>
      <div className={wrap}>
        <div className="grid gap-8 lg:grid-cols-[3fr_2fr] lg:items-end">
          <div>
            <Eyebrow dark chapter="08" label="Acesso e planos" />
            <KineticHeading variant="slide" text="Escolha sua porta de entrada" className={`max-w-3xl ${h2}`} />
          </div>
          <p data-reveal="up" className="max-w-md text-base leading-relaxed text-ink/70 lg:justify-self-end lg:pb-2">
            Estrutura desenhada na faixa de referência de R$ 27,90 a R$ 47,90 para tornar o acesso ao ecossistema simples e direto.
          </p>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {PLANOS.map((p) => (
            <article
              key={p.name}
              data-reveal="up"
              className={`flex flex-col rounded-2xl p-8 ${p.featured ? "bg-ink text-white" : "border border-ink/15 bg-white"}`}
            >
              <div className="flex items-center justify-between gap-4">
                <h3 className="display text-xl">{p.name}</h3>
                {p.featured && (
                  <span className="rounded-full bg-crimson px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-white">
                    Destaque
                  </span>
                )}
              </div>

              <p className="mt-6 flex items-baseline gap-1.5">
                <span className="text-sm font-medium opacity-70">R$</span>
                <span className="display text-5xl tracking-tight">{p.price}</span>
              </p>

              <ul className="mb-8 mt-8 flex-1 space-y-3 border-t border-current/10 pt-6 text-sm leading-relaxed">
                {p.perks.map((perk) => (
                  <li key={perk} className="flex gap-3">
                    <span aria-hidden="true" className={p.featured ? "text-white" : "text-crimson"}>✓</span>
                    <span className={p.featured ? "text-white/85" : "text-ink/80"}>{perk}</span>
                  </li>
                ))}
              </ul>

              <Button
                tone={p.featured ? "light" : "dark"}
                onClick={() =>
                  showSoon({
                    badge: "Abertura em breve",
                    title: `Acesso ${p.name}`,
                    description: `O acesso ${p.name} (faixa de referência R$ ${p.price}) terá periodicidade, entregáveis, garantia e checkout confirmados na abertura oficial da Nucleo Academy.`,
                  })
                }
                className="w-full py-3.5 text-sm"
              >
                {`Conhecer ${p.name}`}
              </Button>
            </article>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-dashed border-ink/20 bg-white/75 p-7 sm:p-9">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="display text-base">Bônus e quebra de objeções</h3>
              <p className="mt-1 text-sm text-ink/65">Complementos só serão incluídos quando agregarem utilidade real à oferta.</p>
            </div>
            <span className="rounded-full border border-ink/15 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-ink/60">
              A confirmar
            </span>
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {BONUS_SLOTS.map((b) => (
              <div key={b.title} data-reveal="up" className="rounded-xl border border-ink/10 bg-bone/60 p-5">
                <p className="text-[11px] font-medium uppercase tracking-wider text-crimson">{b.objection}</p>
                <h4 className="display mt-2 text-sm">{b.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{b.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div data-reveal="up" className="mt-8 grid gap-4 border-t border-ink/15 pt-6 text-xs leading-relaxed text-ink/60 sm:grid-cols-2">
          <p>
            * Os valores seguem a faixa de referência definida em <strong className="font-semibold text-ink/80">guide_brand.md</strong> (R$ 27,90–47,90). Periodicidade, parcelamento, entregáveis exatos e links de checkout serão confirmados na publicação oficial.
          </p>
          <p>
            Condições de segurança (prazo de garantia, política de reembolso e cancelamento) serão informadas com clareza antes de qualquer cobrança.
          </p>
        </div>
      </div>
    </section>
  );
}
