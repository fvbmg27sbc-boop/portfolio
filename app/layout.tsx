import type { Metadata } from "next";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource-variable/dm-sans";
import "@fontsource/dm-mono/latin-400.css";
import "@fontsource/dm-mono/latin-500.css";
import "@fontsource/archivo-black/latin-400.css";
import "@fontsource/modak/latin-400.css";
import "@fontsource/courier-prime/latin-400.css";
import "@fontsource/courier-prime/latin-700.css";
import "./globals.css";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import Cursor from "../components/Cursor";
import { site } from "../lib/site";

// Fonts are self-hosted via npm (@fontsource). To change the display serif,
// install another @fontsource package and update --font-serif in globals.css.

export const metadata: Metadata = {
  metadataBase: new URL(process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  title: `${site.name} — UI/UX & Digital Designer`,
  description:
    "Portfolio of Linh Dao, an emerging UI/UX designer exploring the intersection of user experience, visual culture and thoughtful digital products.",
  openGraph: {
    title: `${site.name} — Interfaces with feeling. Experiences with purpose.`,
    description: "Selected UI/UX work: bo, The Nest and CityLegends.",
    images: ["/images/og.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="label" style={{ position: "absolute", left: -9999 }}>
          Skip to content
        </a>
        <Cursor />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
