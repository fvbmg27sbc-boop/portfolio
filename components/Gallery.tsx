"use client";
import { useEffect, useState } from "react";

export type Shot = { src: string; alt: string; tag?: string };

/** Masonry gallery with a click-to-enlarge lightbox (Esc / arrow keys supported). */
export default function Gallery({ shots }: { shots: Shot[] }) {
  const [i, setI] = useState<number | null>(null);
  useEffect(() => {
    if (i === null) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setI(null);
      if (e.key === "ArrowRight") setI((i + 1) % shots.length);
      if (e.key === "ArrowLeft") setI((i - 1 + shots.length) % shots.length);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [i, shots.length]);

  return (
    <>
      <div className="gallery">
        {shots.map((s, n) => (
          <button key={s.src} onClick={() => setI(n)} data-cursor="View" aria-label={`Enlarge: ${s.alt}`}>
            <img src={s.src} alt={s.alt} loading="lazy" />
            {s.tag && <span className="tagline">{s.tag}</span>}
          </button>
        ))}
      </div>
      {i !== null && (
        <div className="lightbox" onClick={() => setI(null)} role="dialog" aria-modal="true">
          <button className="close" onClick={() => setI(null)}>Close ✕</button>
          <img src={shots[i].src} alt={shots[i].alt} onClick={(e) => { e.stopPropagation(); setI((i + 1) % shots.length); }} />
        </div>
      )}
    </>
  );
}
