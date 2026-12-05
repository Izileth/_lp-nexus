import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { CustomEase } from "gsap/CustomEase";
import { Flip } from "gsap/Flip";
import { Observer } from "gsap/Observer";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, CustomEase, Flip, Observer, ScrollTrigger, SplitText);

/** Curvas da marca: "cut" para cortes de imagem, "rise" para entradas */
CustomEase.create("cut", "0.76, 0, 0.18, 1");
CustomEase.create("rise", "0.16, 1, 0.3, 1");

/** Consultas usadas em gsap.matchMedia() */
export const MQ = {
  motion: "(prefers-reduced-motion: no-preference)",
  reduce: "(prefers-reduced-motion: reduce)",
  desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
  compact: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
  pointer: "(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
};

export const prefersReduced = () => window.matchMedia(MQ.reduce).matches;

export { gsap, useGSAP, Flip, Observer, ScrollTrigger, SplitText };