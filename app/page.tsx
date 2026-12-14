import Link from "next/link";
import { Reveal, SplitHeadline } from "../components/Reveal";
import { Orbit, Tilt, Parallax, CopyButton } from "../components/Interactive";
import { site } from "../lib/site";

const philosophy = [
  ["Listen first", "Understand people before designing interfaces. Research creates the conditions for relevant ideas."],
  ["Make it clear", "Translate complex problems into experiences people can navigate with confidence."],
  ["Give it character", "Use visual design to make useful digital products feel distinctive and memorable."],
  ["Keep learning", "Treat iteration, feedback, and accessibility as essential parts of the creative process."],
];

export default function Home() {
  return (
    <>
      {/* ─── Hero ─── */}
      <section className="hero">
        <Orbit labels style={{ right: "-2vw", top: "9vh", width: "min(500px, 62vw)", height: "min(500px, 62vw)" }} />
        <div className="wrap" style={{ position: "relative" }}>
          <Reveal><p className="label" style={{ marginBottom: 28 }}>Digital design intern · UI/UX · Art direction</p></Reveal>
          <SplitHeadline as="h1" lines={[<>Interfaces with <em>feeling.</em></>, <>Experiences with purpose.</>]} />
          <div className="hero-bottom">
            <a href="#work" className="label scroll-hint">Scroll to explore <span className="arr">↓</span></a>
            <Reveal delay={300}>
              <p style={{ margin: "0 0 24px", fontSize: 15 }}>
                I&apos;m an emerging digital designer exploring the intersection of user experience, visual culture, and thoughtful digital products.
              </p>
              <a href="#work" className="arrow-link">View selected projects <span className="arr">↗</span></a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ─── Selected work ─── */}
      <section id="work" className="wrap" style={{ padding: "24px var(--pad) 72px", scrollMarginTop: 40 }}>
        <Reveal><p className="label" style={{ marginBottom: 24 }}>Selected work · 2024/25</p></Reveal>
        <SplitHeadline className="display md" lines={["Three projects.", <em key="e">Three perspectives.</em>]} />
      </section>

      <div className="panels">
        {/* 01 — bo */}
        <section className="panel panel-bo">
          <div className="wrap grid-2 panel-grid">
            <div>
              <Parallax speed={0.06}><p className="big-num" style={{ color: "var(--pink)" }}>01</p></Parallax>
              <div className="panel-copy">
                <p className="label">Self-project · Carpooling case study</p>
                <h3><em style={{ color: "var(--pink)" }}>bo</em> – Find your people.<br />Share your ride.</h3>
                <p>Exploring how a social carpooling experience can balance affordability, convenience, trust, and personal comfort.</p>
                <div className="pills"><span className="pill">Product design</span><span className="pill">UX research</span><span className="pill">Mobile UI</span></div>
                <Link href="/work/bo" className="arrow-link" data-cursor="Open">Explore case study <span className="arr">↗</span></Link>
              </div>
            </div>
            <Link href="/work/bo" className="panel-media" data-cursor="Open" aria-label="Open the bo case study">
              <Tilt max={8}><img src="/images/home-bo-hand.webp" alt="Hand holding a phone with the bo app home screen" /></Tilt>
            </Link>
          </div>
        </section>

        {/* 02 — The Nest */}
        <section className="panel panel-nest">
          <div className="wrap grid-2 panel-grid">
            <Link href="/work/the-nest" className="panel-media arch" data-cursor="Open" aria-label="Open The Nest project">
              <img src="/images/home-nest-arch.webp" alt="The Nest app in a purple arch: Roommates without the mess" />
            </Link>
            <div style={{ color: "var(--purple)" }}>
              <Parallax speed={0.06}><p className="big-num">02</p></Parallax>
              <p className="label">School project · Interaction design</p>
              <h3>The Nest – Making shared living easier.</h3>
              <p>An everyday product concept exploring how clearer information and thoughtful interactions can simplify shared-household responsibilities.</p>
              <div className="pills"><span className="pill">UI design</span></div>
              <Link href="/work/the-nest" className="arrow-link" data-cursor="Open">Explore project <span className="arr">↗</span></Link>
            </div>
          </div>
        </section>

        {/* 03 — CityLegends */}
        <section className="panel panel-cl">
          <div className="wrap grid-2 panel-grid">
            <div>
              <Parallax speed={0.06}><p className="big-num">03</p></Parallax>
              <p className="label">Internship</p>
              <h3>CityLegends – Designing for urban culture.</h3>
              <p>Selected work from a professional experience at a street-sports and urban-culture company, exploring digital design, visual communication, and collaboration.</p>
              <div className="pills" style={{ flexDirection: "column", alignItems: "flex-start" }}>
                <span className="pill">Digital design</span><span className="pill">User research</span>
                <span className="pill">Marketing/communication intern</span><span className="pill">Short-form videos editor intern</span>
              </div>
              <Link href="/work/citylegends" className="arrow-link" data-cursor="Open">Explore <span className="arr">↗</span></Link>
            </div>
            <Link href="/work/citylegends" className="panel-media" data-cursor="Open" aria-label="Open the CityLegends project">
              <div className="cl-photo"><img src="/images/home-cl-photo.jpg" alt="Skateboarder in Amsterdam with the CityLegends logo" /></div>
              <p className="caption">Reference photography · Photo by Gabe on Unsplash</p>
            </Link>
          </div>
        </section>
      </div>

      {/* ─── Design philosophy ─── */}
      <section className="section" style={{ background: "var(--paper)", position: "relative", zIndex: 1 }}>
        <div className="wrap">
          <Reveal><p className="label" style={{ marginBottom: 24 }}>Design philosophy</p></Reveal>
          <SplitHeadline className="display sm" lines={[<>Good design isn&apos;t just what you see. <em>It&apos;s</em></>, <em key="e">what you understand, feel, and can do.</em>]} />
          <div className="philo">
            {philosophy.map(([t, d], i) => (
              <Reveal key={t} delay={i * 100}>
                <p className="n">0{i + 1}</p>
                <h4>{t}</h4>
                <p>{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── About preview ─── */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap grid-2" style={{ alignItems: "start" }}>
          <Reveal className="photo-card">
            <div className="img-box"><img src="/images/home-portrait.webp" alt="Portrait of Linh Dao" /></div>
            <p className="who">Linh Dao<span>UI/UX Design Intern</span></p>
          </Reveal>
          <div>
            <Reveal><p className="label">A little about me</p></Reveal>
            <SplitHeadline className="display md" lines={["Curious by nature.", <em key="e">Intentional by design.</em>]} />
            <Reveal>
              <p style={{ marginTop: 24, maxWidth: "46ch" }}>
                I&apos;m an emerging UI/UX designer interested in digital experiences, visual storytelling, and the relationship between people and technology.
              </p>
              <dl className="info-table">
                <div><dt>Education</dt><dd>HAN University</dd></div>
                <div><dt>Location</dt><dd>{site.location}</dd></div>
                <div><dt>Tools</dt><dd>Figma · InDesign · Adobe Photoshop · Capcut · Canva</dd></div>
                <div><dt>Interests</dt><dd>Editorial · Culture · Digital Communication</dd></div>
                <div><dt>Phone number</dt><dd>{site.phone}</dd></div>
              </dl>
              <Link href="/about" className="arrow-link">More about me <span className="arr">↗</span></Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ─── Contact ─── */}
      <section id="contact" className="section contact">
        <Orbit style={{ right: "-10vw", bottom: "-20vh", width: 520, height: 520, opacity: 0.5 }} />
        <div className="wrap" style={{ position: "relative" }}>
          <Reveal><p className="label" style={{ marginBottom: 24 }}>Let&apos;s talk</p></Reveal>
          <SplitHeadline className="display md" lines={["Have a good", <em key="e">problem to solve?</em>]} />
          <Reveal><p style={{ marginTop: 24, maxWidth: "44ch" }}>I&apos;m open to conversations about UI/UX internships, Marketing/ Communication Internships</p></Reveal>
          <div className="contact-rows">
            <CopyButton text={site.email} toast="Email copied ✓">{site.email} <span>↗</span></CopyButton>
            <a href={site.linkedin} target="_blank" rel="noreferrer">LINKEDIN <span>↗</span></a>
            <a href={site.cv} target="_blank" rel="noreferrer" download>DOWNLOAD CV <span>↗</span></a>
          </div>
        </div>
      </section>
    </>
  );
}
