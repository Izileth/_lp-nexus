import { useRef } from "react";
import { gsap, MQ, SplitText, useGSAP } from "../motion/gsap";

type Variant = "lines" | "slide" | "scrub" | "chars";
type Props = { text: string; variant?: Variant; as?: "h2" | "h3"; className?: string };

/** Sistema reutilizável de tipografia cinética */
export function KineticHeading({ text, variant = "lines", as: Tag = "h2", className = "" }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const split = SplitText.create(ref.current, {
          type: variant === "chars" ? "lines,words,chars" : "lines",
          mask: "lines",
          linesClass: "split-line",
          autoSplit: true, // refaz as linhas quando a fonte carrega ou a largura muda
          onSplit: (self) => {
            const trigger = { trigger: ref.current, start: "top 86%" };
            if (variant === "scrub")
              return gsap.from(self.lines, {
                xPercent: (i) => (i % 2 ? 35 : -35),
                opacity: 0.15,
                ease: "none",
                scrollTrigger: { trigger: ref.current, start: "top bottom", end: "center 55%", scrub: 0.5 },
              });
            if (variant === "chars")
              return gsap.from(self.chars, { yPercent: 110, duration: 0.8, ease: "rise", stagger: 0.018, scrollTrigger: trigger });
            if (variant === "slide")
              return gsap.from(self.lines, { xPercent: -105, duration: 1.1, ease: "cut", stagger: 0.09, scrollTrigger: trigger });
            return gsap.from(self.lines, { yPercent: 140, duration: 1.1, ease: "rise", stagger: 0.1, scrollTrigger: trigger });
          },
        });
        return () => split.revert();
      });
    },
    { scope: ref, dependencies: [text, variant] },
  );

  return (
    <Tag ref={ref} className={`display ${className}`}>
      {text}
    </Tag>
  );
}