import { DEPOIMENTOS, PILARES_CONFIANCA } from "../types/data";
import { KineticHeading } from "../motion/KineticHeading";
import { Eyebrow, h2, section, wrap } from "./ui/Ui";

const RESERVADOS = ["Relato 01", "Relato 02", "Relato 03"];

export default function Provas() {
  return (
    <section id="provas" className={`overflow-hidden bg-coal ${section}`}>
      <div className={wrap}>
        <div className="grid gap-8 lg:grid-cols-[3fr_2fr] lg:items-end">
          <div>
            <Eyebrow chapter="07" label="Confiança e provas" />
            <KineticHeading variant="slide" text="Clareza que sustenta a confiança" className={`max-w-3xl ${h2}`} />
          </div>
          <p data-reveal="up" className="max-w-lg text-base leading-relaxed text-white/70 lg:justify-self-end lg:pb-2">
            Na Nucleo Academy, confiança nasce da transparência: mostramos o que compõe o método e reservamos espaço apenas para relatos e evidências verificáveis.
          </p>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {PILARES_CONFIANCA.map((item) => (
            <article key={item.number} data-reveal="up" className="flex flex-col rounded-2xl border border-white/10 bg-ink p-7 lg:p-8">
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
                <p className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-white/55">
                  <span className="text-crimson">{item.number}</span>
                  <span>{item.label}</span>
                </p>
                <span className="rounded-full border border-white/15 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-white/70">
                  {item.status}
                </span>
              </div>
              <h3 className="display mt-6 text-xl leading-snug">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/70">{item.text}</p>
            </article>
          ))}
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          <div data-reveal="up" className="rounded-2xl border border-dashed border-white/15 bg-ink/50 p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="display text-sm">Garantia e política de reembolso</p>
              <span className="rounded-full border border-white/15 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-white/65">
                A confirmar
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-white/65">
              Prazo, requisitos, procedimento e exceções de reembolso serão exibidos aqui assim que definidos oficialmente antes da abertura do checkout.
            </p>
          </div>

          <div data-reveal="up" className="rounded-2xl border border-dashed border-white/15 bg-ink/50 p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="display text-sm">Autoridade verificável</p>
              <span className="rounded-full border border-white/15 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-white/65">
                A confirmar
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-white/65">
              Especialistas, instituições ou parceiros só serão exibidos neste espaço mediante uso real, recomendação explícita ou associação verificável.
            </p>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-12">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h3 className="display text-lg">Relatos de participantes</h3>
            <p className="text-xs uppercase tracking-[0.18em] text-white/50">
              {DEPOIMENTOS.length > 0 ? "Depoimentos reais e autorizados" : "Em coleta — nenhum relato fictício publicado"}
            </p>
          </div>

          {DEPOIMENTOS.length > 0 ? (
            <div className="mt-8 grid gap-5 lg:grid-cols-3">
              {DEPOIMENTOS.map((d) => (
                <figure key={`${d.author}-${d.context}`} data-reveal="up" className="flex flex-col justify-between rounded-2xl border border-white/10 bg-ink/80 p-7">
                  <blockquote className="text-base leading-relaxed text-white/85">“{d.quote}”</blockquote>
                  <figcaption className="mt-6 border-t border-white/10 pt-4">
                    <p className="display text-xs">{d.author}</p>
                    <p className="mt-1 text-xs text-white/55">{d.context}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div className="mt-8 grid gap-5 lg:grid-cols-3">
              {RESERVADOS.map((slot) => (
                <div key={slot} data-reveal="up" className="flex flex-col justify-between rounded-2xl border border-dashed border-white/15 bg-ink/40 p-7">
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-crimson">{slot}</p>
                    <p className="mt-4 text-sm leading-relaxed text-white/55">
                      Espaço reservado para relato real e autorizado de participante, com contexto de uso e resultado percebido.
                    </p>
                  </div>
                  <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
                    <span aria-hidden="true" className="size-8 rounded-full border border-dashed border-white/20" />
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-white/60">Aguardando validação</p>
                      <p className="text-[11px] text-white/40">Sem nomes ou números fictícios</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
