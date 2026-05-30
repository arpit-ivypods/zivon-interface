import type { CSSProperties, ReactNode } from "react";
import CountUp from "@/components/CountUp";
import { ACCENTS } from "@/lib/content";

/**
 * RevenueStat — Product mandate's combined 10% revenue increment, shown as
 * 5% (Referrals) + 5% (Winback) = 10%. The 10% counts up on view; all figures
 * are real text (readable without JS). The success callout carries the same
 * meaning in prose, so nothing depends on this visual alone.
 */
function Stat({ value, label, accent }: { value: ReactNode; label: string; accent?: string }) {
  return (
    <div style={{ textAlign: "center" }}>
      <div className="numeral" style={{ fontSize: "clamp(2rem,5vw,3.2rem)" }}>
        {value}
      </div>
      <div className="eyebrow" style={{ marginTop: 8, color: accent }}>
        {label}
      </div>
    </div>
  );
}

export default function RevenueStat() {
  const accent = ACCENTS.product;
  const op: CSSProperties = {
    fontSize: "1.6rem",
    color: "var(--ink-muted)",
    fontFamily: "var(--font-display)",
  };

  return (
    <div
      className="glass"
      style={
        {
          ["--c" as string]: accent,
          marginTop: 40,
          padding: "clamp(24px, 4vw, 40px)",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "center",
          gap: "clamp(16px, 4vw, 36px)",
        } as CSSProperties
      }
    >
      <Stat value="5%" label="Referrals" />
      <span aria-hidden="true" style={op}>+</span>
      <Stat value="5%" label="Winback" />
      <span aria-hidden="true" style={op}>=</span>
      <Stat
        value={<CountUp to={10} suffix="%" />}
        label="Revenue increment"
        accent={accent}
      />
    </div>
  );
}
