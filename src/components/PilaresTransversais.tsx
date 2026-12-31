import { useRef } from "react";
import { BENEFICIOS, GALERIA_ROTINA } from "../types/data";
import { gsap, MQ, useGSAP } from "../motion/gsap";
import { wrap } from "./ui/Ui";

const SPEED = 40; // pixels por segundo

const CARDS = [
  { name: "Consciência", text: "Enxergar teus padrões e gatilhos." },
  { name: "Autocontrole", text: "Pausar antes de reagir ao impulso." },
  { name: "Reestruturação", text: "Arrumar o ambiente pra ele te ajudar, não te derrubar." },
  { name: "Execução", text: "Transformar intenção em ação, todo dia." },
  { name: "Direção", text: "Saber pra onde tu tá indo e por quê." },
  { name: "Retomada", text: "Cair e voltar no mesmo dia, sem zerar tudo." },
];

const FOTOS = [...BENEFICIOS, ...GALERIA_ROTINA].map((item) => item.image);

export default function PilaresTransversais() {
  const ref = useRef<HTMLDivElement>(null);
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
    <div ref={ref} id="pilares" className="relative mt-16 border-t border-white/10 pt-12 lg:mt-24 lg:pt-16">
      <div className={`${wrap} flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between`}>
        <div>
          <p data-reveal="left" className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-crimson">
            <span className="h-px w-6 bg-current" aria-hidden="true" />
            <span>Complemento · Pilares transversais</span>
          </p>
          <h3 data-reveal="up" className="display mt-3 text-[clamp(1.35rem,3vw,2.25rem)] leading-[1.05]">
            6 pilares para a sua rotina
          </h3>
        </div>
        <p data-reveal="up" className="max-w-md text-sm leading-relaxed text-white/65">
          As bases que sustentam cada frente do Método EIXO no dia a dia. Arraste para explorar.
        </p>
      </div>

      <div
        className="mt-8 cursor-grab select-none overflow-hidden active:cursor-grabbing motion-safe:touch-pan-y motion-reduce:overflow-x-auto lg:mt-10"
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
              className={`flex shrink-0 gap-4 pr-4 lg:gap-6 lg:pr-6 ${group ? "motion-reduce:hidden" : ""}`}
            >
              {CARDS.map((c, i) => (
                <li key={c.name} className="relative aspect-[5/7] w-60 shrink-0 overflow-hidden rounded-xl bg-coal sm:w-72 lg:w-80">
                  <img
                    src={FOTOS[i % FOTOS.length]}
                    alt=""
                    draggable={false}
                    className="absolute inset-0 size-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 min-h-[30%] bg-black/55 p-5 text-white backdrop-blur-xl sm:p-6">
                    <h4 className="display text-xl sm:text-2xl">{c.name}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-white/85">{c.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}