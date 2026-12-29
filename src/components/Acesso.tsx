import { IMAGES, OFERTA_EIXO } from "../types/data";
import { KineticHeading } from "../motion/KineticHeading";
import { Button, h2, section, wrap } from "./ui/Ui";
import { useSoonNotice } from "./ui/soonNoticeContext";

const PRECO_ANTIGO = "49,90";

const MOTIVOS = [
  { title: "7 dias para desistir", text: "Mudou de ideia? Peça o cancelamento em até 7 dias e receba seu dinheiro de volta." },
  { title: "Prática no celular", text: "Um guia feito para você aplicar o Método EIXO no dia a dia." },
  { title: "Oferta única", text: "Um só produto, sem planos confusos nem cobranças escondidas." },
];

export default function Acesso() {
  const showSoon = useSoonNotice();

  return (
    <section id="planos" className={`overflow-hidden bg-bone text-ink ${section}`}>
      <div className={`${wrap} grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-20`}>
        <img
          data-reveal="up"
          src={IMAGES.acesso}
          alt="Capa do livro EIXO — Para quem foge da linha"
          loading="lazy"
          className="aspect-square w-full object-cover lg:aspect-[8/9] lg:max-h-[80svh]"
        />

        <div className="max-w-xl">
          <KineticHeading variant="slide" text="7 dias para decidir com calma." className={h2} />

          <ul data-reveal="up" className="mt-8 space-y-6">
            {MOTIVOS.map((m) => (
              <li key={m.title}>
                <h3 className="display text-lg sm:text-xl">· {m.title}</h3>
                <p className="mt-1 text-base leading-relaxed text-ink/75">{m.text}</p>
              </li>
            ))}
          </ul>

          <details className="mt-6 border-y border-ink/15 py-3">
            <summary className="cursor-pointer text-sm font-medium">Ver o que está previsto no guia</summary>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink/75">
              {OFERTA_EIXO.includes.map((item) => (
                <li key={item}>✓ {item}</li>
              ))}
            </ul>
          </details>

          <div className="mt-6">
            <p className="text-sm text-ink/70">{OFERTA_EIXO.name}</p>
            <p className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="text-base text-ink/60">
                De <del className="decoration-crimson decoration-2">R$ {PRECO_ANTIGO}</del>
              </span>
              <span className="text-base text-ink/70">
                por{" "}
                <strong className="display text-4xl text-ink">R$ {OFERTA_EIXO.price}</strong>
              </span>
            </p>
          </div>

          <Button
            onClick={() =>
              showSoon({
                badge: "Abertura em breve",
                title: "Acesso ao Método EIXO",
                description: `O checkout oficial do Método EIXO (Nucleo Academy), de R$ ${PRECO_ANTIGO} por R$ ${OFERTA_EIXO.price}, será liberado em breve, com confirmação do formato do guia e condições de garantia.`,
              })
            }
            className="mt-5 flex w-full items-center justify-center gap-4 rounded-full! bg-ink! px-10 py-4 text-base font-medium text-white! shadow-none transition-colors hover:bg-crimson! sm:w-auto sm:min-w-[18rem]"
          >
            Garantir meu acesso
          </Button>

          <p className="mt-4 text-xs leading-relaxed text-ink/60">
            Checkout abre em breve. Formato técnico do guia (PDF/web), condições de pagamento, procedimento de reembolso e eventual garantia adicional serão detalhados antes de qualquer cobrança.
          </p>
        </div>
      </div>
    </section>
  );
}