import type { Metadata } from "next";
import { Reveal, SplitHeadline } from "../../../components/Reveal";
import ClGallery from "../../../components/ClGallery";
import NextProject from "../../../components/NextProject";

export const metadata: Metadata = { title: "CityLegends — Designing for urban culture · Linh Dao" };

const reels = [
  ["cl-reel-1.jpg", "TikTok · 898K views"],
  ["cl-reel-2.jpg", "YouTube Shorts · 68M views"],
  ["cl-reel-3.jpg", "Reel · 400K views"],
  ["cl-reel-4.jpg", "TikTok · 488K views"],
];

export default function CityLegends() {
  return (
    <div className="cl">
      <section className="cs-hero cl-dark">
        <div className="wrap">
          <Reveal><p className="label" style={{ marginBottom: 16 }}>Internship</p></Reveal>
          <SplitHeadline as="h1" className="display md" lines={[<><em>CityLegends</em> – Designing for urban</>, "culture."]} />
          <Reveal><p style={{ maxWidth: "56ch", marginTop: 24 }}>Selected professional work exploring digital design, visual communication, and collaboration in a street-sports and urban-culture environment.</p></Reveal>
          <Reveal className="cl-hero-photo">
            <img src="/images/cl-hero.jpg" alt="Skateboarder in an Amsterdam skatepark, black and white" />
            <p className="caption">Reference photography · Gabe / Unsplash</p>
          </Reveal>
        </div>
      </section>

      <section className="section cl-context">
        <div className="wrap grid-2" style={{ alignItems: "start" }}>
          <div>
            <p className="label sec-label">01 · Context</p>
            <SplitHeadline className="display md" lines={["Culture moves fast.", <em key="e">Design has to keep up.</em>]} />
          </div>
          <Reveal>
            <p>CityLegends is a Netherlands-based street-sports and urban-culture company. They are a digital platform that focus on short-form videos about street sports and cultural, competition and tournament.</p>
            <dl className="cl-meta">
              <div><dt>Role</dt><dd>Marketing &amp; Communication Intern</dd></div>
              <div><dt>Team</dt><dd>Marketing and design</dd></div>
              <div><dt>Duration</dt><dd>5 months</dd></div>
              <div><dt>Tools</dt><dd>Canva, Photoshop, Figma, CapCut</dd></div>
            </dl>
          </Reveal>
        </div>
        <img className="cl-logo-a" src="/images/cl-logo-a.png" alt="" aria-hidden />
      </section>

      <section className="section orangebg">
        <div className="wrap">
          <p className="label sec-label">02 · Communication/Marketing intern</p>
          <SplitHeadline className="display md" lines={["Clear credit.", <em key="e">Real constraints.</em>]} />
          <Reveal className="roles">
            <div><h4>Design</h4><p>Social media templates, posters and ads, newsletter layouts, in-app challenge covers, video covers, a welcome email chain and profile visuals.</p></div>
            <div><h4>Video editing</h4><p>Short-form videos for TikTok and YouTube Shorts about skateboarding, BMX, parkour and scooters, edited in CapCut with trending audio and meme formats.</p></div>
            <div><h4>Social media</h4><p>Captions and calls-to-action, hashtag and trend research, a consistent posting rhythm, and performance tracking of views, likes and engagement.</p></div>
          </Reveal>
          <Reveal>
            <p className="label">My contribution</p>
            <ul className="contrib">
              <li>Designed in-app campaign posters, icons, and pop-up notifications</li>
              <li>Edited short-form videos for social media using CapCut, reaching <b>20K–54M views</b> and growing followers from <b>1.5K to 6.2K</b> on TikTok and <b>9K to 19.2K</b> on YouTube</li>
              <li>Conducted rebrand research by interviewing both users and non-users of street sports, contributing insights to the company&apos;s rebranding campaign</li>
            </ul>
            <p className="label" style={{ marginTop: 28 }}>Tools</p>
            <p style={{ fontSize: 18 }}>Capcut, Canva, Figma, Creative Cloud</p>
          </Reveal>
        </div>
      </section>

      <section className="section cl-dark">
        <div className="wrap">
          <p className="label sec-label">03 · Evidence of work</p>
          <div className="evidence-head"><span className="serif">A</span><div><p className="label" style={{ margin: 0 }}>Design work</p><p className="small" style={{ margin: 0, opacity: 0.6 }}>Brand-led assets adapted for different channels. Click any piece to enlarge.</p></div></div>
          <ClGallery />

          <div className="evidence-head" style={{ marginTop: 72 }}><span className="serif">B</span><div><p className="label" style={{ margin: 0 }}>Video editing</p><p className="small" style={{ margin: 0, opacity: 0.6 }}>Vertical edits built around motion, sound and quick hooks.</p></div></div>
          <div className="reels">
            {reels.map(([src, v], i) => (
              <Reveal key={src} delay={i * 100}>
                {/* TIP: swap <img> for <video src="/videos/clip.mp4" muted loop playsInline autoPlay /> to show the real clip */}
                <div className="reel" data-cursor="Play"><img src={`/images/${src}`} alt="Short-form video still" /><span className="play" aria-hidden>▶</span></div>
                <p className="views">{v}</p>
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
            <div><h5>Constraint</h5>CityLegends operates across marketing, community, design, and technology, with team members working across different locations. Content needed to reflect the brand&apos;s street-sports identity while remaining consistent across digital channels. Internal communication was also spread across multiple platforms, making information harder to navigate.</div>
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
