import Link from "next/link";
import type { Metadata } from "next";
import { Reveal, SplitHeadline } from "../../components/Reveal";
import { Orbit } from "../../components/Interactive";
import Ideas from "../../components/Ideas";
import Scrapbook from "../../components/Scrapbook";
import { site } from "../../lib/site";

export const metadata: Metadata = { title: "About — Linh Dao" };

export default function About() {
  return (
    <>
      <section className="wrap about-hero" style={{ paddingBottom: 120 }}>
        <Reveal><p className="label" style={{ marginBottom: 24 }}>About · Linh Dao</p></Reveal>
        <SplitHeadline as="h1" className="display" lines={["Curious by nature.", <em key="e">Intentional by design.</em>]} />
        <div className="about-intro">
          <Reveal className="img-box"><img src="/images/portrait.jpg" alt="Linh Dao at a café table with an ice-cream sundae" /></Reveal>
          <Reveal delay={200}>
            <p className="bio">
              I&apos;m an emerging digital designer interested in the intersection of user experience, visual culture, and digital products. I enjoy
              exploring how research, interaction, and visual storytelling can turn complex problems into experiences that feel intuitive and distinctive.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section ideas">
        <div className="wrap">
          <Reveal><p className="label" style={{ marginBottom: 24 }}>How I work</p></Reveal>
          <SplitHeadline className="display md" lines={["Four ideas I", <em key="e">return to.</em>]} />
          <Ideas />
        </div>
      </section>

      <section className="section path">
        <Orbit style={{ right: "-6vw", top: "-6vw", width: 420, height: 420 }} />
        <div className="wrap" style={{ position: "relative" }}>
          <Reveal><p className="label" style={{ marginBottom: 20 }}>My background</p></Reveal>
          <SplitHeadline className="display" lines={[<><span className="caps">A curious path,</span> <em>made by hand.</em></>]} />
          <Scrapbook />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="about-cols">
            <Reveal>
              <p className="label">Interests</p>
              <ul>
                <li>UI/UX &amp; product design</li><li>Editorial digital design</li>
                <li>Interaction &amp; visual systems</li><li>User research &amp; prototyping</li>
              </ul>
            </Reveal>
            <Reveal delay={100}>
              <p className="label">Tools</p>
              <ul><li>Figma</li><li>Adobe Photoshop</li><li>InDesign</li><li>Canva</li><li>Capcut</li></ul>
            </Reveal>
            <Reveal delay={200}>
              <p className="label">Education &amp; experience</p>
              <ul>
                <li>HAN University of Applied Science<small>Bachelor of Arts in Communication · 2023–2027</small></li>
                <li>CityLegends<small>Marketing/ Communication Intern<br />09/2025 – 02/2026</small></li>
              </ul>
            </Reveal>
          </div>
          <div style={{ display: "flex", gap: 40, flexWrap: "wrap", marginTop: 72 }}>
            <Link href="/#work" className="arrow-link">See selected work <span className="arr">↗</span></Link>
            <a href={site.cv} className="arrow-link" target="_blank" rel="noreferrer">Download CV <span className="arr">↗</span></a>
          </div>
        </div>
      </section>
    </>
  );
}
