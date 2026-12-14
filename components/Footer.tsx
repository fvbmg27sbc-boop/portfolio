import Link from "next/link";
import { site } from "../lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p style={{ margin: 0, maxWidth: 360 }}>{site.footerLine}</p>
        <nav>
          <Link href="/#work">Work</Link>
          <Link href="/about">About</Link>
          <Link href="/#contact">Contact</Link>
        </nav>
        <p className="copy" style={{ margin: 0 }}>© {new Date().getFullYear()} {site.name}</p>
      </div>
    </footer>
  );
}
