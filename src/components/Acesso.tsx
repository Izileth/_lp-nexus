import { CARROSSEL_ACESSO, OFERTA_EIXO } from "../types/data";
import { KineticHeading } from "../motion/KineticHeading";
import EditorialCarousel from "./ui/EditorialCarousel";
import { Button, Eyebrow, h2, section, wrap } from "./ui/Ui";
import { useSoonNotice } from "./ui/soonNoticeContext";

export default function Acesso() {
  const showSoon = useSoonNotice();

  return (
    <section id="planos" className={`overflow-hidden bg-bone text-ink ${section}`}>
      <div className={wrap}>
        <div className="grid gap-10 lg:grid-cols-[1fr_0.95fr] lg:items-center lg:gap-14">
          <div>
            <Eyebrow dark chapter="08" label="Acesso ao Método EIXO" />
            <KineticHeading variant="slide" text="Produto único. Valor direto." className={`max-w-3xl ${h2}`} />
            <p data-reveal="up" className="mt-6 max-w-md text-base leading-relaxed text-ink/70">
              Sem planos confusos ou cobranças escondidas. O Método EIXO, da Nucleo Academy, está disponível em oferta única para aplicação prática no celular.
            </p>
          </div>

          <div data-reveal="up">
            <EditorialCarousel
              slides={CARROSSEL_ACESSO}
              ariaLabel="Prévia visual do Método EIXO"
              aspect="16/10"
              theme="light"
            />
          </div>
        </div>

        <article
          data-reveal="up"
          className="mt-14 grid gap-10 rounded-3xl bg-ink p-8 text-white sm:p-12 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-16"
        >
          <div className="lg:border-r lg:border-white/15 lg:pr-12">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-crimson">
              {`${OFERTA_EIXO.brand} · Produto único`}
            </p>
            <h3 className="display mt-4 text-3xl sm:text-5xl">{OFERTA_EIXO.name}</h3>
            <p className="mt-4 max-w-md text-base leading-relaxed text-white/75">
              {OFERTA_EIXO.subtitle}
            </p>

            <div className="mt-8 flex items-baseline gap-2 border-t border-white/15 pt-8">
              <span className="text-base font-medium text-white/65">R$</span>
              <span className="display text-6xl tracking-tight sm:text-7xl">{OFERTA_EIXO.price}</span>
            </div>
            <p className="mt-2 text-xs uppercase tracking-[0.18em] text-white/50">
              Valor único de referência · Sem descontos fictícios
            </p>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/55">O que está previsto no guia</p>
            <ul className="mt-6 space-y-4 text-sm leading-relaxed text-white/85 sm:text-base">
              {OFERTA_EIXO.includes.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden="true" className="text-crimson">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <Button
              tone="light"
              onClick={() =>
                showSoon({
                  badge: "Abertura em breve",
                  title: "Acesso ao Método EIXO",
                  description: `O checkout oficial do Método EIXO (Nucleo Academy) por R$ ${OFERTA_EIXO.price} será liberado em breve, com confirmação do formato do guia e condições de garantia.`,
                })
              }
              className="mt-9 w-full py-4 text-sm sm:w-auto sm:px-12"
            >
              Acessar o Método EIXO
            </Button>

            <p className="mt-5 text-xs leading-relaxed text-white/45">
              Formato técnico do guia (PDF/web), condições de pagamento e eventual política de garantia e reembolso serão detalhados no checkout antes de qualquer cobrança.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
