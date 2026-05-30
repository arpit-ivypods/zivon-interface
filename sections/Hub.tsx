import type { CSSProperties } from "react";
import Reveal from "@/components/Reveal";
import { content } from "@/lib/content";
import type { Mandate } from "@/lib/content";

function Icon({ id }: { id: Mandate }) {
  const common = {
    width: 28,
    height: 28,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  if (id === "zivon")
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    );
  if (id === "gtm")
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.5 2.6 2.5 15.4 0 18M12 3c-2.5 2.6-2.5 15.4 0 18" />
      </svg>
    );
  return (
    <svg {...common}>
      <path d="M9 7a4 4 0 100 8h6a4 4 0 100-8" />
      <path d="M15 17a4 4 0 100-8H9a4 4 0 100 8" opacity="0.6" />
    </svg>
  );
}

export default function Hub() {
  const { eyebrow, items } = content.hub;

  return (
    <section id="hub" className="section">
      <div className="container">
        <Reveal as="p" className="eyebrow">
          {eyebrow}
        </Reveal>

        <div className="hub-grid">
          {items.map((item, i) => (
            <Reveal key={item.id} delay={i * 90}>
              <a
                href={`#${item.id}`}
                className="card hub-card"
                style={{ ["--c" as string]: item.accent } as CSSProperties}
              >
                <span className="hub-icon" style={{ color: item.accent }}>
                  <Icon id={item.id} />
                </span>
                <h3 className="hub-title">{item.label}</h3>
                <p className="body-text" style={{ margin: 0 }}>
                  {item.teaser}
                </p>
                <span className="hub-go" aria-hidden="true">
                  Explore
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M5 12h14M13 6l6 6-6 6"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>

      <style>{`
        .hub-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
          margin-top: 36px;
        }
        .hub-card {
          display: flex;
          flex-direction: column;
          gap: 14px;
          min-height: 230px;
        }
        .hub-icon {
          width: 52px;
          height: 52px;
          display: grid;
          place-items: center;
          border-radius: 14px;
          background: color-mix(in srgb, var(--c) 14%, transparent);
          border: 1px solid color-mix(in srgb, var(--c) 30%, transparent);
        }
        .hub-title {
          font-family: var(--font-display);
          font-size: 1.22rem;
          font-weight: 600;
          letter-spacing: -0.01em;
          color: var(--ink);
          margin: 4px 0 0;
          line-height: 1.2;
        }
        .hub-go {
          margin-top: auto;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.85rem;
          color: var(--c);
          transition: gap 0.3s ease;
        }
        .hub-card:hover .hub-go { gap: 12px; }
        @media (max-width: 860px) {
          .hub-grid { grid-template-columns: 1fr; }
          .hub-card { min-height: 0; }
        }
      `}</style>
    </section>
  );
}
