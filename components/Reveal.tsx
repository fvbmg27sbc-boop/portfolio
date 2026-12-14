"use client";
import { useEffect, useRef, ReactNode, ElementType, CSSProperties } from "react";

function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("is-in");
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

/** Fades + lifts its content in when it scrolls into view. */
export function Reveal({
  children, as: Tag = "div", delay = 0, className = "", style,
}: { children: ReactNode; as?: ElementType; delay?: number; className?: string; style?: CSSProperties }) {
  const ref = useInView<HTMLElement>();
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms`, ...style }}>
      {children}
    </Tag>
  );
}

/** Headline whose lines slide up out of a mask, one after another. */
export function SplitHeadline({
  lines, as: Tag = "h2", className = "display",
}: { lines: ReactNode[]; as?: ElementType; className?: string }) {
  const ref = useInView<HTMLElement>();
  return (
    <Tag ref={ref} className={className}>
      {lines.map((line, i) => (
        <span className="line-mask" key={i}>
          <span style={{ transitionDelay: `${i * 140}ms` }}>{line}</span>
        </span>
      ))}
    </Tag>
  );
}
