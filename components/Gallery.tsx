"use client";
import { useEffect, useState, ReactNode } from "react";

export type Shot = { src: string; alt: string; caption?: string; className?: string };

/** Click-to-enlarge images with a lightbox (Esc / arrow keys supported).
 *  - default: renders each shot as a button inside your own layout (use `layout` to place them)
 *  - single: one wide image */
export default function Gallery({ shots, single = false, layout }: { shots: Shot[]; single?: boolean; layout?: (items: ReactNode[]) => ReactNode }) {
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

  const items = shots.map((s, n) => (
    <button key={s.src} className={`g-item ${s.className ?? ""}`} onClick={() => setI(n)} data-cursor="View" aria-label={`Enlarge: ${s.alt}`}>
      <img src={s.src} alt={s.alt} loading="lazy" />
      {s.caption && <span className="g-caption">{s.caption}</span>}
    </button>
  ));

  return (
    <>
      {single ? <div className="g-single">{items}</div> : layout ? layout(items) : <div className="gallery">{items}</div>}
      {i !== null && (
        <div className="lightbox" onClick={() => setI(null)} role="dialog" aria-modal="true">
          <button className="close" onClick={() => setI(null)}>Close ✕</button>
          <img src={shots[i].src} alt={shots[i].alt} onClick={(e) => { e.stopPropagation(); if (shots.length > 1) setI((i + 1) % shots.length); }} />
        </div>
      )}
    </>
  );
}
