
import { useEffect, useState } from "react";

/** Espera fontes e foto principal (com limite de tempo) antes de medir e animar */
export function useReady(criticalImage: string, timeout = 1800) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let alive = true;
    const img = new Image();
    img.src = criticalImage;
    const assets = Promise.all([
      document.fonts.load('850 1em "Archivo Variable"'),
      document.fonts.ready,
      img.decode(),
    ]).catch(() => undefined); // falha de rede nunca pode travar a página
    const limit = new Promise((resolve) => setTimeout(resolve, timeout));
    Promise.race([assets, limit]).then(() => alive && setReady(true));
    return () => {
      alive = false;
    };
  }, [criticalImage, timeout]);

  return ready;
}