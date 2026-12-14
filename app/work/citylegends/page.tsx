import type { Metadata } from "next";
import { Reveal, SplitHeadline } from "../../../components/Reveal";
import { CountUp } from "../../../components/Interactive";
import Gallery from "../../../components/Gallery";
import NextProject from "../../../components/NextProject";

export const metadata: Metadata = { title: "CityLegends — Designing for urban culture · Linh Dao" };

const shots = [
  { src: "/images/cl-video-cover.jpg", alt: "Video cover: Best of Dom Tomato", tag: "Video cover" },
  { src: "/images/cl-popup.jpg", alt: "In-app pop-up: Ricky Glaser challenge prizes", tag: "In-app pop-up" },
  { src: "/images/cl-challenge.jpg", alt: "In-app challenge cover", tag: "Challenge cover" },
  { src: "/images/cl-email.jpg", alt: "Email welcoming chain", tag: "Email" },
  { src: "/images/cl-yellow.jpg", alt: "CityLegends 2025 graphic", tag: "Graphic" },
  { src: "/images/cl-hebell.jpg", alt: "Hebell giveaway graphic", tag: "Campaign" },
  { src: "/images/cl-halloween.jpg", alt: "Halloween challenge poster", tag: "Campaign" },
  { src: "/images/cl-christmas.jpg", alt: "Christmas challenge poster", tag: "Campaign" },
  { src: "/images/cl-360.jpg", alt: "Aaron Cobo 360 lbs event graphic", tag: "Event" },
  { src: "/images/cl-collage.jpg", alt: "Athlete card collage", tag: "Social" },
];
// TODO: replace the view counts with your real numbers.
const reels = [
  ["cl-reel-1.jpg", "TikTok · 40K views"],
  ["cl-reel-2.jpg", "YouTube Shorts · 50K views"],
  ["cl-reel-3.jpg", "Reel · 20K views"],
  ["cl-reel-4.jpg", "TikTok · 30K views"],
];

export default function CityLegends() {
  return (
    <div className="cl">
      <section className="cs-hero cl-dark">
        <div className="wrap">
          <Reveal><p className="label" style={{ marginBottom: 16 }}>Internship</p></Reveal>
          <SplitHeadline as="h1" className="display md" lines={[<><em>CityLegends</em> – Designing for urban</>, "culture."]} />
          <Reveal><p style={{ maxWidth: "56ch", marginTop: 24 }}>Selected professional work exploring digital design, visual communication, and collaboration in a street-sports and urban-culture environment.</p></Reveal>
          <Reveal className="cl-photo" style={{ maxWidth: 620, margin: "48px auto 0" }}>
            <img src="/images/citylegends-hero.jpg" alt="Skateboarder in Amsterdam, black and white" />
            <p className="caption">Reference photography · Gabe / Unsplash</p>
          </Reveal>
        </div>
      </section>

      <section className="section" style={{ overflow: "hidden" }}>
        <div className="wrap grid-2" style={{ alignItems: "start" }}>
          <div>
            <p className="label sec-label">01 · Context</p>
            <SplitHeadline className="display md" lines={["Culture moves fast.", <em key="e">Design has to keep up.</em>]} />
          </div>
          <Reveal>
            <p>CityLegends is a Netherlands-based street-sports and urban-culture company. They are a digital platform that focus on short-form videos about street sports and cultural, competition and tournament.</p>
            <dl className="cl-dark" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, padding: 24, maxWidth: 360, fontSize: 12, marginTop: 24 }}>
              <div><dt className="label" style={{ color: "var(--orange)" }}>Role</dt><dd style={{ margin: 0 }}>Marketing &amp; Communication Intern</dd></div>
              <div><dt className="label" style={{ color: "var(--orange)" }}>Team</dt><dd style={{ margin: 0 }}>Marketing and design</dd></div>
              <div><dt className="label" style={{ color: "var(--orange)" }}>Duration</dt><dd style={{ margin: 0 }}>5 months</dd></div>
              <div><dt className="label" style={{ color: "var(--orange)" }}>Tools</dt><dd style={{ margin: 0 }}>Canva, Photoshop, Figma, CapCut</dd></div>
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="section" style={{ background: "var(--orange)", ["--accent" as any]: "var(--ink)" }}>
        <div className="wrap">
          <p className="label sec-label">02 · Communication/Marketing intern</p>
          <SplitHeadline className="display md" lines={["Clear credit.", <em key="e">Real constraints.</em>]} />
          <Reveal className="roles">
            <div><h4>Design</h4><p>Social media templates, posters and ads, newsletter layouts, in-app challenge covers, video covers, a welcome email chain and profile visuals.</p></div>
            <div><h4>Video editing</h4><p>Short-form videos for TikTok and YouTube Shorts about skateboarding, BMX, parkour and scooters, edited in CapCut with trending audio and meme formats.</p></div>
            <div><h4>Social media</h4><p>Captions and calls-to-action, hashtag and trend research, a consistent posting rhythm, and performance tracking of views, likes and engagement.</p></div>
          </Reveal>
          <div className="stats">
            <div className="stat"><div className="v"><CountUp to={54} suffix="M" /></div><div className="k">Peak views on a single edit (20K–54M range)</div></div>
            <div className="stat"><div className="v"><CountUp to={6.2} decimals={1} suffix="K" /></div><div className="k">TikTok followers · up from 1.5K</div></div>
            <div className="stat"><div className="v"><CountUp to={19.2} decimals={1} suffix="K" /></div><div className="k">YouTube followers · up from 9K</div></div>
          </div>
          <Reveal>
            <p className="label">My contribution</p>
            <ul style={{ fontSize: 16 }}>
              <li>Designed in-app campaign posters, icons, and pop-up notifications</li>
              <li>Edited short-form videos for social media using CapCut, reaching <b>20K–54M views</b> and growing followers from <b>1.5K to 6.2K</b> on TikTok and <b>9K to 19.2K</b> on YouTube</li>
              <li>Conducted rebrand research by interviewing both users and non-users of street sports, contributing insights to the company&apos;s rebranding campaign</li>
            </ul>
            <p className="label" style={{ marginTop: 32 }}>Tools</p>
            <p>Capcut, Canva, Figma, Creative Cloud</p>
          </Reveal>
        </div>
      </section>

      <section className="section cl-dark">
        <div className="wrap">
          <p className="label sec-label">03 · Evidence of work</p>
          <div style={{ display: "flex", gap: 32, alignItems: "baseline", borderTop: "1px solid rgba(255,255,255,.2)", paddingTop: 16, marginBottom: 32 }}>
            <span className="serif" style={{ color: "var(--orange)", fontSize: 32 }}>A</span>
            <div><p className="label" style={{ margin: 0 }}>Design work</p><p className="small" style={{ margin: 0, opacity: 0.6 }}>Brand-led assets adapted for different channels. Click any piece to enlarge.</p></div>
          </div>
          <Gallery shots={shots} />

          <div style={{ display: "flex", gap: 32, alignItems: "baseline", borderTop: "1px solid rgba(255,255,255,.2)", paddingTop: 16, margin: "72px 0 32px" }}>
            <span className="serif" style={{ color: "var(--orange)", fontSize: 32 }}>B</span>
            <div><p className="label" style={{ margin: 0 }}>Video editing</p><p className="small" style={{ margin: 0, opacity: 0.6 }}>Vertical edits built around motion, sound and quick hooks.</p></div>
          </div>
          <div className="reels">
            {reels.map(([src, v], i) => (
              <Reveal key={src} delay={i * 100}>
                {/* TIP: swap <img> for <video src="/videos/x.mp4" muted loop playsInline autoPlay /> to show real clips */}
                <div className="reel" data-cursor="Play">
                  <img src={`/images/${src}`} alt="Short-form video still" />
                  <span className="play" aria-hidden>▶</span>
                </div>
                <p className="views" style={{ margin: 0 }}>{v}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="label sec-label">04 · Decisions &amp; outcome</p>
          <SplitHeadline className="display md" lines={["Document what changed.", <em key="e">And why.</em>]} />
          <Reveal className="decisions" style={{ marginTop: 48 }}>
            <div><h5>Constraint</h5>CityLegends operates across marketing, community, design, and technology, with team members working across different locations. Content needed to reflect the brand&apos;s street-sports identity while remaining consistent across multiple digital channels. Internal communication was also spread across multiple platforms, making information harder to navigate.</div>
            <div><h5>Design decision</h5>I created social media content and newsletter graphics using CityLegends&apos; existing brand identity. I also designed a draft of the B2B Cultural Playbook using the new brand visual identity.</div>
            <div><h5>Feedback &amp; iteration</h5>Feedback highlighted the need to improve the engagement of social content and make newsletter visuals more informative. After receiving feedback on the B2B Cultural Playbook, I revised the draft into a more workable document.</div>
            <div><h5>Final deliverable</h5>Social media content, newsletter graphics, a new welcoming email chain design, and the B2B Cultural Playbook. The revised B2B Cultural Playbook became a document used in business communication with brands.</div>
          </Reveal>
        </div>
      </section>

      <NextProject href="/work/bo" title="bo" color="var(--pink)" label="Return to project 01" />
    </div>
  );
}
