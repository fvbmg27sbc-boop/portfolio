import Link from "next/link";
import type { Metadata } from "next";
import { Reveal, SplitHeadline } from "../../components/Reveal";
import Ideas from "../../components/Ideas";
import Scrapbook from "../../components/Scrapbook";
import { site } from "../../lib/site";

export const metadata: Metadata = { title: "About — Linh Dao" };


export default function About() {
  return (
    <>
      <section className="wrap about-hero" style={{ paddingBottom: 110 }}>
        <Reveal><p className="label" style={{ marginBottom: 24 }}>About · Linh Dao</p></Reveal>
        <SplitHeadline as="h1" className="display md" lines={["Curious by nature.", <em key="e">Intentional by design.</em>]} />
        <div className="about-intro">
          <Reveal className="img-box"><img src="/images/about-portrait.webp" alt="Linh Dao at a café table with an ice-cream sundae" /></Reveal>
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

      <section className="section plastic">
        <div className="wrap" style={{ position: "relative" }}>
          <Scrapbook />
        </div>
      </section>

      <section className="section">
        <div className="wrap about-cols">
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
          <Reveal delay={200} className="about-ctas">
            <a href={site.cv} className="arrow-link" target="_blank" rel="noreferrer" download>Download CV <span className="arr">↗</span></a>
            <Link href="/#work" className="arrow-link">See selected work <span className="arr">↗</span></Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
