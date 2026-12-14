import type { Metadata } from "next";
import { Reveal, SplitHeadline } from "../../../components/Reveal";
import { Tilt, Flow } from "../../../components/Interactive";
import NextProject from "../../../components/NextProject";

export const metadata: Metadata = { title: "bo — Social carpooling case study · Linh Dao" };

// NOTE: Small text I couldn't read clearly in the Figma screenshots has draft copy — check it against your design.
const stages = [
  ["Awareness", "Understand the practical and financial value of sharing a ride."],
  ["Consideration", "Compare price, time and safety before committing."],
  ["Booking", "Feel in control of who you ride with, and when."],
  ["Usage", "Stay informed and comfortable during the ride itself."],
  ["Loyalty", "Find enough value to choose a shared ride again."],
];
const quotes = [
  ["“I always open ride-hailing apps to see which one is cheaper.”", "Interview · student, 21", false],
  ["“The idea of sharing a ride with a stranger to split the cost is great, as long as we’re going in the same direction.”", "Interview · young professional", true],
  ["“I spend around €100 to almost €300 per month on transportation in the Netherlands.”", "Interview · international student", false],
  ["“If ride-sharing services could reduce transportation costs by 40–50%, it would definitely be worth considering.”", "Interview · commuter", true],
  ["“The biggest issue with ride-sharing is the time. Sometimes, picking up another passenger can feel inconvenient and not worth the wait.”", "Interview · commuter", false],
  ["“If I’m sharing a ride with a stranger, I’ll naturally feel more cautious.”", "Interview · student", true],
];
const insights = [
  ["Price opens the door", "Saving money is the first reason people consider sharing."],
  ["Trust keeps it open", "Who you ride with matters as much as what you pay."],
  ["Time is the hidden cost", "Detours and waiting quickly cancel out the savings."],
  ["Control builds comfort", "People want to choose, check and change before they commit."],
];
const journeyRows = [
  ["Doing", ["Hears about carpooling from friends or ads", "Compares apps and prices", "Picks a ride and a co-rider", "Meets up and travels", "Rates the ride, books again"]],
  ["Thinking", ["“Is this really cheaper?”", "“Who will I be riding with?”", "“What if they’re late?”", "“Is this the right route?”", "“Was it worth it?”"]],
  ["Feeling", ["Curious", "Hesitant", "Cautious", "Relieved / alert", "Satisfied"]],
  ["Pain points", ["Value isn’t clear", "Too many unknowns", "Little info about co-riders", "Uncertain timing", "No reason to return"]],
  ["Opportunities", ["Show savings upfront", "Compare in one place", "Verified profiles & reviews", "Live tracking & sharing", "Rewards for regular riders"]],
];
const hmw = [
  "help users better understand the value of ride-sharing at first contact?",
  "help users trust the people they share a ride with?",
  "reduce anxiety and improve perceived safety throughout the journey?",
  "reduce uncertainty around waiting times and detours?",
  "make ride-sharing valuable enough to use repeatedly?",
];
const clusters = [
  ["Affordability", "#FFE3EF", "-2deg", ["Split-cost calculator", "Savings tracker", "Student discounts"]],
  ["Trust & safety", "#FFF", "1.5deg", ["Verified profiles", "Ride reviews", "Share-my-trip", "Women-only option"]],
  ["Time & convenience", "#FFF", "1deg", ["Route-match score", "Max-detour setting", "Live ETA"]],
  ["Personal comfort", "#FFE3EF", "-1.5deg", ["Quiet-ride preference", "Music & chat settings", "Favourite co-riders"]],
];

export default function Bo() {
  return (
    <div className="bo">
      {/* Hero */}
      <section className="cs-hero bo-hero">
        <div className="wrap grid-2">
          <div>
            <Reveal><p className="label" style={{ marginBottom: 20 }}>Self-project · Carpooling case study</p></Reveal>
            <SplitHeadline as="h1" className="display md" lines={[<><em>bo</em> – Find your people.</>, "Share your ride."]} />
            <Reveal><p className="lead" style={{ marginTop: 24 }}>Designing a more affordable, transparent and comfortable shared-ride experience for everyday city journeys.</p></Reveal>
            <dl className="meta-row">
              <div><dt>Role</dt><dd>UX/UI designer</dd></div>
              <div><dt>Type</dt><dd>Self-project</dd></div>
              <div><dt>Focus</dt><dd>Research · Product · Mobile UI</dd></div>
            </dl>
          </div>
          <div className="phone-stage"><Tilt><img src="/images/bo-phone.jpg" alt="bo app home screen" /></Tilt></div>
        </div>
      </section>

      {/* 01 Problem */}
      <section className="section">
        <div className="wrap">
          <p className="label sec-label">01 · The problem</p>
          <SplitHeadline className="display md" lines={["Saving money is easy to understand.", <em key="e">Trusting the ride is harder.</em>]} />
          <ol className="stages" style={{ listStyle: "none", padding: 0, marginTop: 56 }}>
            {stages.map(([s, d], i) => (
              <Reveal as="li" key={s} delay={i * 80}>
                <span className="mono" style={{ color: "var(--pink)" }}>0{i + 1}</span>
                <span className="serif">{s}</span>
                <span className="small">{d}</span>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 02 Research */}
      <section className="section" style={{ background: "var(--ink)", color: "#fff" }}>
        <div className="wrap">
          <p className="label sec-label">02 · Qualitative research</p>
          <div className="grid-2" style={{ alignItems: "end" }}>
            <SplitHeadline className="display md" lines={["Listen closely.", <em key="e">Patterns emerge.</em>]} />
            <Reveal><p className="small" style={{ maxWidth: "48ch" }}>The following interviews are qualitative notes that informed the project’s direction. They capture how people talk about cost, time and trust when sharing a ride.</p></Reveal>
          </div>
          <div className="card-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", marginTop: 56 }}>
            {quotes.map(([q, who, pink], i) => (
              <Reveal key={i} delay={(i % 3) * 120}>
                <Tilt max={8}><blockquote className={`quote-card ${pink ? "pink" : ""}`} style={{ margin: 0 }}>{q}<small>{who}</small></blockquote></Tilt>
              </Reveal>
            ))}
          </div>
          <div className="card-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", marginTop: 64 }}>
            {insights.map(([t, d], i) => (
              <Reveal key={t} delay={i * 100} className="insight">
                <span className="n">0{i + 1}</span>
                <p style={{ margin: "8px 0 0" }}><b>{t}.</b> {d}</p>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <p className="display sm" style={{ color: "var(--pink)", marginTop: 96, maxWidth: "20ch" }}>
              <em style={{ color: "var(--pink)" }}>“The opportunity is not simply to make rides cheaper. It is to make shared rides feel worth choosing.”</em>
            </p>
            <p className="label" style={{ marginTop: 16 }}>Key insight</p>
          </Reveal>
        </div>
      </section>

      {/* 03 Persona */}
      <section className="section">
        <div className="wrap">
          <p className="label sec-label">03 · User persona</p>
          <SplitHeadline className="display md" lines={["Meet Alex.", <em key="e">Open, but cautious.</em>]} />
          <Reveal>
            <div className="grid-2" style={{ marginTop: 56, alignItems: "start", gridTemplateColumns: "auto 1fr 1fr" }}>
              <div style={{ width: 160, height: 200, background: "var(--pink)", display: "grid", placeItems: "center", fontFamily: "var(--font-serif)", fontSize: 90, color: "#fff" }} aria-hidden>A</div>
              <div>
                <p className="serif" style={{ fontSize: 40, margin: 0 }}>Alexander</p>
                <p className="small" style={{ margin: "4px 0 20px" }}>24 · Junior marketing executive · Amsterdam</p>
                <p className="serif" style={{ fontSize: 24, lineHeight: 1.2, fontStyle: "italic" }}>“I want a journey that is affordable and convenient, but above all, I need to feel safe and comfortable with the person I’m sharing it with.”</p>
              </div>
              <div className="small">
                <p><b>Goals</b><br />Lower monthly travel costs · Predictable travel times · Meet like-minded people</p>
                <p><b>Frustrations</b><br />Unknown co-riders · Unclear pick-up times · Detours that eat into savings</p>
                <p><b>Behaviour</b><br />Frequently travels between cities. Opens several apps to compare before booking.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 04 Journey */}
      <section className="section" style={{ background: "#efede8" }}>
        <div className="wrap">
          <p className="label sec-label">04 · Customer journey</p>
          <SplitHeadline className="display md" lines={["One journey.", <em key="e">Five moments of truth.</em>]} />
          <Reveal className="hscroll" style={{ marginTop: 56 }}>
            <table className="journey">
              <thead><tr><td /> {stages.map(([s]) => <th key={s}>{s}</th>)}</tr></thead>
              <tbody>
                {journeyRows.map(([k, cells]) => (
                  <tr key={k as string}><td>{k as string}</td>{(cells as string[]).map((c, i) => <td key={i}>{c}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      {/* 05 HMW */}
      <section className="section" style={{ background: "var(--pink)" }}>
        <div className="wrap">
          <p className="label sec-label">05 · Problem framing</p>
          <SplitHeadline className="display md" lines={[<>From insight to <em style={{ color: "#fff" }}>possibility.</em></>]} />
          <ol className="hmw" style={{ listStyle: "none", padding: 0, marginTop: 48 }}>
            {hmw.map((h, i) => <Reveal as="li" key={i} delay={i * 80}><b>How might we</b> {h}</Reveal>)}
          </ol>
        </div>
      </section>

      {/* 06 Ideation */}
      <section className="section">
        <div className="wrap">
          <p className="label sec-label">06 · Ideation / Crazy 8</p>
          <SplitHeadline className="display md" lines={["Quantity first.", <em key="e">Judgement later.</em>]} />
          <div className="card-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", marginTop: 56, gap: 28 }}>
            {clusters.map(([t, bg, r, items]) => (
              <Reveal key={t as string}>
                <div className="cluster" style={{ background: bg as string, ["--r" as any]: r, border: "1px solid var(--line)" }}>
                  <h4>{t as string}</h4>
                  <ul>{(items as string[]).map((x) => <li key={x}>{x}</li>)}</ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 07 Prioritisation */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="label sec-label">07 · Prioritisation</p>
          <SplitHeadline className="display md" lines={["Focus on what matters.", <em key="e">Then validate.</em>]} />
          <Reveal className="moscow" style={{ marginTop: 48 }}>
            <div><h5>Must have</h5>Clear price split · Verified profiles · Live trip tracking · Pick-up time & detour info</div>
            <div><h5>Should have</h5>Reviews & ratings · Ride preferences · Share-my-trip with a friend</div>
            <div><h5>Could have</h5>Savings tracker · Favourite co-riders · Rewards for regular riders</div>
            <div><h5>Won’t have (now)</h5>In-app chat with strangers before booking · Social feed</div>
          </Reveal>
        </div>
      </section>

      {/* 08 Visual design */}
      <section className="section" style={{ background: "#efede8" }}>
        <div className="wrap grid-2" style={{ alignItems: "start" }}>
          <div>
            <p className="label sec-label">08 · Visual design</p>
            <SplitHeadline className="display md" lines={["Logo guide"]} />
            <Reveal style={{ display: "flex", gap: 24, marginTop: 40, alignItems: "center", flexWrap: "wrap" }}>
              <div className="bo-logo">bo</div>
              <div className="bo-logo" style={{ background: "var(--ink)" }}>bo</div>
              <p className="serif" style={{ fontSize: 28, color: "var(--pink)", fontStyle: "italic" }}>bo with ease</p>
            </Reveal>
          </div>
          <div>
            <SplitHeadline className="display md" lines={[<em key="e" style={{ color: "var(--pink)" }}>Typography</em>]} />
            <Reveal style={{ display: "flex", gap: 32, marginTop: 40, alignItems: "end", flexWrap: "wrap" }}>
              <span style={{ fontSize: 120, lineHeight: 0.8, fontWeight: 600 }}>Aa</span>
              <div className="small">Bold, modern, powerful.<br />Used for headings and buttons.</div>
              <div style={{ display: "flex", gap: 10 }}>
                {["#FF2E93", "#111111", "#FFFFFF", "#FFD1E6"].map((c) => <span key={c} title={c} style={{ width: 48, height: 48, borderRadius: "50%", background: c, border: "1px solid var(--line)" }} />)}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 09 UI */}
      <section className="section" style={{ background: "var(--ink)", color: "#fff" }}>
        <div className="wrap">
          <p className="label sec-label">09 · UI design</p>
          <div className="grid-2">
            <div className="phone-stage"><Tilt><img src="/images/bo-phone.jpg" alt="bo home screen" /></Tilt></div>
            <div>
              <SplitHeadline className="display md" lines={[<em key="e">Home screen</em>]} />
              <Reveal style={{ marginTop: 32 }}>
                <div className="annot"><b>Quick access</b>Ride and carpooling sit side by side, so comparing them is the first thing you can do.</div>
                <div className="annot"><b>Promotions & discovery</b>Deals and savings are visible early, making the financial value clear at first contact.</div>
                <div className="annot"><b>Beyond transportation</b>Food, delivery and other services turn the app into an everyday tool, encouraging return visits.</div>
              </Reveal>
            </div>
          </div>
          <div style={{ marginTop: 120 }}>
            <SplitHeadline className="display sm" lines={["Search → Compare → Review →", <em key="e">Book → Track → Arrive.</em>]} />
            <Flow steps={["Search", "Compare", "Review", "Book", "Track", "Arrive"]} bg="var(--pink)" fg="var(--ink)" />
          </div>
        </div>
      </section>

      {/* 10 Validation */}
      <section className="section">
        <div className="wrap">
          <p className="label sec-label">10 · Prototype & validation</p>
          <SplitHeadline className="display md" lines={["A proposal to test.", <em key="e">Not a result to claim.</em>]} />
          <div className="grid-2" style={{ marginTop: 56, alignItems: "start" }}>
            <Reveal>
              <p className="label">Test scenario</p>
              <p className="serif" style={{ fontSize: 30, lineHeight: 1.1 }}>“A user wants to travel to a local event, compare a private ride with a shared ride, review passenger information, book the shared ride, and track the journey.”</p>
            </Reveal>
            <Reveal delay={150}>
              <p className="label">Evaluation questions</p>
              <ul className="small" style={{ paddingLeft: 18 }}>
                <li>Do users understand the price difference between private and shared rides?</li>
                <li>Does passenger information make them feel safer about sharing?</li>
                <li>Can they complete a booking without help?</li>
                <li>Does live tracking reduce uncertainty about timing?</li>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 11 Reflection */}
      <section className="section" style={{ background: "var(--pink)" }}>
        <div className="wrap">
          <p className="label sec-label">11 · Reflection</p>
          <SplitHeadline className="display md" lines={["A better ride-sharing experience starts", <em key="e" style={{ color: "#fff" }}>with giving people more control.</em>]} />
          <Reveal><p className="lead" style={{ marginTop: 32 }}>The design process is not over here. The next step is testing these ideas with real riders to learn which features actually move people from curious to confident.</p></Reveal>
        </div>
      </section>

      <NextProject href="/work/the-nest" title="The Nest" color="var(--yellow)" />
    </div>
  );
}
