"use client";
import { useEffect, useRef, useState, ReactNode, CSSProperties } from "react";

/** Thin rotating rings that drift gently with the mouse. */
export function Orbit({ style, color = "var(--sky)", labels = false }: { style?: CSSProperties; color?: string; labels?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (!ref.current) return;
      const dx = (e.clientX / innerWidth - 0.5) * 30;
      const dy = (e.clientY / innerHeight - 0.5) * 30;
      ref.current.style.translate = `${dx}px ${dy}px`;
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);
  return (
    <div ref={ref} className="orbit" style={{ color, transition: "translate 0.8s cubic-bezier(.22,1,.36,1)", ...style }} aria-hidden>
      <svg viewBox="0 0 400 400" fill="none" stroke="currentColor" strokeWidth="1">
        <g className="spin">
          <circle cx="200" cy="200" r="150" />
          <circle cx="200" cy="70" r="5" fill="currentColor" stroke="none" />
        </g>
        <g className="spin rev">
          <ellipse cx="220" cy="190" rx="175" ry="130" />
          <circle cx="395" cy="190" r="3" fill="currentColor" stroke="none" />
        </g>
        <circle cx="250" cy="215" r="105" />
        {labels && (
          <g fill="#111" stroke="none" fontSize="9" letterSpacing="2" fontFamily="var(--font-sans)">
            <text x="300" y="58" transform="rotate(28 300 58)">UX</text>
            <text x="118" y="190" transform="rotate(58 118 190)">IDEAS</text>
            <text x="330" y="330" transform="rotate(-48 330 330)">UI</text>
          </g>
        )}
      </svg>
    </div>
  );
}

/** 3D tilt toward the cursor. */
export function Tilt({ children, max = 12, className = "", style }: { children: ReactNode; max?: number; className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current!;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `rotateY(${px * max}deg) rotateX(${-py * max}deg)`;
  };
  const reset = () => ref.current && (ref.current.style.transform = "");
  return (
    <div ref={ref} className={`tilt ${className}`} style={style} onMouseMove={onMove} onMouseLeave={reset}>
      {children}
    </div>
  );
}

/** Parallax: moves an element slower/faster than the scroll. */
export function Parallax({ children, speed = 0.15, style }: { children: ReactNode; speed?: number; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const tick = () => {
      const el = ref.current;
      if (el) {
        const r = el.parentElement!.getBoundingClientRect();
        const off = Math.max(-40, Math.min(40, (r.top + r.height / 2 - innerHeight / 2) * -speed));
        el.style.transform = `translateY(${off}px)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [speed]);
  return <div ref={ref} style={style}>{children}</div>;
}

/** Copies text and shows a small toast. */
export function CopyButton({ text, children, toast = "Copied!", className = "", style }: { text: string; children: ReactNode; toast?: string; className?: string; style?: CSSProperties }) {
  const [shown, setShown] = useState(0);
  return (
    <>
      <button
        className={className}
        style={style}
        data-cursor="Copy"
        onClick={() => {
          navigator.clipboard?.writeText(text);
          setShown(Date.now());
        }}
      >
        {children}
      </button>
      {shown > 0 && <div key={shown} className="toast" role="status">{toast}</div>}
    </>
  );
}

/** Counts up to a number when it scrolls into view. */
export function CountUp({ to, suffix = "", decimals = 0, duration = 1600 }: { to: number; suffix?: string; decimals?: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(0);
  useEffect(() => {
    const el = ref.current!;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (t: number) => {
        const p = Math.min(1, (t - t0) / duration);
        setVal(to * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, [to, duration]);
  return <span ref={ref}>{val.toFixed(decimals)}{suffix}</span>;
}

/** Pills that light up one by one when scrolled into view (a user flow). */
export function Flow({ steps, bg, fg }: { steps: string[]; bg?: string; fg?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState(-1);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      steps.forEach((_, i) => setTimeout(() => setLit(i), 350 * (i + 1)));
    }, { threshold: 0.6 });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, [steps]);
  return (
    <div ref={ref} className="flow" style={{ ["--flow-bg" as any]: bg, ["--flow-fg" as any]: fg }}>
      {steps.map((s, i) => (
        <span key={s} style={{ display: "contents" }}>
          <span className={`step ${i <= lit ? "lit" : ""}`} onMouseEnter={() => setLit(i)}>{s}</span>
          {i < steps.length - 1 && <span className="sep" aria-hidden>→</span>}
        </span>
      ))}
    </div>
  );
}
