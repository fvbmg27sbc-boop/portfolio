"use client";
import { motion } from "framer-motion";
import { ReactNode } from "react";
import { site } from "../lib/site";

/** A piece of the collage you can pick up and nudge around; it springs back into place. */
function Piece({ children, className, rotate = 0, delay = 0 }: { children: ReactNode; className: string; rotate?: number; delay?: number }) {
  return (
    <motion.div
      className={`piece ${className}`}
      initial={{ opacity: 0, y: 40, rotate: rotate * 2 }}
      whileInView={{ opacity: 1, y: 0, rotate }}
      viewport={{ once: true, amount: 0.01, margin: "0px 0px -40px 0px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      drag
      dragSnapToOrigin
      dragElastic={0.2}
      whileDrag={{ scale: 1.03, zIndex: 30, rotate: rotate * 0.3 }}
      data-cursor="Drag"
    >
      {children}
    </motion.div>
  );
}

// deterministic torn edge (right side of the notebook page)
const torn = (() => {
  const pts: string[] = ["0% 0%"];
  let y = 0;
  let i = 0;
  while (y < 100) {
    const x = 96 + ((i * 37) % 7) * 0.55;
    pts.push(`${x.toFixed(2)}% ${y.toFixed(2)}%`);
    y += 1.6 + ((i * 13) % 5) * 0.35;
    i++;
  }
  pts.push("97% 100%", "0% 100%");
  return `polygon(${pts.join(",")})`;
})();

const word = "made with intention.";
const bubbleColors = ["#ff5fa2", "#ffb020", "#3fb6ff", "#7c5cff", "#2fd48a", "#ff6a3d"];

const education = [
  { when: "2023 — 2027", what: "Bachelor of Arts in Communication", sub: "4th year · Focus on UI/UX, digital products & visual culture" },
];
const experience = [
  { when: "09/2025 — 02/2026", role: "Communication / Design Intern", org: "CityLegends", note: "Campaign design, custom icons, short-form video, and rebrand research for a street-sport community." },
  { when: "Personal projects", role: "UI/UX Designer", org: "bo · The Nest", note: "Research-led product concepts spanning mobility, shared living, prototyping, and visual identity." },
  { when: "Freelance", role: "UI/UX Designer", org: "Scholarly.sg, Singapore", note: "Website and mobile product design for Singapore’s #1 tutor marketplace." },
];
const tools = ["Figma", "Photoshop", "InDesign", "Canva", "CapCut"];
const areas = ["User research", "Interaction design", "UI & prototyping", "Information architecture", "Visual identity", "Short-form video", "Social media content"];

export default function Scrapbook() {
  return (
    <div className="collage">
      {/* Title sticker */}
      <Piece className="title-strip" rotate={-3}>
        <svg className="burst" viewBox="0 0 200 200" aria-hidden>
          <polygon fill="#ffc42e" points="100,0 116,62 176,30 136,84 200,100 136,116 176,170 116,138 100,200 84,138 24,170 64,116 0,100 64,84 24,30 84,62" />
        </svg>
        <p className="strip-label">My background</p>
        <h2 className="strip-title">
          <span className="serif">A curious path,</span>
          <span className="bubbly" aria-label={word}>
            {word.split(" ").map((w, wi) => (
              <span key={wi} className="bw" aria-hidden>
                {w.split("").map((c, i) => (
                  <span key={i} style={{ color: bubbleColors[(wi * 3 + i) % bubbleColors.length], rotate: `${((wi * 5 + i * 7) % 9) - 4}deg` }}>{c}</span>
                ))}
              </span>
            ))}
          </span>
        </h2>
      </Piece>

      {/* ID card */}
      <Piece className="id-card" rotate={1.2} delay={0.1}>
        <div className="id-photo"><img src="/images/about-portrait.webp" alt="Portrait of Linh Dao" /></div>
        <div className="id-body">
          <p className="id-name">LINH DAO</p>
          <p className="id-contact">✉ {site.email}<br />in/ linh-đào · ☎ {site.phone}</p>
          <table className="id-table">
            <thead><tr><th>Role</th><th>Study</th><th>Based in</th></tr></thead>
            <tbody>
              <tr><td>UI/UX intern</td><td>HAN UAS</td><td>Arnhem, NL</td></tr>
              <tr><th>Language</th><td>VIE · ENG</td><td><span className="avail-dot" /> Jan 2027</td></tr>
            </tbody>
          </table>
          <p className="id-note">
            Curious and intentional UI/UX and digital product designer intern (4th-year Communication student at HAN University of Applied Sciences)
            exploring the intersection of user experience, visual culture, and digital products. Experienced in translating user research, interaction
            design, and visual storytelling into intuitive, human-centered interfaces. Seeking a UI/UX or Product Design Internship starting{" "}
            <mark>January 1, 2027</mark>.
          </p>
        </div>
      </Piece>

      {/* Notebook page */}
      <Piece className="notebook" rotate={-2} delay={0.05}>
        <div className="notebook-paper" style={{ clipPath: torn }}>
          <div className="rings" aria-hidden>{Array.from({ length: 11 }).map((_, i) => <i key={i} />)}</div>
          <h3 className="tw-head">Educational<br />background</h3>
          <p className="tw-pill">HAN University of Applied Sciences</p>
          {education.map((e) => (
            <div className="tw-row" key={e.what}><span className="tw-when">{e.when}</span><span>{e.what}<small>{e.sub}</small></span></div>
          ))}
          <h3 className="tw-head" style={{ marginTop: 40 }}>Experience,<br />in practice</h3>
          {experience.map((x) => (
            <div className="tw-exp" key={x.org}>
              <p className="tw-pill small">{x.org}</p>
              <div className="tw-row"><span className="tw-when">{x.when}</span><span>{x.role}<small>{x.note}</small></span></div>
            </div>
          ))}
        </div>
        <svg className="clip" viewBox="0 0 30 90" aria-hidden><path d="M10 80V16a8 8 0 0 1 16 0v58a12 12 0 0 1-24 0V22" fill="none" stroke="#9aa3ad" strokeWidth="3.2" strokeLinecap="round" /></svg>
      </Piece>

      {/* Grid paper */}
      <Piece className="gridpaper" rotate={0.8} delay={0.15}>
        <span className="tape t1" aria-hidden />
        <h3 className="tw-head">Software expertise</h3>
        <div className="folders">
          {tools.map((t, i) => (
            <div className="folder" key={t} style={{ ["--fc" as any]: ["#7cccf5", "#ff2e93", "#493268", "#ffde59", "#111111"][i] }}>
              <span className="folder-tab" /><span className="folder-body">{t}</span>
            </div>
          ))}
        </div>
        <h3 className="tw-head" style={{ marginTop: 34 }}>Area of expertise</h3>
        <ul className="tw-list">{areas.map((a) => <li key={a}>{a}</li>)}</ul>
        <span className="tape t2" aria-hidden />
      </Piece>

      {/* Sticky note */}
      <Piece className="lens" rotate={-4} delay={0.25}>
        <span className="lens-label">Design lens</span>
        <p>I connect what people <em>need</em> with what products <em>can become.</em></p>
      </Piece>

      <p className="collage-hint">psst — you can pick these up ↗</p>
    </div>
  );
}
