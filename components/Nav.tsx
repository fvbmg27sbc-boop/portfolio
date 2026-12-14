"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "../lib/site";

export default function Nav() {
  const path = usePathname();
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > last && y > 120);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isWork = path === "/" || path.startsWith("/work");
  return (
    <header className={`nav ${hidden ? "hidden" : ""}`}>
      <div className="wrap nav-inner">
        <Link href="/" className="logo" data-cursor="Home">
          LINH DAO<sup>•</sup>
        </Link>
        <nav className="nav-links" aria-label="Main">
          <Link href="/#work" className={isWork ? "active" : ""}>WORK</Link>
          <Link href="/about" className={path === "/about" ? "active" : ""}>ABOUT</Link>
          <Link href="/#contact">CONTACT</Link>
        </nav>
        <div className="status">
          <span className="dot" aria-hidden />
          <span>{site.status}</span>
        </div>
      </div>
    </header>
  );
}
