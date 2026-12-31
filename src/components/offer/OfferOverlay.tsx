import { useCallback, useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { IMAGES, OFERTA_EIXO } from "../../types/data";
import { gsap, MQ, prefersReduced, SplitText, useGSAP } from "../../motion/gsap";
import { Magnetic } from "../../motion/Magnetic";
import { Button } from "../ui/Ui";
import type { OfferCountdownState } from "./useOfferCountdown";

type Props = {
  countdown: OfferCountdownState;
  onClose: () => void;
};

export default function OfferOverlay({ countdown, onClose }: Props) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const enterTlRef = useRef<gsap.core.Timeline | null>(null);
  const closingRef = useRef(false);
  const titleId = useId();
  const descId = useId();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const split = SplitText.create("[data-offer-title]", {
          type: "lines",
          mask: "lines",
          linesClass: "split-line",
          aria: "none",
        });

        const tl = gsap.timeline({ defaults: { ease: "rise" } });
        enterTlRef.current = tl;

        tl.fromTo("[data-offer-backdrop]", { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out" }, 0)
          .fromTo(
            "[data-offer-card]",
            { clipPath: "inset(100% 0% 0% 0%)", y: 28, scale: 0.98 },
            { clipPath: "inset(0% 0% 0% 0%)", y: 0, scale: 1, duration: 0.72, ease: "cut" },
            0.05,
          )
          .fromTo("[data-offer-bar]", { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: "cut" }, 0.24)
          .fromTo("[data-offer-glow]", { opacity: 0, scale: 0.75 }, { opacity: 1, scale: 1, duration: 0.9, ease: "power2.out" }, 0.22)
          .from("[data-offer-media]", { scale: 1.08, duration: 1.2, ease: "rise" }, 0.15)
          .fromTo("[data-offer-line]", { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: "cut" }, 0.3)
          .from("[data-offer-badge]", { x: -12, opacity: 0, duration: 0.5 }, 0.35)
          .fromTo(
            "[data-offer-close]",
            { scale: 0, rotation: -45, opacity: 0 },
            { scale: 1, rotation: 0, opacity: 1, duration: 0.45, ease: "back.out(1.8)" },
            0.36,
          )
          .from(split.lines, { yPercent: 120, duration: 0.75, stagger: 0.08 }, 0.36)
          .from("[data-offer-copy]", { clipPath: "inset(0 100% 0 0)", x: -14, opacity: 0, duration: 0.6, ease: "cut" }, 0.48)
          .from("[data-offer-block]", { y: 18, opacity: 0, duration: 0.55, stagger: 0.07 }, 0.54)
          .to("[data-offer-dot]", { scale: 1.6, opacity: 0.3, duration: 1.1, repeat: -1, yoyo: true, ease: "sine.inOut" }, 0.75);

        return () => {
          tl.kill();
          split.revert();
        };
      });
    },
    { scope: overlayRef },
  );

  const handleClose = useCallback(
    (afterClose?: () => void) => {
      if (closingRef.current) return;
      const done = () => {
        onClose();
        afterClose?.();
      };
      if (prefersReduced() || !overlayRef.current) {
        done();
        return;
      }
      closingRef.current = true;
      enterTlRef.current?.kill();

      const q = gsap.utils.selector(overlayRef.current);
      gsap
        .timeline({ onComplete: done })
        .to(q("[data-offer-inner]"), { y: 10, opacity: 0, duration: 0.2, ease: "power2.in" }, 0)
        .to(q("[data-offer-card]"), { clipPath: "inset(0% 0% 100% 0%)", y: 16, scale: 0.98, duration: 0.38, ease: "cut" }, 0.06)
        .to(q("[data-offer-backdrop]"), { opacity: 0, duration: 0.28, ease: "power2.out" }, 0.1);
    },
    [onClose],
  );

  useEffect(() => {
    document.documentElement.style.overflow = "hidden";
    closeBtnRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [handleClose]);

  const units = [
    { label: "Horas", value: countdown.hours },
    { label: "Min", value: countdown.minutes },
    { label: "Seg", value: countdown.seconds },
  ];

  return createPortal(
    <div ref={overlayRef} className="fixed inset-0 z-[75] flex items-center justify-center p-4 sm:p-6">
      <div
        data-offer-backdrop
        aria-hidden="true"
        onClick={() => handleClose()}
        className="absolute inset-0 bg-ink/88 backdrop-blur-md"
      />

      <div
        data-offer-card
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
        className="relative grid max-h-[calc(100svh-2rem)] w-full max-w-5xl overflow-y-auto rounded-2xl border border-white/15 bg-coal text-white shadow-2xl sm:max-h-[calc(100svh-3rem)] lg:grid-cols-[0.95fr_1.05fr] lg:overflow-hidden"
      >
        <div data-offer-bar aria-hidden="true" className="absolute inset-x-0 top-0 z-20 h-0.5 origin-left bg-crimson" />

        {/* Coluna visual */}
        <div className="relative hidden min-h-[220px] overflow-hidden bg-ink sm:block lg:min-h-full">
          <img
            data-offer-media
            src={IMAGES.acesso}
            alt="Capa do livro EIXO — Para quem foge da linha"
            className="absolute inset-0 size-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-ink/15 lg:bg-gradient-to-r lg:from-ink/10 lg:via-ink/25 lg:to-coal"
          />
          <div className="relative flex h-full flex-col justify-between p-7 lg:p-9">
            <p className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-ink/70 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-white/85 backdrop-blur-sm">
              <span className="size-1.5 rounded-full bg-crimson" aria-hidden="true" />
              {OFERTA_EIXO.brand}
            </p>
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/65">Horizonte de 30 dias</p>
              <p className="display mt-1 text-2xl leading-none text-white lg:text-3xl">{OFERTA_EIXO.name}</p>
            </div>
          </div>
        </div>

        {/* Coluna de oferta */}
        <div className="relative overflow-y-auto p-6 sm:p-8 lg:p-10">
          <div
            data-offer-glow
            aria-hidden="true"
            className="pointer-events-none absolute -left-16 -top-16 size-52 rounded-full bg-crimson/20 blur-3xl"
          />

          <div data-offer-inner className="relative">
            <button
              ref={closeBtnRef}
              data-offer-close
              type="button"
              onClick={() => handleClose()}
              aria-label="Fechar página de oferta"
              className="absolute -right-1 -top-1 grid size-9 cursor-pointer place-items-center rounded-full border border-white/10 bg-ink/60 text-white/65 transition-colors hover:bg-white/10 hover:text-white"
            >
              <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M3 3l10 10M13 3 3 13" />
              </svg>
            </button>

            <p className="flex items-center gap-3 pr-10 text-xs font-medium uppercase tracking-[0.2em] text-crimson">
              <span data-offer-dot className="size-1.5 rounded-full bg-crimson" aria-hidden="true" />
              <span data-offer-line className="h-px w-6 origin-left bg-current" aria-hidden="true" />
              <span data-offer-badge>Condição especial</span>
            </p>

            <h2 id={titleId} data-offer-title className="display mt-4 pr-8 text-[clamp(1.75rem,4vw,2.85rem)] leading-[0.98]">
              Oferta única do {OFERTA_EIXO.name}
            </h2>

            <p id={descId} data-offer-copy className="mt-4 max-w-md text-sm leading-relaxed text-white/75 sm:text-base">
              Identifique padrões de procrastinação e impulsos, desenvolva autocontrole e transforme intenções em ações consistentes — direto pelo celular.
            </p>

            {/* Contador */}
            <div data-offer-block className="mt-6">
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/55">
                Tempo restante da oferta
              </p>
              <div
                className="mt-2.5 grid grid-cols-3 gap-2.5 sm:max-w-xs"
                role="timer"
                aria-live="off"
                aria-label={`Tempo restante: ${countdown.hours} horas, ${countdown.minutes} minutos e ${countdown.seconds} segundos`}
              >
                {units.map((u) => (
                  <div key={u.label} className="overflow-hidden rounded-xl border border-white/10 bg-ink/90 px-3 py-3 text-center">
                    <p className="display text-2xl leading-none tabular-nums text-white sm:text-[1.75rem]">
                      <span key={u.value} className="digit-tick">{u.value}</span>
                    </p>
                    <p className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-white/50">{u.label}</p>
                  </div>
                ))}
              </div>
              <div aria-hidden="true" className="mt-2.5 h-1 overflow-hidden rounded-full bg-white/10 sm:max-w-xs">
                <div
                  className="h-full origin-left rounded-full bg-crimson transition-transform duration-1000 ease-linear"
                  style={{ transform: `scaleX(${countdown.progress})` }}
                />
              </div>
            </div>

            {/* Preço */}
            <div data-offer-block className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-white/10 py-4">
              <div>
                <p className="flex items-center gap-2 text-xs text-white/60">
                  <span>
                    De <del className="decoration-crimson decoration-2">R$ {OFERTA_EIXO.oldPrice}</del> por
                  </span>
                  <span className="rounded-full bg-crimson/25 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                    {OFERTA_EIXO.discountLabel}
                  </span>
                </p>
                <p className="display mt-0.5 text-3xl leading-none text-white sm:text-4xl">R$ {OFERTA_EIXO.price}</p>
              </div>
              <span className="rounded-full border border-white/15 bg-ink/75 px-3.5 py-1.5 text-[11px] font-medium text-white/80">
                7 dias para desistir
              </span>
            </div>

            {/* Itens previstos */}
            <ul data-offer-block className="mt-5 space-y-2 text-sm leading-relaxed text-white/75">
              {OFERTA_EIXO.includes.slice(0, 3).map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-0.5 text-crimson" aria-hidden="true">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Ações */}
            <div data-offer-block className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
              <Magnetic>
                <Button
                  href={OFERTA_EIXO.checkoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  shine
                  arrow
                  className="cta-halo px-8 py-3.5 text-sm"
                >
                  Garantir meu acesso
                </Button>
              </Magnetic>
              <button
                type="button"
                onClick={() => handleClose()}
                className="cursor-pointer py-2 text-xs font-medium uppercase tracking-[0.16em] text-white/60 transition-colors hover:text-white"
              >
                Continuar navegando
              </button>
            </div>

            <p data-offer-block className="mt-4 text-[11px] leading-relaxed text-white/45">
              Pagamento seguro com garantia de 7 dias. Você será direcionado ao checkout oficial do {OFERTA_EIXO.name}.
            </p>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
