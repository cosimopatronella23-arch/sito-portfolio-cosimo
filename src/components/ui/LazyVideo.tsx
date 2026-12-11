"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";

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
  reserve = false,
}: {
  src: string;
  className?: string;
  eager?: boolean;
  /** Video ad altezza libera: finché non è pronto tiene uno spazio 16:9
   *  chiaro, invece di un riquadro nero o vuoto. */
  reserve?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(eager);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const video = ref.current;
    // Già pronto prima che React si agganci (video in cache).
    if (video && video.readyState >= 2) setReady(true);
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
      onLoadedData={() => setReady(true)}
      className={clsx(
        className,
        "bg-surface transition-opacity duration-500",
        ready ? "opacity-100" : "opacity-60",
        reserve && !ready && "aspect-video",
      )}
    />
  );
}
