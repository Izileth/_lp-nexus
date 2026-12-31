import { useRef } from "react";
import { BENEFICIOS, GALERIA_ROTINA } from "../types/data";
import { KineticHeading } from "../motion/KineticHeading";
import { gsap, MQ, useGSAP } from "../motion/gsap";
import { Eyebrow, h2, section } from "./ui/Ui";

const SPEED = 40; // pixels por segundo

const CARDS = [
  { name: "Foco", text: "Escolha uma prioridade por vez e perceba o que costuma tirar sua atenção." },
  { name: "Autocontrole", text: "Observe o impulso antes de agir e decida o próximo passo." },
  { name: "Disciplina", text: "Transforme o que é importante em ações simples na rotina." },
  { name: "Consistência", text: "Pratique um pouco por dia e retome quando falhar." },
  { name: "Clareza", text: "Entenda os padrões que alimentam a procrastinação." },
  { name: "Direção", text: "Saiba o que quer mudar e por onde começar." },
];

const FOTOS = [...BENEFICIOS, ...GALERIA_ROTINA].map((item) => item.image);

export default function PilaresTransversais() {
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const loop = useRef<gsap.core.Tween | null>(null);
  const drag = useRef({ active: false, x: 0, progress: 0 });

  useGSAP(
    () => {
      gsap.matchMedia().add(MQ.motion, () => {
        loop.current = gsap.to(track.current, {
          xPercent: -50,
          duration: track.current!.scrollWidth / 2 / SPEED,
          ease: "none",
          repeat: -1,
        });
        return () => {
          loop.current = null;
        };
      });
    },
    { scope: ref },
  );

  const resume = () => {
    drag.current.active = false;
    loop.current?.play();
  };

  return (
    <section ref={ref} id="pilares" className={`overflow-hidden bg-coal ${section}`}>
      <Eyebrow chapter="04" label="Os 6 pilares" className="justify-center px-5" />
      <KineticHeading variant="slide" text="6 pilares para a sua rotina" className={`px-5 text-center ${h2}`} />

      <div
        className="mt-10 cursor-grab select-none overflow-hidden active:cursor-grabbing motion-safe:touch-pan-y motion-reduce:overflow-x-auto"
        onPointerEnter={(e) => e.pointerType === "mouse" && loop.current?.pause()}
        onPointerLeave={resume}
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
        onPointerUp={(e) => {
          drag.current.active = false;
          if (e.pointerType !== "mouse") resume();
        }}
        onPointerCancel={resume}
      >
        <div ref={track} className="flex w-max">
          {[0, 1].map((group) => (
            <ul
              key={group}
              aria-hidden={group === 1}
              className={`flex shrink-0 gap-4 pr-4 lg:gap-8 lg:pr-8 ${group ? "motion-reduce:hidden" : ""}`}
            >
              {CARDS.map((c, i) => (
                <li key={c.name} className="relative aspect-[5/7] w-64 shrink-0 overflow-hidden rounded-xl bg-ink sm:w-80 lg:w-96">
                  <img
                    src={FOTOS[i % FOTOS.length]}
                    alt=""
                    draggable={false}
                    className="absolute inset-0 size-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 min-h-[30%] bg-black/55 p-5 text-white backdrop-blur-xl sm:p-6">
                    <h3 className="display text-2xl">{c.name}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-white/85">{c.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}