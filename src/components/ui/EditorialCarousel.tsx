import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, prefersReduced, useGSAP } from "../../motion/gsap";
import { Arrow } from "./Ui";

export type EditorialSlide = {
  image: string;
  tag: string;
  title: string;
  caption?: string;
  alt: string;
};

type Props = {
  slides: EditorialSlide[];
  ariaLabel: string;
  aspect?: "4/3" | "16/9" | "16/10";
  theme?: "dark" | "light";
  className?: string;
};

const aspectMap = {
  "4/3": "aspect-[4/3]",
  "16/9": "aspect-[16/9]",
  "16/10": "aspect-[16/10]",
} as const;

export default function EditorialCarousel({
  slides,
  ariaLabel,
  aspect = "4/3",
  theme = "dark",
  className = "",
}: Props) {
  const [index, setIndex] = useState(0);
  const [broken, setBroken] = useState<Record<number, boolean>>({});
  const root = useRef<HTMLDivElement>(null);
  const prevRef = useRef(0);
  const dragStart = useRef<{ x: number; y: number } | null>(null);

  const count = slides.length;
  const go = useCallback(
    (target: number) => {
      if (count <= 1) return;
      setIndex(((target % count) + count) % count);
    },
    [count],
  );
  const step = useCallback((dir: 1 | -1) => go(index + dir), [go, index]);

  useGSAP(
    () => {
      const slideEls = gsap.utils.toArray<HTMLElement>("[data-ec-slide]", root.current);
      const captionEls = gsap.utils.toArray<HTMLElement>("[data-ec-caption]", root.current);
      if (!slideEls.length) return;

      const prev = prevRef.current;
      prevRef.current = index;

      slideEls.forEach((el, i) => {
        if (i === index) gsap.set(el, { zIndex: 2 });
        else if (i === prev) gsap.set(el, { zIndex: 1 });
        else gsap.set(el, { autoAlpha: 0, zIndex: 0 });
      });

      const activeSlide = slideEls[index];
      const activeCaption = captionEls[index];

      if (prefersReduced() || prev === index) {
        gsap.set(activeSlide, { autoAlpha: 1, clipPath: "none" });
        gsap.set(slideEls.filter((_, i) => i !== index), { autoAlpha: 0 });
        if (activeCaption) gsap.set(activeCaption, { autoAlpha: 1, y: 0 });
        captionEls.forEach((c, i) => {
          if (i !== index) gsap.set(c, { autoAlpha: 0 });
        });
        return;
      }

      const dir = index > prev || (prev === count - 1 && index === 0) ? 1 : -1;
      const fromClip = dir > 0 ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)";
      const img = activeSlide.querySelector("img");

      gsap.killTweensOf([...slideEls, ...captionEls]);
      gsap.set(captionEls.filter((_, i) => i !== index), { autoAlpha: 0 });
      gsap
        .timeline({
          onComplete: () => {
            slideEls.forEach((el, i) => {
              if (i !== index) gsap.set(el, { autoAlpha: 0, zIndex: 0 });
            });
          },
        })
        .fromTo(activeSlide, { autoAlpha: 1, clipPath: fromClip }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.75, ease: "cut" }, 0)
        .fromTo(img, { scale: 1.12 }, { scale: 1, duration: 1.05, ease: "rise" }, 0)
        .fromTo(activeCaption, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.55, ease: "rise" }, 0.28);
    },
    { scope: root, dependencies: [index] },
  );

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    el.addEventListener("keydown", onKey);
    return () => el.removeEventListener("keydown", onKey);
  }, [step]);

  const onPointerDown = (e: React.PointerEvent) => {
    dragStart.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e: React.PointerEvent) => {
    if (!dragStart.current) return;
    const dx = e.clientX - dragStart.current.x;
    const dy = e.clientY - dragStart.current.y;
    dragStart.current = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      step(dx < 0 ? 1 : -1);
    }
  };

  const isLight = theme === "light";
  const frameBg = isLight ? "bg-neutral-300" : "bg-ink";
  const btnTone = isLight
    ? "border-ink/20 text-ink hover:bg-ink hover:text-white"
    : "border-white/20 text-white hover:bg-white hover:text-ink";
  const metaTone = isLight ? "text-ink/55" : "text-white/55";
  const dotIdle = isLight ? "bg-ink/20 hover:bg-ink/40" : "bg-white/25 hover:bg-white/50";

  return (
    <div
      ref={root}
      tabIndex={0}
      role="region"
      aria-roledescription="carrossel"
      aria-label={ariaLabel}
      className={`group/ec select-none outline-none focus-visible:ring-2 focus-visible:ring-crimson focus-visible:ring-offset-4 ${isLight ? "focus-visible:ring-offset-bone" : "focus-visible:ring-offset-ink"} rounded-2xl ${className}`}
    >
      <div
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => { dragStart.current = null; }}
        className={`relative ${aspectMap[aspect]} touch-pan-y overflow-hidden rounded-2xl ${frameBg}`}
      >
        {slides.map((s, i) => (
          <div
            key={`${s.image}-${s.title}`}
            data-ec-slide
            aria-hidden={i !== index}
            className={`absolute inset-0 overflow-hidden ${i ? "invisible" : ""}`}
          >
            {broken[i] ? (
              <div className={`grid size-full place-items-center ${isLight ? "bg-neutral-200 text-ink/50" : "bg-coal text-white/45"}`}>
                <span className="display text-xs tracking-[0.2em]">Método EIXO</span>
              </div>
            ) : (
              <img
                src={s.image}
                alt={s.alt}
                loading={i === 0 ? "eager" : "lazy"}
                draggable={false}
                onError={() => setBroken((b) => ({ ...b, [i]: true }))}
                className="size-full object-cover"
              />
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
          </div>
        ))}

        {/* Legenda */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 grid p-5 sm:p-6">
          {slides.map((s, i) => (
            <div
              key={`${s.title}-cap`}
              data-ec-caption
              aria-hidden={i !== index}
              className={`[grid-area:1/1] ${i ? "invisible" : ""}`}
            >
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/75">{s.tag}</p>
              <p className="display mt-1 text-base leading-tight text-white sm:text-xl">{s.title}</p>
              {s.caption && <p className="mt-1 max-w-md text-xs text-white/75 sm:text-sm">{s.caption}</p>}
            </div>
          ))}
        </div>

        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-4 z-10 rounded-full bg-black/55 px-3 py-1 text-[10px] font-medium tracking-[0.2em] text-white/85 backdrop-blur-sm"
        >
          {`0${index + 1} / 0${count}`}
        </span>
      </div>

      {count > 1 && (
        <div className="mt-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2" role="group" aria-label={`Slides de ${ariaLabel}`}>
            {slides.map((s, i) => (
              <button
                key={`${s.title}-dot`}
                type="button"
                aria-label={`Ir para slide ${i + 1}: ${s.title}`}
                aria-current={i === index}
                onClick={() => go(i)}
                className="grid h-6 cursor-pointer place-items-center"
              >
                <span className={`block h-1.5 rounded-full transition-all duration-300 ${i === index ? "w-7 bg-crimson" : `w-1.5 ${dotIdle}`}`} />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className={`sr-only`} aria-live="polite">
              {`Slide ${index + 1} de ${count}: ${slides[index].title}`}
            </span>
            <span className={`mr-1 hidden text-[10px] uppercase tracking-[0.18em] sm:inline ${metaTone}`}>
              Arraste ou navegue
            </span>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Imagem anterior"
              className={`grid size-8 cursor-pointer place-items-center rounded-full border transition-colors ${btnTone}`}
            >
              <Arrow className="size-3.5! rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Próxima imagem"
              className={`grid size-8 cursor-pointer place-items-center rounded-full border transition-colors ${btnTone}`}
            >
              <Arrow className="size-3.5!" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
