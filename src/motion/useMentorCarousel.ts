import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { gsap, MQ, Observer, prefersReduced, useGSAP } from "../motion/gsap";

const AUTOPLAY_SECONDS = 6;

/**
 * Motor do carrossel. A foto, a identidade, a marca e o indicador mudam numa só timeline.
 * Durante uma transição, novos pedidos ficam em fila (só o último vale),
 * então nunca há duas animações brigando nem estado inconsistente.
 */
export function useMentorCarousel(scope: RefObject<HTMLElement | null>, count: number, enabled: boolean) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false); // autoplay começa desligado
  const [visible, setVisible] = useState(true);
  const current = useRef(0);
  const busy = useRef(false);
  const queued = useRef<{ to: number; dir: number } | null>(null);
  const enabledRef = useRef(enabled);
  enabledRef.current = enabled;

  const { contextSafe } = useGSAP({ scope });
  const runRef = useRef<(to: number, dir: number) => void>(() => {});

  const run = contextSafe((to: number, dir: number) => {
    const from = current.current;
    if (to === from) return;
    busy.current = true;
    current.current = to;
    setIndex(to);

    const q = gsap.utils.selector(scope);
    const slides = q("[data-slide]");
    const ids = q("[data-identity]");
    const out = slides[from];
    const inc = slides[to];
    const outItems = ids[from].querySelectorAll("[data-id-item]");
    const incItems = ids[to].querySelectorAll("[data-id-item]");

    const finish = () => {
      gsap.set(out, { autoAlpha: 0, zIndex: 0 });
      gsap.set(ids[from], { autoAlpha: 0 });
      busy.current = false;
      const next = queued.current;
      queued.current = null;
      if (next) runRef.current(next.to, next.dir);
    };

    if (prefersReduced()) {
      gsap.set(inc, { autoAlpha: 1, zIndex: 2, clipPath: "none" });
      gsap.set(ids[to], { autoAlpha: 1 });
      gsap.set(incItems, { yPercent: 0 });
      finish();
      return;
    }

    const compact = window.innerWidth < 1024;
    const shift = compact ? 4 : 9;
    const hidden = dir > 0 ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)";
    const wipe = q("[data-wipe]");

    gsap.set(out, { zIndex: 1 });
    gsap.set(inc, { autoAlpha: 1, zIndex: 3, clipPath: hidden });
    gsap.set(ids[to], { autoAlpha: 1 });

    gsap
      .timeline({ defaults: { ease: "cut", duration: 1.15 }, onComplete: finish })
      // saída da foto atual
      .to(out.querySelectorAll("[data-slide-img]"), { xPercent: -shift * dir, scale: 1.08, opacity: 0.45 }, 0)
      // camada carmim que antecede o corte
      .fromTo(wipe, { clipPath: hidden, autoAlpha: 1 }, { clipPath: "inset(0% 0% 0% 0%)" }, 0)
      // entrada da nova foto, com profundidade
      .to(inc, { clipPath: "inset(0% 0% 0% 0%)" }, 0.1)
      .fromTo(inc.querySelectorAll("[data-slide-img]"),
        { xPercent: shift * dir, scale: 1.25, opacity: 1 },
        { xPercent: 0, scale: 1, opacity: 1, duration: 1.5, ease: "rise" }, 0.1)
      .set(wipe, { autoAlpha: 0 }, 1.26)
      // identidade
      .to(outItems, { yPercent: -110 * dir, duration: 0.45, stagger: 0.05, ease: "power3.in" }, 0)
      .fromTo(incItems, { yPercent: 110 * dir }, { yPercent: 0, duration: 0.75, stagger: 0.08, ease: "rise" }, 0.65)
      // marca responde ao corte
      .fromTo(q(".brand-char"),
        { yPercent: 0 },
        { keyframes: [{ yPercent: -110 * dir, duration: 0.3, ease: "power2.in" }, { yPercent: 110 * dir, duration: 0 }, { yPercent: 0, duration: 0.5, ease: "rise" }], stagger: 0.018 }, 0.15);
  }) as (to: number, dir: number) => void;
  runRef.current = run;

  const go = useCallback(
    (target: number, dir?: number) => {
      if (!enabledRef.current) return;
      const to = ((target % count) + count) % count;
      const direction = dir ?? (to > current.current ? 1 : -1);
      if (busy.current) queued.current = { to, dir: direction };
      else runRef.current(to, direction);
    },
    [count],
  );
  const step = useCallback((dir: 1 | -1) => go((queued.current?.to ?? current.current) + dir, dir), [go]);

  // Estado inicial das camadas
  useGSAP(
    () => {
      gsap.set("[data-slide]", { autoAlpha: (i) => (i === 0 ? 1 : 0), zIndex: (i) => (i === 0 ? 1 : 0) });
      gsap.set("[data-identity]", { autoAlpha: (i) => (i === 0 ? 1 : 0) });
      gsap.set("[data-wipe]", { autoAlpha: 0 });
    },
    { scope },
  );

  // Gestos de toque/arraste (rolagem vertical continua natural)
  useGSAP(
    () => {
      const observer = Observer.create({
        target: scope.current,
        type: "touch,pointer",
        lockAxis: true,
        dragMinimum: 8,
        ignore: "a,button",
        onDragEnd: (self) => {
          const dx = (self.x ?? 0) - (self.startX ?? 0);
          const dy = (self.y ?? 0) - (self.startY ?? 0);
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) step(dx < 0 ? 1 : -1);
        },
      });
      return () => observer.kill();
    },
    { scope },
  );

  // Teclado: setas, enquanto o topo está visível
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      const inside = el === document.body || scope.current?.contains(el);
      if (!inside || !visible || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [scope, step, visible]);

  // Pausa quando o topo sai da tela ou a aba fica oculta
  useEffect(() => {
    let onScreen = true;
    const update = () => setVisible(onScreen && !document.hidden);
    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.intersectionRatio > 0.35;
      update();
    }, { threshold: [0, 0.35, 0.6] });
    if (scope.current) io.observe(scope.current);
    document.addEventListener("visibilitychange", update);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, [scope]);

  // Autoplay com barra de tempo
  useGSAP(
    () => {
      const bars = gsap.utils.toArray<HTMLElement>("[data-timer]", scope.current);
      gsap.set(bars, { scaleX: 0 });
      if (!playing || !visible || !enabled) return;
      const mm = gsap.matchMedia();
      mm.add({ motion: MQ.motion, reduce: MQ.reduce }, () => {
        // o próximo passo roda fora deste contexto, que é revertido a cada troca de slide
        gsap.to(bars[index], { scaleX: 1, duration: AUTOPLAY_SECONDS, ease: "none", onComplete: () => void setTimeout(() => step(1)) });
      });
    },
    { scope, dependencies: [index, playing, visible, enabled], revertOnUpdate: true },
  );

  return { index, go, step, playing, toggle: () => setPlaying((p) => !p) };
}