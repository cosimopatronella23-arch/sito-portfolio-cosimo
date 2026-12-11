"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Video muto in loop che non pesa sul caricamento della pagina: il file
 * (spesso qualche MB) viene scaricato solo quando il video si avvicina allo
 * schermo, parte quando è visibile e si ferma quando esce. Con `eager` (video
 * in cima alla pagina) si carica subito come prima.
 */
export function LazyVideo({
  src,
  className,
  eager = false,
}: {
  src: string;
  className?: string;
  eager?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(eager);

  useEffect(() => {
    const video = ref.current;
    if (!video || typeof IntersectionObserver === "undefined") {
      setNear(true);
      return;
    }
    // Carica con un po' di anticipo, così il video è pronto quando arriva.
    const loader = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          loader.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );
    // Riproduce solo quando è davvero sullo schermo.
    const player = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    loader.observe(video);
    player.observe(video);
    return () => {
      loader.disconnect();
      player.disconnect();
    };
  }, []);

  return (
    <video
      ref={ref}
      src={near ? src : undefined}
      autoPlay={near}
      muted
      loop
      playsInline
      preload={near ? "auto" : "none"}
      aria-hidden="true"
      className={className}
    />
  );
}
