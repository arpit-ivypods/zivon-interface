import type { CSSProperties } from "react";

/**
 * FeatureCard — glass card with an accent identity (--c), a bold lead-in
 * (title) and body copy. Decorative index marker reinforces order/identity
 * without relying on color alone.
 */
export default function FeatureCard({
  title,
  body,
  accent,
  index,
}: {
  title: string;
  body: string;
  accent: string;
  index?: number;
}) {
  return (
    <article className="card" style={{ ["--c" as string]: accent } as CSSProperties}>
      {typeof index === "number" && (
        <span
          aria-hidden="true"
          style={{
            display: "block",
            fontFamily: "var(--font-display)",
            fontSize: "0.85rem",
            fontWeight: 600,
            letterSpacing: "0.04em",
            color: accent,
            marginBottom: 14,
          }}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
      )}
      <h3
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "1.18rem",
          fontWeight: 600,
          letterSpacing: "-0.01em",
          color: "var(--ink)",
          margin: "0 0 8px",
        }}
      >
        {title}
      </h3>
      <p className="body-text" style={{ margin: 0 }}>
        {body}
      </p>
    </article>
  );
}
