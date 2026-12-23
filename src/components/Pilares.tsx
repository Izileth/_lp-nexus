import { useRef } from "react";
import { PILARES } from "../types/data";
import { gsap, MQ, useGSAP } from "../motion/gsap";

const SPEED = 50; // pixels por segundo
const REPEAT = 4; // cópias por grupo, para preencher telas largas
const ITEMS = Array.from({ length: REPEAT }, () => PILARES).flat();

export default function Pilares() {
  const ref = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const loop = useRef<gsap.core.Tween | null>(null);
  const drag = useRef({ active: false, x: 0, progress: 0 });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        loop.current = gsap.to(track.current, {
          xPercent: -50,
          duration: track.current!.scrollWidth / 2 / SPEED,
          ease: "none",
          repeat: -1,
        });

        gsap.from("li", {
          yPercent: (i) => (i % 2 ? -130 : 130),
          ease: "none",
          stagger: { amount: 0.5 },
          scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom 80%", scrub: 0.4 },
        });

        return () => {
          loop.current = null;
        };
      });
    },
    { scope: ref },
  );

  const endDrag = () => {
    drag.current.active = false;
    loop.current?.play();
  };

  return (
    <div ref={ref} className="relative z-10 border-y border-white/10 bg-crimson py-5">
      <div
        className="cursor-grab select-none overflow-hidden active:cursor-grabbing motion-safe:touch-pan-y motion-reduce:overflow-x-auto"
        onPointerDown={(e) => {
          if (!loop.current) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          loop.current.pause();
          drag.current = { active: true, x: e.clientX, progress: loop.current.progress() };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d.active || !loop.current) return;
          const half = track.current!.scrollWidth / 2;
          loop.current.progress(gsap.utils.wrap(0, 1, d.progress - (e.clientX - d.x) / half));
        }}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div ref={track} className="flex w-max">
          {[0, 1].map((group) => (
            <ul
              key={group}
              aria-label={group ? undefined : "Pilares do Método EIXO"}
              aria-hidden={group === 1}
              className={`flex shrink-0 items-center gap-10 pr-10 lg:gap-16 lg:pr-16 ${group ? "motion-reduce:hidden" : ""}`}
            >
              {ITEMS.map((p, i) => (
                <li
                  key={i}
                  aria-hidden={i >= PILARES.length}
                  className={`display flex shrink-0 items-center gap-10 whitespace-nowrap text-sm sm:text-base lg:gap-16 lg:text-lg ${i >= PILARES.length ? "motion-reduce:hidden" : ""}`}
                >
                  {p}
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-white/60" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}