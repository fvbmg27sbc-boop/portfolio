"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "../lib/site";

const works = [
  { n: "01", title: "bo", sub: "Find your people. Share your ride.", tag: "Carpooling case study", href: "/work/bo", img: "/images/home-bo-hand.webp", bg: "#111111", fg: "#ffffff", accent: "#FF2E93" },
  { n: "02", title: "The Nest", sub: "Making shared living easier.", tag: "Interaction design", href: "/work/the-nest", img: "/images/home-nest-arch.webp", bg: "#FFDE59", fg: "#49326B", accent: "#49326B" },
  { n: "03", title: "CityLegends", sub: "Designing for urban culture.", tag: "Internship", href: "/work/citylegends", img: "/images/home-cl-photo.jpg", bg: "#FF6A13", fg: "#111111", accent: "#111111" },
];

export default function Nav() {
  const path = usePathname();
  const router = useRouter();
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > last && y > 120);
      if (Math.abs(y - last) > 4) setOpen(false);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);

  const show = () => { if (closeTimer.current) clearTimeout(closeTimer.current); setOpen(true); };
  const hide = () => { closeTimer.current = setTimeout(() => setOpen(false), 160); };
  const isWork = path === "/" || path.startsWith("/work");

  return (
    <header className={`nav ${hidden && !open ? "hidden" : ""}`} onMouseLeave={hide}>
      <div className="wrap nav-inner">
        <Link href="/" className="logo" data-cursor="Home">LINH DAO<sup>•</sup></Link>
        <nav className="nav-links" aria-label="Main">
          <Link
            href="/#work"
            className={`work-trigger ${isWork ? "active" : ""}`}
            aria-expanded={open}
            aria-haspopup="true"
            onMouseEnter={show}
            onFocus={show}
            onClick={(e) => {
              // touch screens: first tap opens the menu, second tap follows the link
              if (window.matchMedia("(hover: none)").matches && !open) { e.preventDefault(); setOpen(true); }
            }}
          >
            WORK <span className={`caret ${open ? "up" : ""}`} aria-hidden>▾</span>
          </Link>
          <Link href="/about" className={path === "/about" ? "active" : ""} onMouseEnter={hide}>ABOUT</Link>
          <Link href="/#contact" onMouseEnter={hide}>CONTACT</Link>
        </nav>
        <div className="status"><span className="dot" aria-hidden /><span>{site.status}</span></div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mega"
            onMouseEnter={show}
            onMouseLeave={hide}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="wrap mega-inner">
              <p className="label mega-label">Selected work · Pick one to explore</p>
              <div className="mega-grid">
                {works.map((w, i) => (
                  <motion.button
                    key={w.href}
                    className={`mega-card ${path === w.href ? "current" : ""}`}
                    style={{ background: w.bg, color: w.fg }}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + i * 0.07, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    onClick={() => { setOpen(false); router.push(w.href); }}
                    data-cursor="Open"
                  >
                    <span className="mega-num" style={{ color: w.accent }}>{w.n}</span>
                    <span className="mega-text">
                      <span className="mega-tag">{w.tag}</span>
                      <span className="mega-title">{w.title}</span>
                      <span className="mega-sub">{w.sub}</span>
                    </span>
                    <span className="mega-img"><img src={w.img} alt="" /></span>
                    <span className="mega-arrow" aria-hidden>↗</span>
                    {path === w.href && <span className="mega-here">You are here</span>}
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
