import type { CSSProperties } from "react";

/**
 * SuccessCallout — accent-bordered glass strip highlighting the success
 * definition for a mandate. Accent appears on the label + left border, never
 * as the sole carrier of meaning.
 */
export default function SuccessCallout({
  label,
  body,
  accent,
}: {
  label: string;
  body: string;
  accent: string;
}) {
  return (
    <div
      className="glass"
      style={
        {
          ["--c" as string]: accent,
          padding: "clamp(22px, 3vw, 32px)",
          borderLeft: `3px solid ${accent}`,
          display: "grid",
          gap: 10,
        } as CSSProperties
      }
    >
      <p
        className="eyebrow"
        style={{ color: accent, letterSpacing: "0.16em" }}
      >
        {label}
      </p>
      <p
        style={{
          margin: 0,
          color: "var(--ink)",
          fontSize: "clamp(1.05rem, 1.6vw, 1.22rem)",
          lineHeight: 1.55,
        }}
      >
        {body}
      </p>
    </div>
  );
}
