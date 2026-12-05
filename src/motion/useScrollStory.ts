import type { RefObject } from "react";
import { gsap, MQ, ScrollTrigger, useGSAP } from "./gsap";

/**
 * Narrativa de rolagem declarativa:
 *   data-reveal="up|left|clip"  entrada única ao aparecer
 *   data-parallax="8"           deslocamento vertical ligado à rolagem (%)
 *   data-drift="-12"            deslocamento horizontal ligado à rolagem (%)
 */
export function useScrollStory(
  scope: RefObject<HTMLElement | null>,
  ready: boolean,
) {
  useGSAP(
    () => {
      if (!ready) return;
      const mm = gsap.matchMedia();

      mm.add({ desktop: MQ.desktop, compact: MQ.compact }, (ctx) => {
        const k = ctx.conditions!.desktop ? 1 : 0.4;

        const from: Record<string, gsap.TweenVars> = {
          up: { y: 60 * k, opacity: 0 },
          left: { x: -60 * k, opacity: 0 },
          clip: { clipPath: "inset(100% 0 0 0)" },
        };
        Object.entries(from).forEach(([kind, vars]) => {
          const items = gsap.utils.toArray<HTMLElement>(
            `[data-reveal="${kind}"]`,
            scope.current,
          );
          if (!items.length) return;
          gsap.set(items, vars);
          ScrollTrigger.batch(items, {
            start: "top 88%",
            once: true,
            onEnter: (batch) =>
              gsap.to(batch, {
                x: 0,
                y: 0,
                opacity: 1,
                ...(kind === "clip" && { clipPath: "inset(0% 0 0 0)" }),
                duration: kind === "clip" ? 1.3 : 0.9,
                ease: kind === "clip" ? "cut" : "rise",
                stagger: 0.12,
                overwrite: true,
              }),
          });
        });

        gsap.utils
          .toArray<HTMLElement>("[data-parallax]", scope.current)
          .forEach((el) => {
            const amount = Number(el.dataset.parallax) * k;
            gsap.fromTo(
              el,
              { yPercent: -amount },
              {
                yPercent: amount,
                ease: "none",
                scrollTrigger: {
                  trigger: el.parentElement,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              },
            );
          });

        gsap.utils
          .toArray<HTMLElement>("[data-drift]", scope.current)
          .forEach((el) => {
            const amount = Number(el.dataset.drift) * k;
            gsap.fromTo(
              el,
              { xPercent: -amount },
              {
                xPercent: amount,
                ease: "none",
                scrollTrigger: {
                  trigger: el,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.6,
                },
              },
            );
          });
      });

      // Barra de progresso (informativa: funciona também com movimento reduzido)
      gsap.fromTo(
        "[data-progress]",
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { start: 0, end: "max", scrub: true },
        },
      );

      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    },
    { scope, dependencies: [ready] },
  );
}
