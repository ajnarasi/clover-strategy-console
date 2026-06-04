import React from "react";

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <span className="eyebrow">{children}</span>;
}

export function Card({
  children,
  hover = false,
  className = "",
  style,
}: {
  children: React.ReactNode;
  hover?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div className={`card ${hover ? "hover" : ""} ${className}`} style={style}>
      {children}
    </div>
  );
}

type Tone = "green" | "teal" | "amber" | "red" | "violet" | "default";

export function Pill({ tone = "default", children }: { tone?: Tone; children: React.ReactNode }) {
  return <span className={`pill ${tone === "default" ? "" : tone}`}>{children}</span>;
}

export function SectionHeader({
  eyebrow,
  title,
  lead,
  align = "left",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  align?: "left" | "center";
}) {
  return (
    <div style={{ maxWidth: align === "center" ? 760 : 880, margin: align === "center" ? "0 auto" : undefined, textAlign: align }}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 style={{ marginTop: "0.9rem", marginBottom: lead ? "0.9rem" : 0 }}>{title}</h2>
      {lead && <p className="lead">{lead}</p>}
    </div>
  );
}

export function Stat({
  value,
  label,
  tone = "green",
  sub,
}: {
  value: React.ReactNode;
  label: React.ReactNode;
  tone?: Tone;
  sub?: React.ReactNode;
}) {
  const color =
    tone === "teal" ? "var(--teal-bright)" : tone === "amber" ? "var(--amber)" : tone === "red" ? "oklch(78% 0.16 25)" : tone === "violet" ? "oklch(82% 0.13 285)" : "var(--green-bright)";
  return (
    <div>
      <div className="tnum" style={{ fontFamily: "var(--font-numeral)", fontSize: "var(--text-h2)", fontWeight: 700, color, letterSpacing: "-0.01em", lineHeight: 1 }}>
        {value}
      </div>
      <div className="mono faint" style={{ fontSize: "var(--text-micro)", letterSpacing: "0.14em", textTransform: "uppercase", marginTop: "0.5rem" }}>
        {label}
      </div>
      {sub && <div className="dim" style={{ fontSize: "var(--text-sm)", marginTop: "0.35rem" }}>{sub}</div>}
    </div>
  );
}

/** Page intro block used at the top of every route. */
export function PageHead({
  n,
  eyebrow,
  title,
  lead,
}: {
  n: string;
  eyebrow: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
}) {
  return (
    <header className="wrap" style={{ paddingTop: "clamp(2.5rem, 6vw, 5rem)", paddingBottom: "1.5rem" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "0.8rem", marginBottom: "1rem" }}>
        <span className="numeral" style={{ fontSize: "var(--text-lg)", color: "var(--green-bright)", letterSpacing: "0.04em" }}>{n}</span>
        <span aria-hidden style={{ width: 28, height: 1, background: "linear-gradient(90deg, var(--green), transparent)" }} />
        <Eyebrow>{eyebrow}</Eyebrow>
      </div>
      <h1 style={{ maxWidth: 980 }}>{title}</h1>
      {lead && <p className="lead" style={{ maxWidth: 760, marginTop: "1.3rem" }}>{lead}</p>}
    </header>
  );
}
