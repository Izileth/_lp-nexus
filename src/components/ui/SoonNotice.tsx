import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { gsap, prefersReduced, useGSAP } from "../../motion/gsap";
import { SoonNoticeContext, type SoonNoticePayload } from "./soonNoticeContext";
import { Button } from "./Ui";

/** Provedor global do modal de aviso "Em breve" */
export function SoonNoticeProvider({ children }: { children: ReactNode }) {
  const [notice, setNotice] = useState<SoonNoticePayload | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const descId = useId();

  const close = useCallback(() => {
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

  useEffect(() => {
    if (!notice) return;
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [notice, close]);

  useGSAP(
    () => {
      if (!notice || prefersReduced() || !dialogRef.current) return;
      gsap.fromTo(dialogRef.current, { y: 18, opacity: 0, scale: 0.97 }, { y: 0, opacity: 1, scale: 1, duration: 0.35, ease: "rise" });
    },
    { dependencies: [notice] },
  );

  return (
    <SoonNoticeContext.Provider value={show}>
      {children}
      {notice &&
        createPortal(
          <div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-5 backdrop-blur-sm"
            onClick={(e) => {
              if (e.target === e.currentTarget) close();
            }}
          >
            <div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              aria-describedby={descId}
              className="relative w-full max-w-md rounded-2xl border border-white/15 bg-coal p-7 text-white shadow-2xl sm:p-9"
            >
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label="Fechar aviso"
                className="absolute right-4 top-4 grid size-9 cursor-pointer place-items-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white"
              >
                <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <path d="M3 3l10 10M13 3 3 13" />
                </svg>
              </button>

              <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-crimson">
                <span className="h-px w-6 bg-current" aria-hidden="true" />
                <span>{notice.badge ?? "Em breve"}</span>
              </p>

              <h2 id={titleId} className="display mt-4 pr-8 text-2xl leading-[1.05] sm:text-3xl">
                {notice.title}
              </h2>

              <p id={descId} className="mt-4 text-base leading-relaxed text-white/75">
                {notice.description}
              </p>

              <div className="mt-8 flex justify-end">
                <Button onClick={close} className="px-7 py-3 text-sm">
                  Entendi
                </Button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </SoonNoticeContext.Provider>
  );
}
