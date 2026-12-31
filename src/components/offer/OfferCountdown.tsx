import { useRef, useState } from "react";
import { OFERTA_EIXO } from "../../types/data";
import { gsap, MQ, useGSAP } from "../../motion/gsap";
import { Button } from "../ui/Ui";
import type { OfferCountdownState } from "./useOfferCountdown";

type Props = {
  ready: boolean;
  hidden?: boolean;
  countdown: OfferCountdownState;
  onOpenOverlay: () => void;
};

export default function OfferCountdown({ ready, hidden = false, countdown, onOpenOverlay }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [minimized, setMinimized] = useState(false);

  useGSAP(
    () => {
      if (!ready) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.fromTo(
          ref.current,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: "rise", clearProps: "transform" },
        );
        gsap.to("[data-cd-dot]", {
          scale: 1.6,
          opacity: 0.3,
          duration: 1.1,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });
    },
    { scope: ref, dependencies: [ready, minimized] },
  );

  if (!ready) return null;

  const units = [
    { label: "Horas", value: countdown.hours },
    { label: "Min", value: countdown.minutes },
    { label: "Seg", value: countdown.seconds },
  ];

  return (
    <aside
      ref={ref}
      aria-label="Contador da oferta do Método EIXO"
      aria-hidden={hidden || undefined}
      inert={hidden}
      className={`fixed bottom-4 right-4 z-[45] transition-opacity duration-300 sm:bottom-6 sm:right-6 ${
        hidden ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {minimized ? (
        <button
          type="button"
          onClick={() => setMinimized(false)}
          aria-expanded="false"
          className="group relative flex cursor-pointer items-center gap-3 overflow-hidden rounded-full border border-white/15 bg-coal/95 px-4 py-2.5 text-white shadow-2xl backdrop-blur-md transition-colors hover:border-white/30"
        >
          <span aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-crimson" />
          <span data-cd-dot className="size-1.5 shrink-0 rounded-full bg-crimson" aria-hidden="true" />
          <span className="display text-[11px] tracking-wide">R$ {OFERTA_EIXO.price}</span>
          <span className="h-3 w-px bg-white/15" aria-hidden="true" />
          <span className="text-xs font-medium tabular-nums tracking-[0.06em] text-white/90">
            {countdown.formatted}
          </span>
        </button>
      ) : (
        <div className="relative w-[min(calc(100vw-2rem),312px)] overflow-hidden rounded-2xl border border-white/15 bg-coal/95 p-5 text-white shadow-2xl backdrop-blur-md">
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-crimson" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-10 -top-10 size-32 rounded-full bg-crimson/20 blur-3xl"
          />

          <div className="relative">
            <div className="flex items-center justify-between gap-2">
              <p className="flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-crimson">
                <span data-cd-dot className="size-1.5 rounded-full bg-crimson" aria-hidden="true" />
                <span className="h-px w-5 bg-current" aria-hidden="true" />
                <span>Oferta ativa</span>
              </p>

              <button
                type="button"
                onClick={() => setMinimized(true)}
                aria-label="Minimizar contador da oferta"
                className="-mr-1.5 -mt-1.5 grid size-7 cursor-pointer place-items-center rounded-full text-white/55 transition-colors hover:bg-white/10 hover:text-white"
              >
                <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                  <path d="M3 8h10" />
                </svg>
              </button>
            </div>

            <div className="mt-3 flex items-end justify-between gap-3">
              <div>
                <p className="display text-lg leading-none">{OFERTA_EIXO.name}</p>
                <p className="mt-1 text-[11px] text-white/60">{OFERTA_EIXO.discountLabel} · 7 dias para desistir</p>
              </div>
              <div className="text-right">
                <p className="text-[11px] text-white/55">
                  <del className="decoration-crimson decoration-2">R$ {OFERTA_EIXO.oldPrice}</del>
                </p>
                <p className="display text-xl leading-none text-white">R$ {OFERTA_EIXO.price}</p>
              </div>
            </div>

            <div
              className="mt-4 grid grid-cols-3 gap-2"
              role="timer"
              aria-live="off"
              aria-label={`Tempo restante: ${countdown.hours} horas, ${countdown.minutes} minutos e ${countdown.seconds} segundos`}
            >
              {units.map((u) => (
                <div key={u.label} className="overflow-hidden rounded-xl border border-white/10 bg-ink/90 px-2 py-2.5 text-center">
                  <p className="display text-2xl leading-none tabular-nums text-white">
                    <span key={u.value} className="digit-tick">{u.value}</span>
                  </p>
                  <p className="mt-1 text-[9px] font-medium uppercase tracking-[0.18em] text-white/50">{u.label}</p>
                </div>
              ))}
            </div>

            <div aria-hidden="true" className="mt-3 h-1 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full origin-left rounded-full bg-crimson transition-transform duration-1000 ease-linear"
                style={{ transform: `scaleX(${countdown.progress})` }}
              />
            </div>

            <div className="mt-4 flex items-center gap-3 border-t border-white/10 pt-3.5">
              <Button
                href={OFERTA_EIXO.checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                shine
                arrow
                className="flex-1 px-5 py-2.5 text-xs"
              >
                Garantir acesso
              </Button>
              <button
                type="button"
                onClick={onOpenOverlay}
                className="cursor-pointer whitespace-nowrap px-1 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-white/65 transition-colors hover:text-white"
              >
                Detalhes
              </button>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
