"use client";
import { motion } from "framer-motion";
import { useRef, ReactNode } from "react";

/** A paper card you can pick up and move around the board. */
export function Paper({ children, className, rotate = 0, board }: { children: ReactNode; className: string; rotate?: number; board: React.RefObject<HTMLDivElement> }) {
  return (
    <motion.div
      className={`paper ${className}`}
      style={{ rotate }}
      drag
      dragConstraints={board}
      dragElastic={0.15}
      dragTransition={{ bounceStiffness: 300, bounceDamping: 18 }}
      whileDrag={{ scale: 1.04, rotate: rotate * 0.3, zIndex: 20 }}
      whileHover={{ y: -6 }}
      data-cursor="Drag"
    >
      {children}
    </motion.div>
  );
}

// ─── Edit your education & experience here ───
const education = [
  { when: "2023 — PRESENT", what: "HAN University of Applied Science", sub: "Bachelor of Arts in Communication" },
  // TODO: replace or delete the rows below
  { when: "20XX — 20XX", what: "[COLLEGE NAME]", sub: "[COURSE / PROGRAM]" },
  { when: "20XX — 20XX", what: "[SCHOOL NAME]", sub: "[FIELD OF STUDY]" },
];
const experience = [
  { when: "09/2025 – 02/2026", what: "CityLegends", sub: "Marketing / Communication Intern" },
  // TODO: replace or delete
  { when: "20XX – 20XX", what: "[ROLE / PROJECT]", sub: "[A short note about what you made]" },
];

export default function Scrapbook() {
  const board = useRef<HTMLDivElement>(null);
  return (
    <div className="board" ref={board}>
      <span className="hint">psst — you can move these ↘</span>

      <Paper className="paper-notebook" rotate={-2} board={board}>
        <span className="clip" aria-hidden />
        <div className="holes" aria-hidden>{Array.from({ length: 7 }).map((_, i) => <i key={i} />)}</div>
        <h3 className="chunky" style={{ fontSize: 26, margin: 0 }}>
          Educational<br /><span className="marker">Background</span>
        </h3>
        {education.map((e) => (
          <div className="edu-row" key={e.what}>
            <span className="when">{e.when}</span>
            <span className="what">
              {e.what.startsWith("[") ? e.what : <span className="serif" style={{ fontSize: 17, fontFamily: "var(--font-serif)" }}>{e.what}</span>}
              <small>{e.sub}</small>
            </span>
          </div>
        ))}
      </Paper>

      <Paper className="paper-blue" rotate={2} board={board}>
        <span className="tape" aria-hidden />
        <span className="tag-pink">Creative journey</span>
        <h3 className="chunky" style={{ fontSize: "clamp(22px,2.4vw,30px)", margin: "24px 0 18px" }}>
          Ideas have always been my favourite place to{" "}
          <em style={{ fontFamily: "var(--font-serif)", textTransform: "none", color: "var(--pink)", fontWeight: 400 }}>play.</em>
        </h3>
        <p style={{ fontSize: 14 }}>
          I&apos;ve been passionate about creativity since I was young. From drawing and knitting to designing logos and working on
          school photoshoot projects, I&apos;ve always enjoyed experimenting with visual ideas.
        </p>
        <p style={{ fontSize: 14, marginBottom: 0 }}>
          Studying communication introduced me to branding, digital design, and the connection between creativity and strategy.
        </p>
      </Paper>

      <Paper className="paper-yellow" rotate={-1.5} board={board}>
        <span className="label" style={{ background: "#fff", padding: "6px 10px", display: "inline-block", marginBottom: 18 }}>
          Field notes / Experience
        </span>
        {experience.map((x) => (
          <div className="row" key={x.what}>
            <span className="mono" style={{ fontSize: 12 }}>{x.when}</span>
            <span>
              <span style={{ fontFamily: "var(--font-serif)", fontSize: 20 }}>{x.what}</span>
              <small style={{ display: "block", fontSize: 11 }}>{x.sub}</small>
            </span>
          </div>
        ))}
      </Paper>
    </div>
  );
}
