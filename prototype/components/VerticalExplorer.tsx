"use client";

import { useState } from "react";
import { VERTICALS, TIER_LABEL, type Vertical } from "@/lib/foundry";

const toneColor = (t: string) =>
  t === "teal" ? "var(--teal-bright)" : t === "amber" ? "var(--amber)" : t === "violet" ? "oklch(83% 0.13 285)" : t === "red" ? "oklch(80% 0.16 25)" : "var(--green-bright)";

export function VerticalExplorer() {
  const [sel, setSel] = useState<Vertical>(VERTICALS[0]);
  const accent = toneColor(sel.tone);
  const tiers = [1, 2, 3] as const;

  return (
    <div className="vx-grid" style={{ display: "grid", gridTemplateColumns: "0.85fr 1.15fr", gap: "1.4rem", alignItems: "start" }}>
      {/* list */}
      <div style={{ display: "grid", gap: "1.1rem" }}>
        {tiers.map((tier) => (
          <div key={tier}>
            <div className="mono" style={{ fontSize: "0.58rem", letterSpacing: "0.12em", color: "var(--text-mute)", marginBottom: "0.5rem", textTransform: "uppercase" }}>{TIER_LABEL[tier]}</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
              {VERTICALS.filter((v) => v.tier === tier).map((v) => {
                const active = sel.id === v.id;
                return (
                  <button key={v.id} onClick={() => setSel(v)} aria-pressed={active}
                    style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", cursor: "pointer", borderRadius: 6, padding: "0.4rem 0.6rem", border: `1px solid ${active ? toneColor(v.tone) : "var(--hairline-strong)"}`, background: active ? "oklch(22% 0.05 158 / 0.7)" : "transparent", color: active ? "var(--text)" : "var(--text-dim)" }}>
                    <span style={{ color: toneColor(v.tone) }}>{v.glyph}</span>
                    <span className="mono" style={{ fontSize: "0.68rem", fontWeight: 600 }}>{v.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* detail */}
      <div className="card pad-lg frame" style={{ position: "sticky", top: 76 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem", flexWrap: "wrap" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.7rem" }}>
            <span style={{ fontSize: "2rem", color: accent }}>{sel.glyph}</span>
            <div>
              <h3 style={{ margin: 0 }}>{sel.label}</h3>
              <span className="mono faint" style={{ fontSize: "0.62rem", letterSpacing: "0.08em" }}>{sel.archetype} · {sel.storeKind}</span>
            </div>
          </div>
          <a className="btn" href={`/store/${sel.id}`} target="_blank" rel="noopener noreferrer" style={{ flexShrink: 0 }}>Open demo store ↗</a>
        </div>

        <p className="dim" style={{ margin: "1rem 0 1.2rem", fontSize: "var(--text-sm)" }}>{sel.fitNote}</p>

        <div style={{ display: "grid", gap: "1rem" }}>
          <Req label="Store pages" tone={accent} items={sel.storePages} />
          <Req label="Fulfillment" tone={accent} text={sel.fulfillment} />
          <Req label="Payment methods" tone="var(--teal-bright)" items={sel.payments} />
          <Req label="Foundry modules" tone="var(--green-bright)" items={sel.modules} />
          <div className="grid grid-2" style={{ gap: "0.8rem" }}>
            <Req label="Clover native ✓" tone="var(--green-bright)" items={sel.cloverNative} />
            <Req label="Gaps Foundry fills" tone="var(--amber)" items={sel.cloverGaps} />
          </div>
        </div>
      </div>

      <style>{`@media (max-width: 860px){ .vx-grid { grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}

function Req({ label, tone, items, text }: { label: string; tone: string; items?: string[]; text?: string }) {
  return (
    <div>
      <div className="mono" style={{ fontSize: "0.58rem", letterSpacing: "0.12em", textTransform: "uppercase", color: tone, marginBottom: "0.35rem" }}>{label}</div>
      {text ? (
        <span style={{ fontSize: "var(--text-sm)", color: "var(--text)" }}>{text}</span>
      ) : (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
          {items!.map((it) => (
            <span key={it} className="pill" style={{ transform: "scale(0.9)", transformOrigin: "left center" }}>{it}</span>
          ))}
        </div>
      )}
    </div>
  );
}
