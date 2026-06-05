"use client";

import { useMemo, useState } from "react";
import { CRITERIA, LAYERS, POSTURE_LABEL, bestPosture, type Criterion, type Posture } from "@/lib/scoring";

const POSTURE_TONE: Record<Posture, string> = {
  build: "var(--green-bright)",
  adopt: "var(--teal-bright)",
  partner: "var(--violet-bright)",
};

export function ScoringModel() {
  const [criteria, setCriteria] = useState<Criterion[]>(CRITERIA);

  const setWeight = (id: string, w: number) =>
    setCriteria((cs) => cs.map((c) => (c.id === id ? { ...c, weight: w } : c)));

  const ranked = useMemo(() => LAYERS.map((l) => ({ layer: l, ranking: bestPosture(l, criteria) })), [criteria]);

  return (
    <div className="score-grid" style={{ display: "grid", gridTemplateColumns: "0.85fr 1.15fr", gap: "1.6rem", alignItems: "start" }}>
      {/* weights */}
      <div className="card pad-lg" style={{ display: "grid", gap: "1.2rem", position: "sticky", top: 76 }}>
        <span className="eyebrow">Criteria weights — drag to re-rank</span>
        {criteria.map((c) => (
          <div key={c.id}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <label htmlFor={`w-${c.id}`} style={{ fontSize: "var(--text-sm)", color: "var(--text)" }}>{c.name}</label>
              <span className="mono tnum" style={{ color: "var(--green-bright)", fontWeight: 700 }}>{c.weight}</span>
            </div>
            <p className="faint" style={{ margin: "0.15rem 0 0.45rem", fontSize: "var(--text-micro)" }}>{c.hint}</p>
            <input id={`w-${c.id}`} type="range" min={1} max={5} step={1} value={c.weight} onChange={(e) => setWeight(c.id, parseInt(e.target.value))} style={{ width: "100%", accentColor: "var(--green)" }} />
          </div>
        ))}
      </div>

      {/* layers */}
      <div style={{ display: "grid", gap: "1rem" }}>
        {ranked.map(({ layer, ranking }) => {
          const top = ranking[0];
          const matchesRecommended = top.posture === layer.recommended;
          return (
            <div key={layer.id} className="card pad-lg">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem", flexWrap: "wrap" }}>
                <div>
                  <h3 style={{ margin: 0, fontSize: "var(--text-lg)" }}>{layer.name}</h3>
                  <p className="faint" style={{ margin: "0.3rem 0 0", fontSize: "var(--text-sm)" }}>{layer.detail}</p>
                </div>
                <span className="pill" style={{ color: POSTURE_TONE[top.posture], borderColor: "var(--hairline-strong)" }}>
                  ▸ {POSTURE_LABEL[top.posture]} · {top.pct}%
                </span>
              </div>

              {/* posture bars */}
              <div style={{ display: "grid", gap: "0.45rem", marginTop: "1rem" }}>
                {ranking.map((r) => (
                  <div key={r.posture} style={{ display: "flex", alignItems: "center", gap: "0.7rem" }}>
                    <span className="mono" style={{ width: 110, fontSize: "0.66rem", color: r.posture === top.posture ? POSTURE_TONE[r.posture] : "var(--text-mute)" }}>{POSTURE_LABEL[r.posture]}</span>
                    <div style={{ flex: 1, height: 8, borderRadius: 4, background: "var(--bg-deep)", overflow: "hidden" }}>
                      <div style={{ width: `${r.pct}%`, height: "100%", background: r.posture === top.posture ? POSTURE_TONE[r.posture] : "var(--text-mute)", opacity: r.posture === top.posture ? 1 : 0.4, transition: "width 300ms var(--ease)" }} />
                    </div>
                    <span className="mono tnum faint" style={{ width: 34, textAlign: "right", fontSize: "0.66rem" }}>{r.pct}%</span>
                  </div>
                ))}
              </div>

              <p className="dim" style={{ margin: "0.9rem 0 0", fontSize: "var(--text-sm)" }}>
                <span className="mono" style={{ color: "var(--teal)", fontSize: "0.66rem" }}>RAIL</span> {layer.rail}
              </p>
              <p style={{ margin: "0.5rem 0 0", fontSize: "var(--text-sm)", color: "var(--text)" }}>{layer.rationale}</p>
              {!matchesRecommended && (
                <p className="mono" style={{ margin: "0.5rem 0 0", fontSize: "0.66rem", color: "var(--amber)" }}>
                  ⚠ your weights now favor &ldquo;{POSTURE_LABEL[top.posture]}&rdquo; over the briefed &ldquo;{POSTURE_LABEL[layer.recommended]}&rdquo;.
                </p>
              )}
            </div>
          );
        })}
      </div>

      <style>{`@media (max-width: 880px){ .score-grid { grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}
