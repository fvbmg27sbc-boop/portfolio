import Link from "next/link";

export default function NextProject({ href, title, color, label = "Next project", light = false }: { href: string; title: string; color: string; label?: string; light?: boolean }) {
  return (
    <section className={`next-project ${light ? "light" : ""}`}>
      <div className="wrap">
        <Link href="/#work" className="label">← Back to portfolio</Link>
        <Link href={href} data-cursor="Next" style={{ textAlign: "right" }}>
          <span className="label" style={{ display: "block", marginBottom: 8 }}>{label}</span>
          <span className="big" style={{ color }}>
            {title} <span className="arr">→</span>
          </span>
        </Link>
      </div>
    </section>
  );
}
