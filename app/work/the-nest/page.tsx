import type { Metadata } from "next";
import { Reveal, SplitHeadline } from "../../../components/Reveal";
import { Tilt, Flow, CopyButton } from "../../../components/Interactive";
import NextProject from "../../../components/NextProject";

export const metadata: Metadata = { title: "The Nest — Shared living, simplified · Linh Dao" };

const ia: [string, string[]][] = [
  ["Home", ["Today's overview", "House activity"]],
  ["Tasks", ["Assigned to me", "By room", "Completed"]],
  ["Guide", ["Cleaning instructions", "Products & safety"]],
  ["House", ["People", "Schedule", "Settings"]],
];
const swatches = ["#FFDE59", "#FBF6F3", "#8D77AB", "#49326B", "#333333"];

export default function Nest() {
  return (
    <div className="nest">
      <section className="nest-hero">
        <div className="wrap nest-hero-grid">
          <div className="nest-hero-copy">
            <Reveal><p className="label" style={{ marginBottom: 14 }}>School project</p></Reveal>
            <SplitHeadline as="h1" className="display md" lines={["The Nest – Making shared living", "easier."]} />
            <Reveal><p className="lead" style={{ marginTop: 40 }}>Exploring how thoughtful information architecture and interaction design can make shared-household tasks easier to understand and manage.</p></Reveal>
            <dl className="meta-row">
              <div><dt>Focus</dt><dd>Design</dd></div>
              <div><dt>Discipline</dt><dd>Interaction &amp; UI design</dd></div>
              <div><dt>Status</dt><dd>Concept project</dd></div>
            </dl>
          </div>
          <Tilt max={5} className="nest-hero-img"><img src="/images/nest-hero.webp" alt="The Nest home screen in a purple arch: Our home. Our routine. One Nest." /></Tilt>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid-2">
          <div>
            <p className="label sec-label">01 · The problem</p>
            <SplitHeadline className="display md" lines={["Shared homes", <>need <em>shared</em></>, <em key="e">clarity.</em>]} />
          </div>
          <Reveal>
            <div className="problem-box">
              <b>Problem statement · To confirm</b>
              <p>Housemates may struggle with unclear cleaning responsibilities, inconsistent routines, or difficulty tracking completed tasks. This working hypothesis requires research validation.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section purplebg">
        <div className="wrap">
          <p className="label sec-label">02 · Information architecture</p>
          <SplitHeadline className="display md" lines={["A place for every task.", <em key="e">Every task in its place.</em>]} />
          <Reveal className="nest-logo-img"><img src="/images/nest-logo-white.webp" alt="The Nest logo — Shared living, simplified" /></Reveal>
          <div className="ia-grid">
            {ia.map(([t, items], i) => (
              <Reveal key={t} delay={i * 90}>
                <div className="flip" tabIndex={0} data-cursor="Flip">
                  <div className="flip-inner">
                    <div className="flip-face"><h4>{t.toUpperCase()}</h4>{items.map((x) => <p key={x}>{x}</p>)}</div>
                    <div className="flip-face back"><h4>{t.toUpperCase()}</h4><p>{items.length} screens</p></div>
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

          <h2 className="display sm" style={{ marginTop: 72 }}>Moodboard</h2>
          <Reveal className="moodboard">
            <div>
              <div className="mood-logos">
                <Tilt max={10}><img src="/images/nest-logo-tile-1.webp" alt="The Nest logo on lavender" /></Tilt>
                <Tilt max={10}><img src="/images/nest-logo-tile-2.webp" alt="The Nest logo on cream" /></Tilt>
              </div>
              <div className="mood-swatches">
                {swatches.map((c, i) => (
                  <CopyButton key={c} text={c} toast={`${c} copied ✓`} className={`swatch ${i % 2 ? "low" : ""}`}><span style={{ background: c }} />{c}</CopyButton>
                ))}
              </div>
            </div>
            <div>
              <div className="mood-fonts"><span style={{ fontFamily: "var(--font-nest)" }}>Modak</span><span style={{ fontFamily: "Quicksand, var(--font-sans)", fontWeight: 400 }}>Quicksand</span></div>
              <div className="mood-photos">
                {[1, 2, 3, 4].map((n) => <Tilt key={n} max={10}><img src={`/images/nest-photo-${n}.webp`} alt="Moodboard reference: real-life chore charts and shared homes" /></Tilt>)}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section yellowbg">
        <div className="wrap">
          <p className="label sec-label">04 · UI &amp; interaction</p>
          <SplitHeadline className="display md" lines={[<span key="a" style={{ color: "var(--lavender)" }}>Friendly enough for home.</span>, <em key="e" style={{ color: "var(--ink)" }}>Clear enough for action.</em>]} />
          <div className="nest-ui">
            <div className="screen-grid">
              {[1, 2, 3, 4].map((n, i) => (
                <Reveal key={n} delay={i * 100}><Tilt><img src={`/images/nest-screen-${n}.webp`} alt={["Home", "Bathroom reset guide", "Chores", "Agenda"][i] + " screen"} /></Tilt></Reveal>
              ))}
            </div>
            <div className="principles">
              {[["01 · Hierarchy", "Room, effort, ownership, and status appear in a consistent order."], ["02 · Feedback", "Completion states should make progress visible to the whole house."], ["03 · Consistency", "Repeated task patterns reduce the effort needed to understand each new instruction."]].map(([t, d], i) => (
                <Reveal key={t} delay={i * 120} className="principle"><b>{t}</b>{d}</Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section purplebg">
        <div className="wrap">
          <p className="label sec-label">05 · Reflection</p>
          <SplitHeadline className="display md" lines={["Simplifying everyday experiences begins", <>with making the next action <em>obvious.</em></>]} />
          <Reveal><p className="serif reflection-p">This concept demonstrates how information architecture, hierarchy, and consistent interaction patterns can reduce ambiguity in a familiar but often messy context.</p></Reveal>
        </div>
      </section>

      <NextProject href="/work/citylegends" title="CityLegends" color="var(--orange)" />
    </div>
  );
}
