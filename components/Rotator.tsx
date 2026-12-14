"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

/** An image slot that slides through several designs on its own (like a story carousel).
 *  Pauses on hover; click opens the current design large, with arrows to browse. */
export default function Rotator({ images, alt, caption, interval = 2200, className = "", ratio = "9 / 16", fit = "cover", delay = 0 }: { images: string[]; alt: string; caption?: string; interval?: number; className?: string; ratio?: string; fit?: "cover" | "contain"; delay?: number }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (paused || open || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let t: ReturnType<typeof setInterval>;
    const start = setTimeout(() => { setI((n) => (n + 1) % images.length); t = setInterval(() => setI((n) => (n + 1) % images.length), interval); }, interval + delay);
    return () => { clearTimeout(start); clearInterval(t); };
  }, [paused, open, images.length, interval]);

  useEffect(() => {
    // preload so slides never flash
    images.forEach((src) => { const im = new Image(); im.src = src; });
  }, [images]);

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "ArrowRight") setI((n) => (n + 1) % images.length);
      if (e.key === "ArrowLeft") setI((n) => (n - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open, images.length]);

  return (
    <>
      <button className={`g-item rotator ${className}`} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onClick={() => setOpen(true)} data-cursor="View" aria-label={`Enlarge: ${alt}`}>
        <span className="rot-frame" style={{ aspectRatio: ratio, ["--fit" as any]: fit }}>
          <AnimatePresence initial={false} mode="popLayout">
            <motion.img
              key={images[i]}
              src={images[i]}
              alt={alt}
              initial={{ x: "100%" }}
              animate={{ x: "0%" }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            />
          </AnimatePresence>
          <span className="rot-dots" aria-hidden>{images.map((s, n) => <i key={s} className={n === i ? "on" : ""} />)}</span>
        </span>
        {caption && <span className="g-caption">{caption}</span>}
      </button>
      {open && (
        <div className="lightbox" onClick={() => setOpen(false)} role="dialog" aria-modal="true">
          <button className="close" onClick={() => setOpen(false)}>Close ✕</button>
          <button className="lb-nav prev" onClick={(e) => { e.stopPropagation(); setI((n) => (n - 1 + images.length) % images.length); }} aria-label="Previous">←</button>
          <img src={images[i]} alt={alt} onClick={(e) => { e.stopPropagation(); setI((n) => (n + 1) % images.length); }} />
          <button className="lb-nav next" onClick={(e) => { e.stopPropagation(); setI((n) => (n + 1) % images.length); }} aria-label="Next">→</button>
        </div>
      )}
    </>
  );
}
