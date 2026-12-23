import { useCallback, useRef, useState } from "react";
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
export default function App() {
  const root = useRef<HTMLDivElement>(null);
  const page = useRef<HTMLDivElement>(null);
  const ready = useReady(SLIDES[0].image);
  const [introDone, setIntroDone] = useState(false);
  const [program, setProgram] = useState(0);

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

  const onMenu = useCallback((open: boolean) => {
    if (page.current) page.current.inert = open;
  }, []);

  return (
    <SoonNoticeProvider>
      <div ref={root} data-loading="">
        <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[70] focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-ink">Pular para o conteúdo</a>
        <Header ready={ready} onProgram={setProgram} onMenu={onMenu} />
        <div ref={page}>
          <main id="conteudo">
            <Hero introDone={introDone} />
            <Pilares />
            <Beneficios />
            <Programas active={program} onSelect={setProgram} />
            <Identificacao />
            <PilaresTransversais />
            <Jornada />
            <Provas />
            <Sobre />
            <Acesso />
            <Perguntas />
            <Chamada />
          </main>
          <Rodape />
        </div>
      </div>
    </SoonNoticeProvider>
  );
}