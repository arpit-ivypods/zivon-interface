import Reveal from "@/components/Reveal";
import { content } from "@/lib/content";

export default function Close() {
  const { statement, footer } = content.close;

  return (
    <section id="close" className="section" style={{ paddingBottom: 0 }}>
      <div className="container" style={{ maxWidth: 760, textAlign: "center" }}>
        <Reveal as="p" className="lead">
          {statement}
        </Reveal>
      </div>

      <footer
        className="glass"
        style={{
          marginTop: "clamp(56px, 10vh, 110px)",
          borderRadius: 0,
          borderInline: "none",
          borderBottom: "none",
        }}
      >
        <div
          className="container"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 16,
            alignItems: "center",
            justifyContent: "space-between",
            paddingBlock: 24,
          }}
        >
          <span style={{ color: "var(--ink-muted)", fontSize: "0.9rem" }}>
            {footer}
          </span>
          <a
            href="#top"
            className="pill"
            style={{ fontSize: "0.85rem" }}
          >
            Back to top
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M18 15l-6-6-6 6"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </footer>
    </section>
  );
}
