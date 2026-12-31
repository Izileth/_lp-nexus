import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { IMAGES, OFERTA_EIXO } from "../../types/data";
import { gsap, MQ, prefersReduced, useGSAP } from "../../motion/gsap";
import { Button } from "../ui/Ui";

const REDIRECT_MS = 2200;
const REDUCED_REDIRECT_MS = 1200;

const STEPS = [
  { threshold: 0, label: "Oferta aplicada" },
  { threshold: 34, label: "Ambiente seguro validado" },
  { threshold: 72, label: "Abrindo checkout oficial" },
];

export default function CheckoutRedirect() {
  const rootRef = useRef<HTMLDivElement>(null);
  const redirectedRef = useRef(false);
  const [progress, setProgress] = useState(0);
  const [redirecting, setRedirecting] = useState(false);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = `Preparando checkout — ${OFERTA_EIXO.name}`;
    document.documentElement.style.overflow = "";
    window.scrollTo({ top: 0, behavior: "instant" });
    return () => {
      document.title = previousTitle;
    };
  }, []);

  useEffect(() => {
    const duration = prefersReduced() ? REDUCED_REDIRECT_MS : REDIRECT_MS;
    const start = performance.now();
    let rafId = 0;

    const triggerRedirect = () => {
      if (redirectedRef.current) return;
      redirectedRef.current = true;
      setRedirecting(true);
      window.location.assign(OFERTA_EIXO.checkoutUrl);
    };

    const tick = (now: number) => {
      const elapsed = now - start;
      const linear = Math.min(1, elapsed / duration);
      // Curva suave: acelera no início para dar sensação de resposta imediata e prepara no final
      const eased = 1 - Math.pow(1 - linear, 2.1);
      setProgress(eased * 100);

      if (linear < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        triggerRedirect();
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const tl = gsap.timeline({ defaults: { ease: "rise" } });
        tl.fromTo("[data-chk-top]", { y: -10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45 }, 0)
          .fromTo(
            "[data-chk-card]",
            { y: 18, opacity: 0, scale: 0.985 },
            { y: 0, opacity: 1, scale: 1, duration: 0.55, ease: "cut" },
            0.04,
          )
          .from(
            "[data-chk-stagger]",
            { y: 10, opacity: 0, duration: 0.4, stagger: 0.05 },
            0.18,
          );

        gsap.to("[data-chk-dot]", {
          scale: 1.5,
          opacity: 0.35,
          duration: 0.9,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        gsap.fromTo(
          "[data-chk-glow]",
          { opacity: 0.22, scale: 0.92 },
          { opacity: 0.42, scale: 1.08, duration: 2.8, repeat: -1, yoyo: true, ease: "sine.inOut" },
        );

        return () => {
          tl.kill();
        };
      });
    },
    { scope: rootRef },
  );

  const rounded = Math.round(progress);
  const activeStepIndex = STEPS.reduce((acc, s, idx) => (progress >= s.threshold ? idx : acc), 0);

  return (
    <div
      ref={rootRef}
      className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-ink px-4 py-8 text-white sm:px-6"
    >
      {/* Luz ambiente discreta (sem imagem de fundo poluindo) */}
      <div
        data-chk-glow
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 size-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-crimson/20 blur-[110px]"
      />

      <div className="relative z-10 w-full max-w-[460px]">
        {/* Topo compacto e proporcional */}
        <header data-chk-top className="mb-5 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2.5 text-white/90 transition-colors hover:text-white">
            <svg viewBox="0 0 44 64" className="h-8 w-auto" fill="none" stroke="currentColor" strokeWidth="2.8" aria-hidden="true">
              <path d="M5 12 4 2l9 5 9-6 9 6 9-5-1 10z" fill="currentColor" stroke="none" />
              <path d="M3 17h38v28L22 61 3 45z" />
              <path d="M12 42V25l20 17V25" strokeWidth="4" />
            </svg>
            <span className="text-[11px] font-medium uppercase leading-[1.15] tracking-wider">
              Nucleo<br />Academy
            </span>
          </Link>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-coal/80 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-white/75">
            <svg
              viewBox="0 0 24 24"
              className="size-3 text-crimson"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              aria-hidden="true"
            >
              <rect x="4" y="11" width="16" height="10" rx="2" />
              <path d="M8 11V7a4 4 0 0 1 8 0v4" />
            </svg>
            <span>Checkout seguro</span>
          </span>
        </header>

        {/* Card enxuto e equilibrado */}
        <main
          data-chk-card
          className="relative overflow-hidden rounded-2xl border border-white/12 bg-coal/95 p-6 shadow-2xl sm:p-7"
        >
          {/* Progresso na borda superior */}
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-white/8">
            <div
              className="h-full origin-left bg-crimson"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>

          {/* Cabeçalho de status */}
          <div data-chk-stagger className="flex items-center justify-between gap-3">
            <p className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-crimson">
              <span data-chk-dot className="size-1.5 rounded-full bg-crimson" aria-hidden="true" />
              <span>{redirecting ? "Abrindo pagamento" : "Preparando acesso"}</span>
            </p>
            <span className="display text-xs tabular-nums text-white/80">{rounded}%</span>
          </div>

          <h1 data-chk-stagger className="display mt-2.5 text-[clamp(1.4rem,4.5vw,1.9rem)] leading-[1.05]">
            Indo para o checkout
          </h1>
          <p data-chk-stagger className="mt-1.5 text-sm text-white/65">
            {redirecting
              ? "Abrindo o ambiente oficial de pagamento..."
              : "Aguarde um instante enquanto preparamos sua oferta."}
          </p>

          {/* Resumo do produto com capa proporcional (1154x1363 ≈ 17:20, sem corte) */}
          <div
            data-chk-stagger
            className="mt-5 flex items-center gap-4 rounded-xl border border-white/10 bg-ink/75 p-3"
          >
            <div className="aspect-[17/20] w-[72px] shrink-0 overflow-hidden rounded-lg bg-[#e4e4e4] ring-1 ring-white/15 sm:w-[78px]">
              <img
                src={IMAGES.acesso}
                alt="Método EIXO — O início do domínio pessoal, em livro e celular"
                className="size-full object-cover object-center"
              />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <p className="display truncate text-sm text-white sm:text-base">{OFERTA_EIXO.name}</p>
                <span className="rounded-full bg-crimson/20 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-white">
                  {OFERTA_EIXO.discountLabel}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-white/55">Acesso único · Garantia de 7 dias</p>
              <p className="mt-1.5 flex items-baseline gap-2">
                <del className="text-xs text-white/45 decoration-crimson decoration-2">
                  R$ {OFERTA_EIXO.oldPrice}
                </del>
                <strong className="display text-lg leading-none text-white">
                  R$ {OFERTA_EIXO.price}
                </strong>
              </p>
            </div>
          </div>

          {/* Barra de progresso principal */}
          <div data-chk-stagger className="mt-5">
            <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full origin-left rounded-full bg-gradient-to-r from-crimson via-crimson to-white/85"
                style={{ transform: `scaleX(${progress / 100})` }}
              />
            </div>
          </div>

          {/* Etapas curtas de preparo */}
          <ul
            data-chk-stagger
            role="status"
            aria-live="polite"
            className="mt-4 space-y-2"
          >
            {STEPS.map((step, index) => {
              const done = progress >= (STEPS[index + 1]?.threshold ?? 100);
              const active = index === activeStepIndex && !done;
              return (
                <li
                  key={step.label}
                  className={`flex items-center gap-2.5 text-xs transition-colors duration-200 sm:text-[13px] ${
                    done || active ? "text-white" : "text-white/35"
                  }`}
                >
                  <span
                    className={`grid size-4 shrink-0 place-items-center rounded-full border text-[9px] transition-all duration-200 ${
                      done
                        ? "border-crimson bg-crimson text-white"
                        : active
                          ? "border-crimson bg-crimson/15"
                          : "border-white/15"
                    }`}
                    aria-hidden="true"
                  >
                    {done ? "✓" : active ? <span className="size-1.5 rounded-full bg-crimson" /> : null}
                  </span>
                  <span className={active ? "font-medium" : ""}>{step.label}</span>
                </li>
              );
            })}
          </ul>

          {/* Ações práticas */}
          <div data-chk-stagger className="mt-6 flex items-center gap-4 border-t border-white/10 pt-5">
            <Button
              href={OFERTA_EIXO.checkoutUrl}
              shine
              arrow
              onClick={() => {
                redirectedRef.current = true;
              }}
              className="flex-1 px-6 py-3 text-sm"
            >
              Ir agora
            </Button>
            <Link
              to="/"
              className="px-2 py-2 text-xs font-medium uppercase tracking-[0.14em] text-white/55 transition-colors hover:text-white"
            >
              Voltar
            </Link>
          </div>
        </main>

        <p className="mt-4 text-center text-[11px] text-white/40">
          {redirecting
            ? "Não abriu automaticamente? Clique em “Ir agora”."
            : "Redirecionamento automático em menos de 3 segundos."}
        </p>
      </div>
    </div>
  );
}
