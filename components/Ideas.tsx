"use client";
import { useState } from "react";

const ideas = [
  ["Research before assumptions.", "I start by listening — interviews, observation and desk research — so the design answers real needs, not my guesses."],
  ["Clarity before complexity.", "If a screen needs explaining, it isn't finished. I simplify structure and hierarchy before adding anything new."],
  ["Visual expression with purpose.", "Colour, type and motion should give a product character and help people understand it — never just decorate."],
  ["Improve through feedback.", "I share early and often. Critique and testing are where the best version of an idea usually comes from."],
];

export default function Ideas() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div style={{ marginTop: 64 }}>
      {ideas.map(([title, body], i) => (
        <div key={title} className={`idea ${open === i ? "open" : ""}`}>
          <button aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)} data-cursor={open === i ? "Close" : "Open"}>
            <span className="n">0{i + 1}</span>
            <span className="t">{title}</span>
            <span className="plus" aria-hidden>+</span>
          </button>
          <div className="body">
            <div><p>{body}</p></div>
          </div>
        </div>
      ))}
    </div>
  );
}
