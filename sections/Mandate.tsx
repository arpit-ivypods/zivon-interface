import { Fragment } from "react";
import Reveal from "@/components/Reveal";
import { content, ACCENTS } from "@/lib/content";

/** Highlight the mandate keywords inside a paragraph with their accent color. */
function highlight(text: string, keywords: typeof content.mandate.keywords) {
  // Build a regex of the terms, longest first so multi-word terms win.
  const terms = [...keywords].sort((a, b) => b.term.length - a.term.length);
  const pattern = new RegExp(
    `(${terms.map((k) => k.term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`,
    "g",
  );
  const parts = text.split(pattern);
  return parts.map((part, i) => {
    const match = terms.find((k) => k.term === part);
    if (match) {
      return (
        <strong
          key={i}
          style={{ color: ACCENTS[match.accent], fontWeight: 600 }}
        >
          {part}
        </strong>
      );
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}

export default function Mandate() {
  const { eyebrow, body, keywords } = content.mandate;

  return (
    <section id="mandate" className="section">
      <div className="container" style={{ maxWidth: 860 }}>
        <Reveal as="p" className="eyebrow">
          {eyebrow}
        </Reveal>
        <div style={{ display: "grid", gap: 28, marginTop: 28 }}>
          {body.map((para, i) => (
            <Reveal
              as="p"
              key={i}
              delay={i * 80}
              className="lead"
            >
              {highlight(para, keywords)}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
