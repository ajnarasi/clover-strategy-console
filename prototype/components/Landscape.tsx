"use client";

import { useState } from "react";
import { PLAYERS, CAMPS, type Player } from "@/lib/landscape";

export function Landscape() {
  const [sel, setSel] = useState<Player>(PLAYERS.find((p) => p.id === "cloveragent")!);

  // map 0–100 to chart coords with padding
  const W = 100, H = 100, pad = 8;
  const x = (v: number) => pad + (v / 100) * (W - 2 * pad);
  const y = (v: number) => H - pad - (v / 100) * (H - 2 * pad);

  return (
    <div className="land-grid" style={{ display: "grid", gridTemplateColumns: "1.3fr 0.9fr", gap: "1.6rem", alignItems: "start" }}>
      <div className="card pad-lg">
        <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem", marginBottom: "0.8rem" }}>
          <span className="eyebrow">Reach × agent-readiness</span>
          <div className="mono" style={{ display: "flex", gap: "0.8rem", fontSize: "0.6rem" }}>
            {Object.entries(CAMPS).map(([k, c]) => (
              <span key={k} style={{ color: c.tone }}>● {c.label}</span>
            ))}
          </div>
        </div>

        <div style={{ position: "relative", width: "100%", aspectRatio: "1 / 0.82" }}>
          <svg viewBox="0 0 100 100" style={{ width: "100%", height: "100%", overflow: "visible" }} role="img" aria-label="Competitive positioning: reach versus agentic readiness">
            {/* grid */}
            {[25, 50, 75].map((g) => (
              <g key={g}>
                <line x1={x(g)} y1={pad} x2={x(g)} y2={H - pad} stroke="var(--hairline)" strokeWidth="0.2" />
                <line x1={pad} y1={y(g)} x2={W - pad} y2={y(g)} stroke="var(--hairline)" strokeWidth="0.2" />
              </g>
            ))}
            {/* axes labels */}
            <text x={W / 2} y={H} textAnchor="middle" fontSize="2.6" fill="var(--text-mute)" fontFamily="var(--font-mono)">SMB / merchant reach →</text>
            <text x={1.5} y={H / 2} textAnchor="middle" fontSize="2.6" fill="var(--text-mute)" fontFamily="var(--font-mono)" transform={`rotate(-90 1.5 ${H / 2})`}>agentic readiness →</text>

            {/* arrow from Clover today -> CloverAgent */}
            {(() => {
              const a = PLAYERS.find((p) => p.id === "clover")!;
              const b = PLAYERS.find((p) => p.id === "cloveragent")!;
              return <line x1={x(a.reach)} y1={y(a.readiness)} x2={x(b.reach)} y2={y(b.readiness)} stroke="var(--green)" strokeWidth="0.5" strokeDasharray="1.4 1.2" opacity="0.7" markerEnd="url(#arrow)" />;
            })()}
            <defs>
              <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--green)" />
              </marker>
            </defs>

            {PLAYERS.map((p) => {
              const active = sel.id === p.id;
              const r = p.id === "cloveragent" || p.id === "clover" ? 2.6 : 2.1;
              return (
                <g key={p.id} style={{ cursor: "pointer" }} onClick={() => setSel(p)}>
                  <circle cx={x(p.reach)} cy={y(p.readiness)} r={active ? r + 1.2 : r} fill={p.tone} opacity={active ? 1 : 0.78} stroke={active ? "var(--text)" : "transparent"} strokeWidth="0.4" />
                  <text x={x(p.reach)} y={y(p.readiness) - r - 1.2} textAnchor="middle" fontSize="2.5" fill={active ? "var(--text)" : "var(--text-dim)"} fontFamily="var(--font-mono)" fontWeight={active ? 700 : 500}>{p.name}</text>
                </g>
              );
            })}
          </svg>
        </div>
        <p className="faint" style={{ fontSize: "var(--text-micro)", marginTop: "0.6rem" }}>Click a player. Positions are directional, for argument — not a quantified index.</p>
      </div>

      {/* detail */}
      <div className="card pad-lg" style={{ position: "sticky", top: 76 }}>
        <span className="mono" style={{ fontSize: "0.62rem", letterSpacing: "0.12em", textTransform: "uppercase", color: sel.tone }}>{CAMPS[sel.camp].label}</span>
        <h3 style={{ margin: "0.5rem 0 0" }}>{sel.name}</h3>
        <div className="mono" style={{ display: "flex", gap: "1rem", margin: "0.7rem 0 1rem", fontSize: "0.66rem", color: "var(--text-mute)" }}>
          <span>reach {sel.reach}</span><span>readiness {sel.readiness}</span>
        </div>
        <div style={{ marginBottom: "1rem" }}>
          <div className="mono" style={{ fontSize: "0.6rem", letterSpacing: "0.1em", color: "var(--teal)", marginBottom: "0.3rem" }}>SHIPPING</div>
          <p className="dim" style={{ margin: 0, fontSize: "var(--text-sm)" }}>{sel.shipping}</p>
        </div>
        <div>
          <div className="mono" style={{ fontSize: "0.6rem", letterSpacing: "0.1em", color: "var(--green-bright)", marginBottom: "0.3rem" }}>VS CLOVER</div>
          <p style={{ margin: 0, color: "var(--text)", fontSize: "var(--text-sm)" }}>{sel.vsClover}</p>
        </div>
      </div>

      <style>{`@media (max-width: 880px){ .land-grid { grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}
