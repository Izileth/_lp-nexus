import { gsap } from "../motion/gsap";

/**
 * Timeline mestre de abertura. Cada ato entra sobreposto ao anterior.
 * Os elementos são marcados no JSX com data-intro="...".
 */
export function buildIntro(
  root: HTMLElement,
  compact: boolean,
  onDone: () => void,
) {
  const q = gsap.utils.selector(root);
  const d = compact ? 0.55 : 1; // distâncias menores em telas pequenas

  const tl = gsap.timeline({
    defaults: { ease: "rise", duration: 1 },
    onComplete: onDone,
  });

  // 1. fundo escuro  2. logo
  tl.fromTo(
    q('[data-intro="veil"]'),
    { opacity: 1 },
    { opacity: 0, duration: 0.9, ease: "power1.out" },
    0.6,
  )
    .from(
      q('[data-intro="logo"]'),
      { clipPath: "inset(100% 0 0 0)", y: 18 * d, duration: 0.8 },
      0.15,
    )
    // 3. navegação
    .from(
      q('[data-intro="nav"]'),
      { y: -14 * d, opacity: 0, stagger: 0.06, duration: 0.7 },
      0.45,
    )
    // 4. fotografia em máscara
    .fromTo(
      q('[data-intro="photo"]'),
      { clipPath: compact ? "inset(100% 0% 0% 0%)" : "inset(12% 0% 12% 100%)" },
      { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "cut" },
      0.35,
    )
    .from(q('[data-intro="zoom"]'), { scale: 1.22, duration: 2.2 }, 0.35)
    // 5. título
    .from(
      q('[data-intro="title"] .split-line'),
      { yPercent: 140, duration: 1.15, stagger: 0.11 },
      1.05,
    )
    // 6. texto de apoio
    .from(
      q('[data-intro="lead"]'),
      { clipPath: "inset(0 100% 0 0)", x: -24 * d, duration: 0.9, ease: "cut" },
      1.6,
    )
    // 7. chamadas
    .from(
      q('[data-intro="cta"]'),
      { y: 28 * d, opacity: 0, stagger: 0.12, duration: 0.8 },
      1.95,
    )
    // 8. destaque
    .from(
      q('[data-intro="feature"]'),
      { x: 40 * d, opacity: 0, duration: 0.9 },
      2.15,
    )
    // 9. marca e indicadores
    .from(
      q(".brand-char"),
      { yPercent: 110, stagger: 0.025, duration: 0.7 },
      2.25,
    )
    .from(
      q('[data-intro="control"]'),
      {
        scale: 0,
        opacity: 0,
        stagger: 0.05,
        duration: 0.45,
        ease: "back.out(2)",
      },
      2.55,
    );

  return tl;
}
