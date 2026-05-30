import type { CSSProperties } from "react";
import Reveal from "@/components/Reveal";
import CountUp from "@/components/CountUp";
import { content, ACCENTS } from "@/lib/content";

export default function Targets() {
  const { eyebrow, blocks } = content.targets;

  return (
    <section id="targets" className="section">
      <div className="container">
        <Reveal as="p" className="eyebrow">
          {eyebrow}
        </Reveal>
        <Reveal delay={70}>
          <h2 className="display" style={{ marginTop: 16 }}>
            First 90 days
          </h2>
        </Reveal>

        <ol className="targets-grid">
          {blocks.map((b, i) => {
            const accent = ACCENTS[b.id];
            return (
              <Reveal as="li" key={b.id} delay={i * 90}>
                <div
                  className="card"
                  style={
                    {
                      ["--c" as string]: accent,
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      gap: 16,
                    } as CSSProperties
                  }
                >
                  <span className="eyebrow" style={{ color: accent }}>
                    {b.label}
                  </span>

                  <div className="numeral" style={{ color: "var(--ink)" }}>
                    {typeof b.numeral === "number" ? (
                      <CountUp to={b.numeral} suffix={b.suffix ?? ""} />
                    ) : (
                      <span
                        aria-hidden="true"
                        style={{
                          display: "inline-block",
                          width: 18,
                          height: 18,
                          borderRadius: 999,
                          background: accent,
                          boxShadow: `0 0 24px ${accent}`,
                        }}
                      />
                    )}
                  </div>

                  <p className="body-text" style={{ margin: 0 }}>
                    {b.body}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>

      <style>{`
        #targets .targets-grid {
          list-style: none;
          margin: 44px 0 0;
          padding: 0;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
        }
        @media (max-width: 860px) {
          #targets .targets-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
