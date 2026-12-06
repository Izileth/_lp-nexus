import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { gsap, MQ, prefersReduced, SplitText, useGSAP } from "../../motion/gsap";
import { SoonNoticeContext, type SoonNoticePayload } from "./soonNoticeContext";
import { Button } from "./Ui";

type DialogProps = {
  notice: SoonNoticePayload;
  onClosed: () => void;
};

function SoonDialog({ notice, onClosed }: DialogProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const enterTlRef = useRef<gsap.core.Timeline | null>(null);
  const closingRef = useRef(false);
  const titleId = useId();
  const descId = useId();

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const split = SplitText.create("[data-soon-title]", {
          type: "lines",
          mask: "lines",
          linesClass: "split-line",
          aria: "none",
        });

        const tl = gsap.timeline({ defaults: { ease: "rise" } });
        enterTlRef.current = tl;

        tl.fromTo("[data-soon-backdrop]", { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out" }, 0)
          .fromTo(
            "[data-soon-card]",
            { clipPath: "inset(100% 0% 0% 0%)", y: 28, scale: 0.97 },
            { clipPath: "inset(0% 0% 0% 0%)", y: 0, scale: 1, duration: 0.65, ease: "cut" },
            0.05,
          )
          .fromTo("[data-soon-bar]", { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: "cut" }, 0.22)
          .fromTo("[data-soon-glow]", { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.9, ease: "power2.out" }, 0.2)
          .fromTo("[data-soon-line]", { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: "cut" }, 0.28)
          .from("[data-soon-badge]", { x: -12, opacity: 0, duration: 0.5 }, 0.34)
          .fromTo(
            "[data-soon-close]",
            { scale: 0, rotation: -45, opacity: 0 },
            { scale: 1, rotation: 0, opacity: 1, duration: 0.45, ease: "back.out(1.8)" },
            0.36,
          )
          .from(split.lines, { yPercent: 120, duration: 0.75, stagger: 0.09 }, 0.36)
          .from("[data-soon-desc]", { clipPath: "inset(0 100% 0 0)", x: -14, opacity: 0, duration: 0.65, ease: "cut" }, 0.48)
          .from("[data-soon-foot]", { y: 18, opacity: 0, duration: 0.55 }, 0.58)
          .to("[data-soon-dot]", { scale: 1.6, opacity: 0.3, duration: 1.1, repeat: -1, yoyo: true, ease: "sine.inOut" }, 0.7);

        return () => {
          tl.kill();
          split.revert();
        };
      });
    },
    { scope: overlayRef },
  );

  const handleClose = contextSafe(() => {
    if (closingRef.current) return;
    if (prefersReduced()) {
      onClosed();
      return;
    }
    closingRef.current = true;
    enterTlRef.current?.kill();

    gsap
      .timeline({ onComplete: onClosed })
      .to("[data-soon-inner]", { y: 10, opacity: 0, duration: 0.2, ease: "power2.in" }, 0)
      .to("[data-soon-card]", { clipPath: "inset(0% 0% 100% 0%)", y: 16, scale: 0.98, duration: 0.38, ease: "cut" }, 0.06)
      .to("[data-soon-backdrop]", { opacity: 0, duration: 0.3, ease: "power2.out" }, 0.1);
  });

  const closeCallbackRef = useRef(handleClose);
  useEffect(() => {
    closeCallbackRef.current = handleClose;
  });

  useEffect(() => {
    document.documentElement.style.overflow = "hidden";
    closeBtnRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCallbackRef.current();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return createPortal(
    <div ref={overlayRef} className="fixed inset-0 z-[80] flex items-center justify-center p-5">
      <div
        data-soon-backdrop
        aria-hidden="true"
        onClick={handleClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
      />

      <div
        data-soon-card
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
        className="relative w-full max-w-md overflow-hidden rounded-2xl border border-white/15 bg-coal p-7 text-white shadow-2xl sm:p-9"
      >
        <div data-soon-bar aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 origin-left bg-crimson" />
        <div data-soon-glow aria-hidden="true" className="pointer-events-none absolute -left-12 -top-12 size-44 rounded-full bg-crimson/20 blur-3xl" />

        <div data-soon-inner className="relative">
          <button
            ref={closeBtnRef}
            data-soon-close
            type="button"
            onClick={handleClose}
            aria-label="Fechar aviso"
            className="absolute -right-2 -top-2 grid size-9 cursor-pointer place-items-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white"
          >
            <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M3 3l10 10M13 3 3 13" />
            </svg>
          </button>

          <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-crimson">
            <span data-soon-dot className="size-1.5 rounded-full bg-crimson" aria-hidden="true" />
            <span data-soon-line className="h-px w-6 origin-left bg-current" aria-hidden="true" />
            <span data-soon-badge>{notice.badge ?? "Em breve"}</span>
          </p>

          <h2 id={titleId} data-soon-title className="display mt-4 pr-8 text-2xl leading-[1.05] sm:text-3xl">
            {notice.title}
          </h2>

          <p id={descId} data-soon-desc className="mt-4 text-base leading-relaxed text-white/75">
            {notice.description}
          </p>

          <div data-soon-foot className="mt-8 flex items-center justify-end border-t border-white/10 pt-6">
            <Button onClick={handleClose} className="px-7 py-3 text-sm">
              Entendi
            </Button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}

/** Provedor global do modal de aviso "Em breve" */
export function SoonNoticeProvider({ children }: { children: ReactNode }) {
  const [notice, setNotice] = useState<SoonNoticePayload | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const finishClose = useCallback(() => {
    setNotice(null);
    triggerRef.current?.focus();
    triggerRef.current = null;
  }, []);

  const show = useCallback((payload: SoonNoticePayload) => {
    if (document.activeElement instanceof HTMLElement) {
      triggerRef.current = document.activeElement;
    }
    setNotice(payload);
  }, []);

  return (
    <SoonNoticeContext.Provider value={show}>
      {children}
      {notice && <SoonDialog notice={notice} onClosed={finishClose} />}
    </SoonNoticeContext.Provider>
  );
}
