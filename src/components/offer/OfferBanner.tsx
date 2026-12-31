import { useEffect, useRef } from "react";
import { OFERTA_EIXO } from "../../types/data";
import { gsap, MQ, useGSAP } from "../../motion/gsap";
import type { OfferCountdownState } from "./useOfferCountdown";

type Props = {
  countdown: OfferCountdownState;
  onOpenOverlay: () => void;
  onDismiss: () => void;
  onHeightChange?: (height: number) => void;
};

export default function OfferBanner({ countdown, onOpenOverlay, onDismiss, onHeightChange }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.to("[data-banner-dot]", {
          scale: 1.6,
          opacity: 0.3,
          duration: 1.1,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });
    },
    { scope: ref },
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || !onHeightChange) return;
    const report = () => onHeightChange(el.getBoundingClientRect().height);
    report();
    const ro = new ResizeObserver(report);
    ro.observe(el);
    return () => {
      ro.disconnect();
      onHeightChange(0);
    };
  }, [onHeightChange]);

  return (
    <aside
      ref={ref}
      aria-label="Aviso de oferta do Método EIXO"
      className="relative z-50 overflow-hidden border-b border-white/10 bg-coal/95 text-white backdrop-blur-md"
    >
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-crimson" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-10 -top-10 size-32 rounded-full bg-crimson/20 blur-2xl"
      />

      <div className="relative flex min-h-10 items-center justify-between gap-2 px-4 py-1.5 sm:px-6 lg:px-[3.3%]">
        <div className="flex min-w-0 flex-1 flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-[11px] sm:text-xs">
          <span className="hidden items-center gap-2 font-medium uppercase tracking-[0.18em] text-crimson md:inline-flex">
            <span data-banner-dot className="size-1.5 rounded-full bg-crimson" aria-hidden="true" />
            Oferta
          </span>

          <span className="text-white/85">
            <strong className="display mr-1.5 text-[11px] text-white sm:text-xs">{OFERTA_EIXO.name}</strong>
            <span className="hidden rounded-full bg-crimson/20 px-2 py-0.5 mr-1.5 text-[10px] font-semibold uppercase tracking-wider text-white lg:inline-flex">
              {OFERTA_EIXO.discountLabel}
            </span>
            <span className="text-white/60">
              de <del className="decoration-crimson decoration-2">R$ {OFERTA_EIXO.oldPrice}</del>
            </span>{" "}
            por{" "}
            <strong className="display text-xs text-white sm:text-[13px]">R$ {OFERTA_EIXO.price}</strong>
          </span>

          <span
            aria-label={`Tempo restante: ${countdown.hours} horas, ${countdown.minutes} minutos e ${countdown.seconds} segundos`}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-ink/85 px-2.5 py-0.5 text-[11px] font-medium tabular-nums tracking-[0.06em] text-white/95"
          >
            <span className="hidden text-[10px] uppercase tracking-[0.14em] text-white/50 sm:inline">
              {countdown.expired ? "Encerrando" : "Restam"}
            </span>
            <span>{countdown.formatted}</span>
          </span>

          <button
            type="button"
            onClick={onOpenOverlay}
            className="hidden cursor-pointer text-[11px] font-medium uppercase tracking-[0.15em] text-white/80 underline-offset-4 transition-colors hover:text-white hover:underline sm:inline-block"
          >
            Ver oferta
          </button>

          <a
            href={OFERTA_EIXO.checkoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-shine cta-shine-light group/banner hidden items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-[11px] font-semibold text-ink transition-transform duration-200 hover:bg-bone active:scale-[0.97] md:inline-flex"
          >
            <span>Garantir</span>
            <svg
              viewBox="0 0 24 24"
              className="size-3 transition-transform duration-200 group-hover/banner:translate-x-0.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              aria-hidden="true"
            >
              <path d="M5 12h14m-6-6 6 6-6 6" />
            </svg>
          </a>
        </div>

        <button
          type="button"
          onClick={onDismiss}
          aria-label="Fechar barra de oferta"
          className="grid size-7 shrink-0 cursor-pointer place-items-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white"
        >
          <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
          </svg>
        </button>
      </div>

      {/* Progresso discreto do tempo restante */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-white/10">
        <div
          className="h-full origin-left bg-crimson/80 transition-transform duration-1000 ease-linear"
          style={{ transform: `scaleX(${countdown.progress})` }}
        />
      </div>
    </aside>
  );
}
