import { useRef } from "react";
import { PILARES } from "../data";
import { gsap, MQ, useGSAP } from "../motion/gsap";
import { wrap } from "../components/ui";

export default function Pilares() {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      gsap.matchMedia().add(MQ.motion, () => {
        gsap.from("li", {
          yPercent: (i) => (i % 2 ? -130 : 130),
          ease: "none",
          stagger: 0.08,
          scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom 80%", scrub: 0.4 },
        });
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="relative z-10 border-y border-white/10 bg-crimson py-5">
      <ul className={`${wrap} grid grid-cols-3 gap-y-3 overflow-hidden text-center lg:flex lg:justify-between`}>
        {PILARES.map((p) => <li key={p} className="display text-xs sm:text-base lg:text-lg">{p}</li>)}
      </ul>
    </div>
  );
}