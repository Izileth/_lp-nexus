import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { IMAGES, OFERTA_EIXO } from "../../types/data";
import { gsap, MQ, prefersReduced, SplitText, useGSAP } from "../../motion/gsap";
import { Magnetic } from "../../motion/Magnetic";
import { Button, Logo, wrap } from "../ui/Ui";

const REDIRECT_MS = 3800;
const REDUCED_REDIRECT_MS = 1800;

const STEPS = [
  { threshold: 0, label: "Confirmando oferta do Método EIXO" },
  { threshold: 38, label: "Validando ambiente seguro de pagamento" },
  { threshold: 76, label: "Redirecionando para o checkout oficial" },
];

const RING_RADIUS = 26;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export default function CheckoutRedirect() {
  const rootRef = useRef<HTMLDivElement>(null);
  const redirectedRef = useRef(false);
  const [progress, setProgress] = useState(0);
  const [redirecting, setRedirecting] = useState(false);

  // Atualiza o título da aba e garante scroll no topo
  useEffect(() => {
    const previousTitle = document.title;
    document.title = `Redirecionando — ${OFERTA_EIXO.name}`;
    document.documentElement.style.overflow = "";
    window.scrollTo({ top: 0, behavior: "instant" });
    return () => {
      document.title = previousTitle;
    };
  }, []);

  // Cronômetro de progresso e redirecionamento automático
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
      const pct = Math.min(100, (elapsed / duration) * 100);
      setProgress(pct);

      if (elapsed < duration) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        triggerRedirect();
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Entrada cinematográfica GSAP seguindo o design da LP
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const split = SplitText.create("[data-chk-title]", {
          type: "lines",
          mask: "lines",
          linesClass: "split-line",
          aria: "none",
        });

        const tl = gsap.timeline({ defaults: { ease: "rise" } });

        tl.fromTo(
          "[data-chk-header]",
          { y: -16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          0,
        )
          .fromTo(
            "[data-chk-card]",
            { clipPath: "inset(100% 0% 0% 0%)", y: 24, scale: 0.98 },
            { clipPath: "inset(0% 0% 0% 0%)", y: 0, scale: 1, duration: 0.78, ease: "cut" },
            0.05,
          )
          .fromTo(
            "[data-chk-topbar]",
            { scaleX: 0 },
            { scaleX: 1, duration: 0.7, ease: "cut" },
            0.25,
          )
          .from(
            "[data-chk-media]",
            { scale: 1.09, duration: 1.2, ease: "rise" },
            0.15,
          )
          .from(split.lines, { yPercent: 120, duration: 0.72, stagger: 0.08 }, 0.3)
          .from(
            "[data-chk-fade]",
            { y: 16, opacity: 0, duration: 0.55, stagger: 0.07 },
            0.4,
          );

        gsap.fromTo(
          "[data-chk-glow]",
          { opacity: 0.3, scale: 0.85 },
          {
            opacity: 0.65,
            scale: 1.15,
            duration: 3.2,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          },
        );

        gsap.to("[data-chk-dot]", {
          scale: 1.6,
          opacity: 0.3,
          duration: 1.1,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        return () => {
          tl.kill();
          split.revert();
        };
      });
    },
    { scope: rootRef },
  );

  const rounded = Math.round(progress);
  const ringOffset = RING_CIRCUMFERENCE * (1 - progress / 100);
  const remainingSec = Math.max(0, Math.ceil(((100 - progress) / 100) * (REDIRECT_MS / 1000)));
  const activeStepIndex = STEPS.reduce((acc, s, idx) => (progress >= s.threshold ? idx : acc), 0);

  return (
    <div
      ref={rootRef}
      className="relative flex min-h-svh flex-col overflow-hidden bg-ink text-white"
    >
      {/* Fundo cinematográfico */}
      <img
        src={IMAGES.cta}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 size-full object-cover opacity-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/90 via-ink/75 to-ink"
      />
      <div
        data-chk-glow
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 size-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-crimson/20 blur-[130px]"
      />
      <p
        aria-hidden="true"
        className="outline-word display pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none text-[clamp(8rem,28vw,24rem)] leading-none"
      >
        EIXO
      </p>

      {/* Cabeçalho minimalista */}
      <header data-chk-header className="relative z-10 py-6">
        <div className={`${wrap} flex items-center justify-between gap-4`}>
          <Logo to="/" />
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-coal/75 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-white/80 backdrop-blur-sm">
            <svg
              viewBox="0 0 24 24"
              className="size-3.5 text-crimson"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <rect x="4" y="11" width="16" height="10" rx="2" />
              <path d="M8 11V7a4 4 0 0 1 8 0v4" />
            </svg>
            <span>Ambiente seguro</span>
          </span>
        </div>
      </header>

      {/* Conteúdo central */}
      <main className={`${wrap} relative z-10 flex flex-1 items-center justify-center py-8 sm:py-12`}>
        <div
          data-chk-card
          className="relative grid w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-coal/95 shadow-2xl backdrop-blur-md lg:grid-cols-[0.82fr_1.18fr]"
        >
          <div
            data-chk-topbar
            aria-hidden="true"
            className="absolute inset-x-0 top-0 z-20 h-0.5 origin-left bg-crimson"
          />

          {/* Coluna visual */}
          <div className="relative hidden overflow-hidden bg-ink lg:block">
            <img
              data-chk-media
              src={IMAGES.acesso}
              alt="Capa do livro EIXO — Para quem foge da linha"
              className="absolute inset-0 size-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-ink/20 lg:bg-gradient-to-r lg:from-ink/10 lg:via-ink/25 lg:to-coal"
            />
            <div className="relative flex h-full flex-col justify-between p-8">
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-ink/75 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
                <span className="size-1.5 rounded-full bg-crimson" aria-hidden="true" />
                <span>{OFERTA_EIXO.discountLabel}</span>
              </span>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/65">
                  Horizonte de 30 dias
                </p>
                <p className="display mt-1 text-2xl leading-none text-white">
                  {OFERTA_EIXO.name}
                </p>
              </div>
            </div>
          </div>

          {/* Coluna de carregamento e redirecionamento */}
          <div className="relative p-6 sm:p-10 lg:p-11">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.2em] text-crimson">
                  <span data-chk-dot className="size-1.5 rounded-full bg-crimson" aria-hidden="true" />
                  <span className="h-px w-6 bg-current" aria-hidden="true" />
                  <span>{redirecting ? "Quase lá" : "Redirecionando"}</span>
                </p>
                <h1
                  data-chk-title
                  className="display mt-3 text-[clamp(1.75rem,4vw,2.6rem)] leading-[0.98]"
                >
                  Preparando seu acesso
                </h1>
              </div>

              {/* Anel de progresso */}
              <div
                data-chk-fade
                className="relative grid size-16 shrink-0 place-items-center"
                aria-label={`Progresso do redirecionamento: ${rounded}%`}
              >
                <svg viewBox="0 0 60 60" className="size-full -rotate-90" aria-hidden="true">
                  <circle
                    cx="30"
                    cy="30"
                    r={RING_RADIUS}
                    fill="none"
                    stroke="rgb(255 255 255 / 0.1)"
                    strokeWidth="3"
                  />
                  <circle
                    cx="30"
                    cy="30"
                    r={RING_RADIUS}
                    fill="none"
                    stroke="var(--color-crimson)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray={RING_CIRCUMFERENCE}
                    strokeDashoffset={ringOffset}
                  />
                </svg>
                <span className="display absolute text-xs tabular-nums text-white">
                  {rounded}%
                </span>
              </div>
            </div>

            <p data-chk-fade className="mt-4 text-sm leading-relaxed text-white/75 sm:text-base">
              Você está sendo encaminhado ao checkout oficial do {OFERTA_EIXO.name} (
              {OFERTA_EIXO.brand}){" "}
              {redirecting ? "agora." : `em ${remainingSec}s.`}
            </p>

            {/* Barra horizontal */}
            <div data-chk-fade className="mt-6">
              <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full origin-left rounded-full bg-gradient-to-r from-crimson via-crimson to-white/90"
                  style={{ transform: `scaleX(${progress / 100})` }}
                />
              </div>
            </div>

            {/* Etapas */}
            <ul
              data-chk-fade
              role="status"
              aria-live="polite"
              className="mt-6 space-y-3"
            >
              {STEPS.map((step, index) => {
                const done = progress >= (STEPS[index + 1]?.threshold ?? 100);
                const active = index === activeStepIndex && !done;
                return (
                  <li
                    key={step.label}
                    className={`flex items-center gap-3 text-sm transition-colors duration-300 ${
                      done || active ? "text-white" : "text-white/40"
                    }`}
                  >
                    <span
                      className={`grid size-5 shrink-0 place-items-center rounded-full border text-[10px] transition-all duration-300 ${
                        done
                          ? "border-crimson bg-crimson text-white"
                          : active
                            ? "border-crimson bg-crimson/15 text-crimson"
                            : "border-white/15 bg-transparent text-white/30"
                      }`}
                      aria-hidden="true"
                    >
                      {done ? "✓" : active ? <span className="size-1.5 rounded-full bg-crimson" /> : index + 1}
                    </span>
                    <span className={active ? "font-medium" : ""}>{step.label}</span>
                  </li>
                );
              })}
            </ul>

            {/* Resumo da oferta */}
            <div
              data-chk-fade
              className="mt-7 flex flex-wrap items-center justify-between gap-4 border-y border-white/10 py-4"
            >
              <div>
                <p className="text-xs text-white/60">
                  {OFERTA_EIXO.name} · de{" "}
                  <del className="decoration-crimson decoration-2">R$ {OFERTA_EIXO.oldPrice}</del>{" "}
                  por
                </p>
                <p className="display mt-0.5 text-2xl leading-none text-white sm:text-3xl">
                  R$ {OFERTA_EIXO.price}
                </p>
              </div>
              <span className="rounded-full border border-white/15 bg-ink/80 px-3.5 py-1.5 text-[11px] font-medium text-white/80">
                Garantia de 7 dias
              </span>
            </div>

            {/* Ações */}
            <div data-chk-fade className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
              <Magnetic>
                <Button
                  href={OFERTA_EIXO.checkoutUrl}
                  shine
                  arrow
                  onClick={() => {
                    redirectedRef.current = true;
                  }}
                  className="cta-halo w-full px-8 py-3.5 text-sm sm:w-auto"
                >
                  Ir para o checkout agora
                </Button>
              </Magnetic>
              <Link
                to="/"
                className="py-2 text-center text-xs font-medium uppercase tracking-[0.16em] text-white/60 transition-colors hover:text-white sm:text-left"
              >
                Voltar para a página
              </Link>
            </div>

            <p data-chk-fade className="mt-4 text-[11px] leading-relaxed text-white/45">
              {redirecting
                ? "Se o redirecionamento não abrir automaticamente, clique em “Ir para o checkout agora”."
                : "Caso prefira não aguardar, clique em “Ir para o checkout agora” para abrir imediatamente."}
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
