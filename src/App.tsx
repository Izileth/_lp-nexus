import { useCallback, useEffect, useRef, useState } from "react";
import Header from "./components/layout/Header";
import Hero from "./components/Hero";
import { SLIDES } from "./types/data";
import { buildIntro } from "./motion/intro";
import { prefersReduced, useGSAP } from "./motion/gsap";
import { useReady } from "./motion/useReady";
import { useScrollStory } from "./motion/useScrollStory";
import Acesso from "./components/Acesso";
import Beneficios from "./components/Beneficios";
import { Chamada, Perguntas, Rodape } from "./components/Final";
import Identificacao from "./components/Identificacao";
import Jornada from "./components/Jornada";
import Pilares from "./components/Pilares";
import Programas from "./components/Programas";
import Provas from "./components/Provas";
import Sobre from "./components/Sobre";
import { SoonNoticeProvider } from "./components/ui/SoonNotice";
import PilaresTransversais from "./components/PilaresTransversais";
import OfferBanner from "./components/offer/OfferBanner";
import OfferCountdown from "./components/offer/OfferCountdown";
import OfferOverlay from "./components/offer/OfferOverlay";
import { useOfferCountdown } from "./components/offer/useOfferCountdown";

export default function App() {
  const root = useRef<HTMLDivElement>(null);
  const page = useRef<HTMLDivElement>(null);
  const overlayTriggerRef = useRef<HTMLElement | null>(null);
  const autoOpenedRef = useRef(false);
  const ready = useReady(SLIDES[0].image);
  const countdown = useOfferCountdown();
  const [introDone, setIntroDone] = useState(false);
  const [program, setProgram] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [bannerOpen, setBannerOpen] = useState(true);
  const [bannerHeight, setBannerHeight] = useState(0);
  const [overlayOpen, setOverlayOpen] = useState(false);

  // Abertura cinematográfica (roda uma vez; redimensionar a janela não a repete)
  useGSAP(
    () => {
      if (!ready) return;
      root.current!.removeAttribute("data-loading");
      // Sem abertura: movimento reduzido ou página aberta já rolada / numa âncora
      if (prefersReduced() || window.scrollY > 80 || location.hash) {
        setIntroDone(true);
        // A seção da âncora só existe depois que o React renderiza
        if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
        return;
      }
      const tl = buildIntro(root.current!, window.innerWidth < 1024, () => setIntroDone(true));
      // Quem rolar ou usar o teclado não precisa esperar
      const skip = () => tl.progress(1);
      const events = ["wheel", "touchmove", "keydown"] as const;
      events.forEach((e) => window.addEventListener(e, skip, { once: true, passive: true }));
      return () => events.forEach((e) => window.removeEventListener(e, skip));
    },
    { scope: root, dependencies: [ready] },
  );

  useScrollStory(root, ready);

  // Abre a página de sobreposição da oferta uma vez após a abertura do site
  useEffect(() => {
    if (!introDone || autoOpenedRef.current) return;
    const timer = window.setTimeout(() => {
      if (autoOpenedRef.current || menuOpen) return;
      autoOpenedRef.current = true;
      setOverlayOpen(true);
    }, 1400);
    return () => window.clearTimeout(timer);
  }, [introDone, menuOpen]);

  useEffect(() => {
    root.current?.style.setProperty("--offer-banner-h", `${bannerOpen ? bannerHeight : 0}px`);
  }, [bannerOpen, bannerHeight]);

  const onMenu = useCallback((open: boolean) => {
    setMenuOpen(open);
    if (page.current) page.current.inert = open;
  }, []);

  const openOverlay = useCallback(() => {
    autoOpenedRef.current = true;
    if (document.activeElement instanceof HTMLElement) {
      overlayTriggerRef.current = document.activeElement;
    }
    setOverlayOpen(true);
  }, []);

  const closeOverlay = useCallback(() => {
    setOverlayOpen(false);
    overlayTriggerRef.current?.focus();
    overlayTriggerRef.current = null;
  }, []);

  return (
    <SoonNoticeProvider>
      <div ref={root} data-loading="">
        <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[70] focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-ink">Pular para o conteúdo</a>
        <div className="fixed inset-x-0 top-0 z-40">
          {bannerOpen && (
            <OfferBanner
              countdown={countdown}
              onOpenOverlay={openOverlay}
              onDismiss={() => setBannerOpen(false)}
              onHeightChange={setBannerHeight}
            />
          )}
          <Header ready={ready} onProgram={setProgram} onMenu={onMenu} />
        </div>
        <div ref={page}>
          <main id="conteudo">
            <Hero introDone={introDone} />
            <Pilares />
            <Beneficios />
            <Identificacao />
            <PilaresTransversais />
            <Programas active={program} onSelect={setProgram} />
            <Jornada />
            <Provas />
            <Sobre />
            <Acesso />
            <Perguntas />
            <Chamada />
          </main>
          <Rodape />
        </div>
        <OfferCountdown
          ready={ready}
          hidden={menuOpen}
          countdown={countdown}
          onOpenOverlay={openOverlay}
        />
        {overlayOpen && <OfferOverlay countdown={countdown} onClose={closeOverlay} />}
      </div>
    </SoonNoticeProvider>
  );
}