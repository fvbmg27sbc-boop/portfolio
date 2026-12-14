import type { Metadata } from "next";
import { Reveal, SplitHeadline } from "../../../components/Reveal";
import { Tilt } from "../../../components/Interactive";
import NextProject from "../../../components/NextProject";
import Gallery from "../../../components/Gallery";

export const metadata: Metadata = { title: "bo — Social carpooling case study · Linh Dao" };

const stages = [
  ["Awareness", "Understand the practical and financial value of sharing."],
  ["Consideration", "Compare price, time, and safety in one place."],
  ["Booking", "Get trust, transparency, and control before committing."],
  ["Usage", "Feel safe, comfortable, and informed during the ride."],
  ["Loyalty", "See lasting value and a reason to share again."],
];
const quotes: [string, string][] = [
  ["“I always open ride-hailing apps to see which one is cheaper.”", "q1"],
  ["“The idea of sharing a ride with a stranger to split the cost is great, as long as we're going in the same direction.”", "q2 pink"],
  ["“I spend around €100 to almost €300 per month on transportation. That's quite expensive in the Netherlands.”", "q3"],
  ["“The biggest issue with ride-sharing is the time. Sometimes, picking up another passenger can feel a bit inconvenient and not worth the wait.”", "q4"],
  ["“If I'm sharing a ride with a stranger, I'll naturally feel more cautious.”", "q5 pink"],
  ["“If a ride-sharing service could reduce transportation costs by 40–50%, it would definitely be worth considering.”", "q6"],
];
const themes = [
  ["Affordability", "People compare prices, discounts, and alternatives before booking."],
  ["Time", "Detours and additional waiting can undermine the value of sharing."],
  ["Trust", "Verification, transparent profiles, and clear trip details may build confidence."],
  ["Personal comfort", "Users want control over companions, privacy, and social interaction."],
];
const journey: [string, string[], boolean?][] = [
  ["Goal", ["Discover value", "Choose confidently", "Book with control", "Travel comfortably", "Keep saving"]],
  ["Actions", ["See campaigns and recommendations", "Compare apps, prices, reviews, time", "Select destination, profile, ride and payment", "Meet, follow route and rate", "Review, repeat and earn"]],
  ["Touchpoints", ["Social and word of mouth", "Apps, promotions and reviews", "Search, profiles and checkout", "Driver, passengers and live map", "History and rewards"]],
  ["Pain points", ["Benefits feel unclear", "Information is fragmented", "Safety and pickup uncertainty", "Detours and social discomfort", "Value is easy to forget"]],
  ["Emotion", ["Curious ↗", "Uncertain ~", "Cautious ↓", "Reassured ↗", "Valued ↑"], true],
  ["Opportunity", ["Communicate potential savings", "Compare cost, duration and details", "Verify people and clarify pricing", "Track live, set quiet mode, access support", "Summarise savings and benefits"]],
];
const hmw = [
  "help users understand the value of ride-sharing at first contact?",
  "help users trust the people they share a ride with?",
  "reduce anxiety and improve perceived safety throughout the journey?",
  "reduce uncertainty around waiting times and detours?",
  "make ride-sharing valuable enough to use repeatedly?",
];
const ideas: [string, string, string, string[]][] = [
  ["Affordability", "#FDF9EA", "-1.5deg", ["Savings dashboard", "Student verification & discounts", "Loyalty points & rewards"]],
  ["Trust & safety", "#FFC4E1", "1.2deg", ["Identity verification", "Ratings", "SOS support", "Live route sharing"]],
  ["Time & convenience", "#D6E6FD", "-0.6deg", ["AI-assisted matching", "Flexible pickup", "Recurring bookings", "Clear arrival estimates"]],
  ["Personal comfort", "#FFFFFF", "0.8deg", ["Passenger preferences", "Relevant matching", "Quiet ride", "Shared or private choice"]],
];
const annotations = [
  ["Quick access", "The prominent destination search and separate Ride and Carpooling options help users start their journey with minimal effort."],
  ["Promotions & discovery", "Promotional banners and offer cards highlight potential savings and encourage users to explore available deals, supporting bo’s focus on affordable, convenient mobility."],
  ["Beyond transportation", "Additional services such as food, delivery, groceries, and handyman support create a central hub for everyday needs without hiding the core mobility features."],
];

export default function Bo() {
  return (
    <div className="bo">
      {/* Hero */}
      <section className="bo-hero">
        <div className="wrap">
          <Reveal><p className="label" style={{ marginBottom: 18 }}>Mobile app concept</p></Reveal>
          <SplitHeadline as="h1" className="display md bo-title" lines={["bo – Find your people. Share your ride."]} />
          <div className="bo-hero-grid">
            <div>
              <Reveal><p className="lead" style={{ marginTop: 8 }}>Designing a more affordable, transparent, and comfortable ride-sharing experience for young urban commuters.</p></Reveal>
              <dl className="meta-row">
                <div><dt>Discipline</dt><dd>UI/UX · Product design</dd></div>
                <div><dt>Audience</dt><dd>Young urban commuters</dd></div>
                <div><dt>Tools</dt><dd>Figma</dd></div>
              </dl>
            </div>
            <Tilt max={6} className="bo-hero-phones">
              <img className="ph-back" src="/images/bo-phone-ride.webp" alt="bo app screen: Choose your ride" />
              <img className="ph-front" src="/images/bo-phone-home.webp" alt="bo app screen: Home" />
            </Tilt>
          </div>
        </div>
      </section>

      {/* 01 Problem */}
      <section className="section">
        <div className="wrap">
          <p className="label sec-label">01 · The problem</p>
          <SplitHeadline className="display md" lines={["Saving money is easy to understand.", <em key="e">Trusting the ride is harder.</em>]} />
          <ol className="stages">
            {stages.map(([s, d], i) => (
              <Reveal as="li" key={s} delay={i * 70}>
                <span className="n">0{i + 1}</span><span className="serif">{s}</span><span className="small">{d}</span>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 02 Research */}
      <section className="section dark">
        <div className="wrap">
          <p className="label sec-label">02 · Qualitative research</p>
          <SplitHeadline className="display md" lines={["Listen closely.", <em key="e">Patterns emerge.</em>]} />
          <Reveal><p className="research-intro">The following statements are qualitative interview evidence supplied for this project. No sample size or statistical conclusion is implied.</p></Reveal>
          <div className="quotes">
            {quotes.map(([q, cls], i) => (
              <Reveal key={i} className={`quote ${cls}`} delay={(i % 2) * 120}>
                <Tilt max={5}><blockquote>{q}<small>Qualitative interview statement</small></blockquote></Tilt>
              </Reveal>
            ))}
          </div>
          <div className="themes">
            {themes.map(([t, d], i) => (
              <Reveal key={t} delay={i * 90}><span className="n">0{i + 1}</span><b>{t}</b><p>{d}</p></Reveal>
            ))}
          </div>
          <Reveal className="key-insight">
            <p><em>“The opportunity is not simply to make rides cheaper. It is to make shared rides feel worth choosing.”</em></p>
            <span className="label">Key insight</span>
          </Reveal>
        </div>
      </section>

      {/* 03 Persona */}
      <section className="section">
        <div className="wrap">
          <p className="label sec-label">03 · User persona</p>
          <SplitHeadline className="display md" lines={["Meet Alex.", <em key="e">Open, but cautious.</em>]} />
          <div className="persona">
            <Reveal className="persona-photo"><img src="/images/bo-persona.webp" alt="Illustrative portrait of the persona Alexander" /></Reveal>
            <Reveal delay={100} className="persona-main">
              <p className="label">Primary persona · Based on supplied research</p>
              <p className="serif persona-name">Alexander</p>
              <p className="small">24 · Junior Marketing Executive<br />Amsterdam, Netherlands</p>
              <blockquote className="persona-quote">“I want a journey that is affordable and convenient, but above all, I need to feel safe and comfortable with the person I&apos;m sharing it with.”</blockquote>
              <p className="small">Frequently travels between home, work, cafés, and social activities. Open to sharing, but cautious about strangers and personal space.</p>
            </Reveal>
            <Reveal delay={200} className="persona-lists">
              <p className="mini">Goals</p>
              <ul>{["Convenient daily transport", "Lower travel expenses", "Affordable surge alternatives", "Safety and trust", "Control over sharing"].map((x) => <li key={x}>{x}</li>)}</ul>
              <p className="mini">Pain points</p>
              <ul>{["Unpredictable prices", "Unclear arrangements", "Safety and privacy concerns", "Detours and waiting", "Uncomfortable interactions"].map((x) => <li key={x}>{x}</li>)}</ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 04 Journey */}
      <section className="section grey">
        <div className="wrap">
          <p className="label sec-label">04 · Customer journey</p>
          <SplitHeadline className="display md" lines={["One journey.", <em key="e">Five moments of truth.</em>]} />
          <Reveal><p className="research-intro" style={{ color: "var(--ink)" }}>The emotional curve is directional, not a numerical score.</p></Reveal>
          <Reveal className="hscroll">
            <table className="journey">
              <thead><tr><td />{stages.map(([s]) => <th key={s}>{s}</th>)}</tr></thead>
              <tbody>
                {journey.map(([k, cells, emo]) => (
                  <tr key={k} className={emo ? "emo" : ""}><td>{k}</td>{cells.map((c, i) => <td key={i}>{c}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      {/* 05 HMW */}
      <section className="section pinkbg">
        <div className="wrap">
          <p className="label sec-label">05 · Problem framing</p>
          <SplitHeadline className="display md" lines={[<>From insight to <em style={{ color: "#fff" }}>possibility.</em></>]} />
          <ol className="hmw">
            {hmw.map((h, i) => <Reveal as="li" key={i} delay={i * 70}><span className="n">0{i + 1}</span><span>How might we <b>{h}</b></span></Reveal>)}
          </ol>
        </div>
      </section>

      {/* 06 Ideation */}
      <section className="section">
        <div className="wrap">
          <p className="label sec-label">06 · Ideation / Crazy 8</p>
          <SplitHeadline className="display md" lines={["Quantity first.", <em key="e">Judgement later.</em>]} />
          <Reveal><p className="research-intro" style={{ color: "var(--ink)" }}>These are proposed ideas generated from the research themes, not implemented or validated features.</p></Reveal>
          <div className="idea-cards">
            {ideas.map(([t, bg, r, items], i) => (
              <Reveal key={t} delay={i * 90}>
                <div className="idea-card" style={{ background: bg, ["--r" as any]: r }}>
                  <span className="mini">Proposed ideas</span>
                  <h4>{t}</h4>
                  <ul>{items.map((x) => <li key={x}>{x}</li>)}</ul>
                  <span className="big-n">0{i + 1}</span>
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
          <Reveal className="matrix-wrap">
            <span className="axis-y">User impact · Low → High</span>
            <div className="matrix">
              <div><h5>Quick wins</h5><ul>
                <li>Require student verification by scanning the student ID card in the app, to unlock extra student discounts</li>
                <li>App holds a deposit and calculates each passenger’s fare after drop-off</li>
                <li>Membership program: earn points and receive rewards</li>
                <li>Monthly savings summary at month-end, comparing the cost of shared rides vs. riding solo</li></ul></div>
              <div><h5>Strategic bets</h5><ul>
                <li>Use AI to support ride matching</li>
                <li>Flexible pickup and drop-off points: not fixed, so passengers can be dropped at one shared point within 5 km</li>
                <li>Multiple safety features: SOS button, trip sharing with family or friends, location tracking, live route</li></ul></div>
              <div><h5>Fill-ins</h5><ul><li>School-based carpooling: groups for concert goer, HAN University, AUV, etc.</li></ul></div>
              <div><h5>Explore later</h5><ul><li>Daily ride booking: save regular pickup and drop-off addresses so customers can book a shared ride with one tap</li></ul></div>
            </div>
            <span className="axis-x">Implementation effort · Low → High</span>
          </Reveal>
        </div>
      </section>

      {/* 08 Design system */}
      <section className="section white">
        <div className="wrap">
          <p className="label sec-label">08 · Design system</p>
          <h2 className="display sm"><span className="pink-text">Logo</span> guide</h2>
          <div className="ds-cards">
            <Reveal><Tilt max={6}><div className="ds-card lockup"><span className="ds-label">Primary lockup</span><span className="bo-mark">bo</span><span className="bo-tag">Go with ease</span></div></Tilt></Reveal>
            <Reveal delay={120}><Tilt max={6}><div className="ds-card icons"><span className="ds-label">Iconography · Brand pattern</span><img src="/images/bo-icons.webp" alt="bo 3D icon set: rides, food, delivery, groceries, parcels, cleaning, shopping, pharmacy, handyman, beauty, pet care, carpooling" /></div></Tilt></Reveal>
          </div>
          <h2 className="display sm" style={{ textAlign: "right", marginTop: 48 }}><span className="pink-text">Typo</span>graphy</h2>
          <Reveal><img className="wide-img" src="/images/bo-type-spec.webp" alt="Typeface Overused Grotesk, character matrix and colour ramps (pink #FF359A, accent blue, success green, warning orange, neutrals)" /></Reveal>
          <h2 className="display sm" style={{ marginTop: 56 }}><span className="pink-text">Prototype</span> &amp; Carpool Application</h2>
        </div>
        <div className="mockups">
          {["subway", "billboard", "car"].map((m) => (
            <Reveal key={m} className="mockup"><img src={`/images/bo-mock-${m}.webp`} alt={`bo brand mockup: ${m}`} /></Reveal>
          ))}
        </div>
      </section>

      {/* 09 Sketch */}
      <section className="section white" style={{ paddingTop: 72 }}>
        <div className="wrap">
          <p className="label sec-label">09 · Sketch</p>
          <Gallery shots={[{ src: "/images/bo-sketch.webp", alt: "Low-fidelity wireframe sketches of the bo app" }]} single />
        </div>
      </section>

      {/* UI design */}
      <section className="section black">
        <div className="wrap">
          <p className="label sec-label">08 · UI design</p>
        </div>
        <Reveal className="ui-illustration"><img src="/images/bo-ui-illustration.webp" alt="Line-drawn city with a pink bo car and phone" /></Reveal>
        <div className="wrap">
          <h2 className="display md pink-text" style={{ marginTop: 24 }}>Home <em>screen</em></h2>
          <p className="ui-intro">The bo Home Screen brings everyday mobility services together in one place, helping users discover convenient and affordable ways to travel.</p>
          <div className="annotated">
            <Reveal className="annotated-phone"><Tilt max={6}><img src="/images/bo-home-screen.webp" alt="bo home screen" /></Tilt></Reveal>
            <ol className="annots">
              {annotations.map(([t, d], i) => (
                <Reveal as="li" key={t} delay={i * 120}><span className="num">{i + 1}</span><div><b>{t}</b><p>{d}</p></div></Reveal>
              ))}
            </ol>
          </div>

          <h2 className="display md" style={{ marginTop: 120, color: "#fff" }}>Search → Compare → Review</h2>
          <p className="ui-intro right">The primary flow keeps the decision simple. Supporting features appear when they are useful rather than competing for attention.</p>
          <div className="flow-phones">
            {[["search", "01 · Search", "Start with a familiar destination-first pattern."], ["compare", "02 · Compare", "Show total price and time side by side."], ["review", "03 · Review", "Re-check pickup, arrival, and support within reach."]].map(([k, t, d], i) => (
              <Reveal key={k} delay={i * 140} className={`flow-phone fp-${k}`}>
                <Tilt max={8}><img src={`/images/bo-${k}.webp`} alt={`bo ${k} screen`} /></Tilt>
                <p className="fp-title">{t}</p><p className="fp-desc">{d}</p>
              </Reveal>
            ))}
          </div>
          <h2 className="display md pink-text" style={{ marginTop: 100 }}><em>Book → Track → Arrive.</em></h2>
        </div>
        <Reveal className="book-track"><img src="/images/bo-book-track.webp" alt="Three bo screens: payment, finding a driver, and your captain is on the way" /></Reveal>
      </section>

      {/* 09 Validation */}
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap">
          <p className="label sec-label">09 · Prototype &amp; validation</p>
          <SplitHeadline className="display md" lines={["A proposal to test.", <em key="e">Not a result to claim.</em>]} />
          <div className="grid-2 validation">
            <Reveal>
              <p className="label">Test scenario</p>
              <p className="serif scenario">“A user wants to travel to a social event, compares a private ride with a shared ride, reviews passenger information, books the shared ride, and tracks the journey.”</p>
            </Reveal>
            <Reveal delay={150}>
              <p className="label">Evaluation questions</p>
              <ul className="eval">
                <li>Can users compare options without assistance?</li>
                <li>Do they understand price and arrival time?</li>
                <li>Can they find verification information?</li>
                <li>Can they choose or decline confidently?</li>
                <li>Can they locate tracking and emergency support?</li>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 10 Reflection */}
      <section className="section pinkbg">
        <div className="wrap">
          <p className="label sec-label">10 · Reflection</p>
          <SplitHeadline className="display md" lines={["A better ride - sharing experience starts", <>with giving people <em style={{ color: "#fff" }}>more control.</em></>]} />
          <div className="grid-2" style={{ marginTop: 40, alignItems: "start" }}>
            <Reveal><p className="serif tension">The design tension is not one choice, but three: affordability without sacrificing time; shared mobility without sacrificing trust; convenience without sacrificing personal comfort.</p></Reveal>
            <Reveal delay={150}>
              <p style={{ margin: "0 0 4px", fontSize: 14 }}>Proposed next steps</p>
              <ul className="next-steps">
                <li>Validate assumptions with target users.</li><li>Test the core booking flow.</li><li>Evaluate price and arrival comparisons.</li>
                <li>Investigate privacy and feasibility.</li><li>Iterate from actual feedback.</li>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <NextProject href="/work/the-nest" title="The Nest" color="var(--purple)" light />
    </div>
  );
}
