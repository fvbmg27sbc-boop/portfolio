"use client";
import { motion } from "framer-motion";
import { useRef, ReactNode, RefObject } from "react";

/** A paper card you can pick up and move around the board. */
function Paper({ children, className, rotate = 0, board }: { children: ReactNode; className: string; rotate?: number; board: RefObject<HTMLDivElement | null> }) {
  return (
    <motion.div
      className={`paper ${className}`}
      style={{ rotate }}
      drag
      dragConstraints={board}
      dragElastic={0.12}
      dragTransition={{ bounceStiffness: 300, bounceDamping: 18 }}
      whileDrag={{ scale: 1.03, rotate: rotate * 0.3, zIndex: 20 }}
      whileHover={{ y: -4 }}
      data-cursor="Drag"
    >
      {children}
    </motion.div>
  );
}

export default function Scrapbook() {
  const board = useRef<HTMLDivElement>(null);
  return (
    <div className="board" ref={board}>
      <span className="hint">psst — you can move these ↘</span>

      <Paper className="paper-note" rotate={-1.2} board={board}>
        <div className="paper-head"><span>Profile note</span><span>NL / 2026</span></div>
        <p className="note-body">
          <span className="ul-blue">Curious and intentional UI/UX and digital product designer intern</span> (4th-year Communication student at HAN
          University of Applied Sciences) exploring the intersection of user experience, visual culture, and digital products.
        </p>
        <p className="note-body">Experienced in translating user research, interaction design, and visual storytelling into intuitive, human-centered interfaces.</p>
        <p className="note-body">
          Seeking a UI/UX or Product Design Internship starting <mark>January 1, 2027</mark> to contribute research-backed design solutions to a collaborative product team.
        </p>
        <div className="pills note-pills"><span className="pill">Research</span><span className="pill">Interaction</span><span className="pill">Visual storytelling</span></div>
      </Paper>

      <Paper className="paper-edu" rotate={1.8} board={board}>
        <svg className="clip" viewBox="0 0 24 56" aria-hidden><path d="M8 50V12a5 5 0 0 1 10 0v34a8 8 0 0 1-16 0V16" fill="none" stroke="#111" strokeWidth="2.4" strokeLinecap="round" /></svg>
        <div className="paper-head"><span>Educational background</span></div>
        <p className="edu-when">2023 — Present</p>
        <p className="edu-school">HAN University of Applied Sciences</p>
        <p className="edu-degree">Bachelor of Arts in Communication</p>
        <div className="edu-focus"><span>Focus</span><b>UI/UX · Digital products · Visual culture</b></div>
        <div className="edu-foot"><span>4th year</span><span>Arnhem, NL</span></div>
      </Paper>

      <Paper className="paper-lens" rotate={-1.5} board={board}>
        <span className="lens-label">Design lens</span>
        <p>I connect what people <em>need</em> with what products <em>can become.</em></p>
      </Paper>
    </div>
  );
}
