import type { Metadata } from "next";
import { Reveal, SplitHeadline } from "../../../components/Reveal";
import { Tilt, Flow, CopyButton } from "../../../components/Interactive";
import NextProject from "../../../components/NextProject";

export const metadata: Metadata = { title: "The Nest — Shared living, simplified · Linh Dao" };

const ia = [
  ["Home", ["Today's overview", "House activity"]],
  ["Tasks", ["Assigned to me", "By room", "Completed"]],
  ["Guide", ["Cleaning instructions", "Products & safety"]],
  ["House", ["People", "Schedule", "Settings"]],
];
const swatches = ["#FFDE59", "#FBF6F3", "#8D77AB", "#493268", "#333333"];
const screens = [
  ["nest-screen-1.jpg", "Home: today's chores and house progress"],
  ["nest-screen-2.jpg", "Guide: bathroom reset with step-by-step cleaning"],
  ["nest-screen-3.jpg", "Chores: task list filtered by person"],
  ["nest-screen-4.jpg", "Agenda: weekly calendar of house events"],
];

export default function Nest() {
  return (
    <div className="nest">
      <section className="cs-hero nest-hero">
        <div className="wrap grid-2">
          <div>
            <Reveal><p className="label" style={{ marginBottom: 16 }}>School project</p></Reveal>
            <SplitHeadline as="h1" className="display md" lines={["The Nest – Making", "shared living easier."]} />
            <Reveal><p className="lead" style={{ marginTop: 28 }}>Exploring how thoughtful information architecture and interaction design can make shared-household tasks easier to understand and manage.</p></Reveal>
            <dl className="meta-row">
              <div><dt>Focus</dt><dd>Design</dd></div>
              <div><dt>Discipline</dt><dd>Interaction &amp; UI design</dd></div>
              <div><dt>Status</dt><dd>Concept project</dd></div>
            </dl>
          </div>
          <div style={{ position: "relative", display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 24 }}>
            <p className="serif" style={{ fontSize: "clamp(22px,2.4vw,34px)", lineHeight: 0.95, color: "var(--purple)", textTransform: "uppercase" }}>
              Our home.<br />Our routine.<br /><em>One Nest.</em>
            </p>
            <Tilt><img src="/images/nest-hero-phone.jpg" alt="The Nest home screen" style={{ maxWidth: 260, borderRadius: 24 }} /></Tilt>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid-2">
          <div>
            <p className="label sec-label">01 · The problem</p>
            <SplitHeadline className="display md" lines={["Shared homes", <>need <em>shared</em></>, <em key="e">clarity.</em>]} />
          </div>
          <Reveal>
            <div style={{ border: "1px solid var(--ink)", padding: 24, maxWidth: 440 }}>
              <p className="label" style={{ margin: "0 0 8px" }}>Problem statement · to confirm</p>
              <p className="mono" style={{ margin: 0, fontSize: 13 }}>Housemates may struggle with unclear cleaning responsibilities, inconsistent routines, or difficulty tracking completed tasks. This working hypothesis requires research validation.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section" style={{ background: "var(--purple)", color: "#fff", ["--accent" as any]: "var(--yellow)" }}>
        <div className="wrap">
          <p className="label sec-label">02 · Information architecture</p>
          <SplitHeadline className="display md" lines={["A place for every task.", <em key="e">Every task in its place.</em>]} />
          <Reveal style={{ marginTop: 56 }}>
            <div className="nest-logo">the<br />NEST<small style={{ fontFamily: "var(--font-sans)", WebkitTextStroke: 0, fontSize: 12, letterSpacing: "0.1em", marginTop: 12 }}>SHARED LIVING, SIMPLIFIED</small></div>
          </Reveal>
          <div className="ia-grid">
            {ia.map(([t, items], i) => (
              <Reveal key={t as string} delay={i * 100}>
                <div className="flip" tabIndex={0} data-cursor="Flip">
                  <div className="flip-inner">
                    <div className="flip-face"><h4>{(t as string).toUpperCase()}</h4><p className="small" style={{ margin: "8px 0 0", opacity: 0.7 }}>{(items as string[]).length} screens</p></div>
                    <div className="flip-face back"><p>{(items as string[]).map((x) => <span key={x} style={{ display: "block" }}>{x}</span>)}</p></div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="label sec-label">03 · Outline</p>
          <SplitHeadline className="display md" lines={[<>From “what now?” to <em>done.</em></>]} />
          <Flow steps={["Open app", "Find task", "Read guide", "Complete", "Mark done"]} bg="var(--purple)" fg="#fff" />

          <div style={{ marginTop: 96 }}><SplitHeadline className="display sm" lines={["Moodboard"]} /></div>
          <Reveal>
            <div className="grid-2" style={{ background: "#fff", padding: "clamp(24px,4vw,56px)", marginTop: 32, alignItems: "start" }}>
              <div>
                <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
                  <div className="nest-logo" style={{ background: "var(--lavender)", padding: "24px 28px", fontSize: 56 }}>the<br />NEST</div>
                  <div className="nest-logo" style={{ background: "var(--cream)", color: "var(--lavender)", padding: "24px 28px", fontSize: 56 }}>the<br />NEST</div>
                </div>
                <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginTop: 32, borderTop: "1px solid var(--line)", paddingTop: 24 }}>
                  {swatches.map((c) => (
                    <CopyButton key={c} text={c} toast={`${c} copied ✓`} className="swatch"><span style={{ background: c }} />{c}</CopyButton>
                  ))}
                </div>
              </div>
              <div>
                <div style={{ display: "flex", gap: 32, alignItems: "baseline", borderBottom: "1px solid var(--line)", paddingBottom: 12 }}>
                  <span style={{ fontFamily: "var(--font-nest)", fontSize: 40 }}>Modak</span>
                  <span style={{ fontSize: 32, fontWeight: 300 }}>Quicksand</span>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 20 }}>
                  {[1, 2, 3, 4].map((n) => <Tilt key={n} max={10}><img src={`/images/nest-mood-${n}.jpg`} alt="Moodboard reference: real-life chore charts and shared homes" style={{ width: "100%", aspectRatio: "1", objectFit: "cover" }} /></Tilt>)}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section" style={{ background: "var(--yellow)" }}>
        <div className="wrap">
          <p className="label sec-label">04 · UI &amp; interaction</p>
          <SplitHeadline className="display md" lines={[<em key="e" style={{ fontStyle: "normal", color: "var(--lavender)" }}>Friendly enough for home.</em>, <em key="f" style={{ color: "var(--ink)" }}>Clear enough for action.</em>]} />
          <div className="grid-2" style={{ marginTop: 64, alignItems: "end" }}>
            <div className="screen-grid">
              {screens.map(([src, alt], i) => (
                <Reveal key={src} delay={i * 100}><Tilt><img src={`/images/${src}`} alt={alt} /></Tilt></Reveal>
              ))}
            </div>
            <div>
              {[
                ["01 · Hierarchy", "Room, effort, ownership, and status information appear in a consistent order."],
                ["02 · Feedback", "Completion states should make progress visible to the whole house."],
                ["03 · Consistency", "Repeated task patterns reduce the effort needed to understand each new instruction."],
              ].map(([t, d], i) => (
                <Reveal key={t} delay={i * 120} className="principle"><b>{t}</b>{d}</Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--purple)", color: "#fff", ["--accent" as any]: "var(--yellow)" }}>
        <div className="wrap">
          <p className="label sec-label">05 · Reflection</p>
          <SplitHeadline className="display md" lines={["Simplifying everyday experiences begins", <>with making the next action <em>obvious.</em></>]} />
          <Reveal><p className="serif" style={{ fontSize: "clamp(20px,2vw,28px)", lineHeight: 1.2, marginTop: 24, maxWidth: "52ch" }}>This concept demonstrates how information architecture, hierarchy, and consistent interaction patterns can reduce ambiguity in a familiar but often messy context.</p></Reveal>
        </div>
      </section>

      <NextProject href="/work/citylegends" title="CityLegends" color="var(--orange)" />
    </div>
  );
}
