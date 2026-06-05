"use client";

import { useMemo, useState } from "react";
import { SANDBOX_ROUTES, SANDBOX_REGIONS, SANDBOX_TICKET_CENTS, SANDBOX_SUGGESTED, projectMix } from "@/lib/ops";

const usd = (c: number) => `$${(c / 100).toFixed(2)}`;

export function Sandbox() {
  const [region, setRegion] = useState("US");
  const [traffic, setTraffic] = useState<Record<string, number>>(
    Object.fromEntries(SANDBOX_ROUTES.map((r) => [r.id, r.defaultTraffic]))
  );
  const [suggested, setSuggested] = useState(false);
  const proj = useMemo(() => projectMix(traffic, region), [traffic, region]);
  const total = Object.values(traffic).reduce((a, b) => a + b, 0);

  const set = (id: string, v: number) => { setTraffic((t) => ({ ...t, [id]: v })); setSuggested(false); };
  const suggest = () => { setTraffic({ ...SANDBOX_SUGGESTED }); setSuggested(true); };

  const defaultNet = projectMix(Object.fromEntries(SANDBOX_ROUTES.map((r) => [r.id, r.defaultTraffic])), region).net;
  const suggestLift = (projectMix(SANDBOX_SUGGESTED, region).net - defaultNet).toFixed(2);

  return (
    <div className="sandbox-grid" style={{ display: "grid", gridTemplateColumns: "1.3fr 0.9fr", gap: "1.6rem", alignItems: "start" }}>
      {/* routing config */}
      <div className="card pad-lg">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.8rem" }}>
          <span className="eyebrow">Routing mix · {usd(SANDBOX_TICKET_CENTS)} ticket</span>
          <div role="group" aria-label="Region" style={{ display: "inline-flex", gap: 4, padding: 4, borderRadius: 8, border: "1px solid var(--hairline-strong)" }}>
            {SANDBOX_REGIONS.map((r) => (
              <button key={r} onClick={() => setRegion(r)} aria-pressed={region === r} className="mono" style={{ cursor: "pointer", border: "none", borderRadius: 5, padding: "0.3rem 0.7rem", fontSize: "0.7rem", fontWeight: 700, color: region === r ? "oklch(10% 0.01 158)" : "var(--text-dim)", background: region === r ? "linear-gradient(120deg,var(--green),var(--teal))" : "transparent" }}>{r}</button>
            ))}
          </div>
        </div>

        <div style={{ display: "grid", gap: "1.1rem", marginTop: "1.4rem" }}>
          {SANDBOX_ROUTES.map((r) => (
            <div key={r.id}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "0.4rem" }}>
                <div>
                  <strong style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-sm)" }}>{r.name}</strong>
                  <span className="mono faint" style={{ fontSize: "0.62rem", marginLeft: "0.6rem" }}>Auth {r.auth.toFixed(1)}% · Fee {r.fee.toFixed(1)}%</span>
                </div>
                <span className="mono numeral" style={{ color: "var(--green-bright)" }}>{traffic[r.id]}%</span>
              </div>
              <input type="range" min={0} max={100} step={5} value={traffic[r.id]} onChange={(e) => set(r.id, parseInt(e.target.value))}
                aria-label={`${r.name} traffic`} style={{ width: "100%", accentColor: "var(--green)" }} />
            </div>
          ))}
        </div>
        <div className="mono faint" style={{ fontSize: "0.62rem", marginTop: "0.8rem" }}>
          total traffic {total}% {total !== 100 && "· normalized to 100% for projection"}
        </div>
        <button className="btn primary" onClick={suggest} style={{ marginTop: "1.2rem" }}>✦ AI Suggest Mix</button>
        {suggested && <p className="dim" style={{ fontSize: "var(--text-sm)", margin: "0.9rem 0 0" }}>Copilot shifted traffic toward the network-token route — higher auth, fee still in band. Net conversion up ~{suggestLift} pts vs. the even split.</p>}
      </div>

      {/* projection */}
      <div className="card pad-lg frame" style={{ position: "sticky", top: 76 }}>
        <span className="eyebrow">Projected · {region}</span>
        <div role="status" aria-live="polite" style={{ display: "grid", gap: "1.1rem", marginTop: "1.2rem" }}>
          <KPI label="Projected auth" value={`${proj.auth.toFixed(2)}%`} tone="var(--green-bright)" />
          <KPI label="Avg fees" value={`${proj.fee.toFixed(2)}%`} tone="var(--amber)" />
          <KPI label="Net conversion" value={`${proj.net.toFixed(2)}%`} tone="var(--teal-bright)" />
        </div>
        <p className="faint" style={{ fontSize: "var(--text-sm)", marginTop: "1.2rem" }}>
          Drag the mix or let the copilot optimize. All routes are Clover Gateway + Clover Payment — issuer-aware, with self-healing retries on decline.
        </p>
      </div>

      <style>{`@media (max-width: 880px){ .sandbox-grid { grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}

function KPI({ label, value, tone }: { label: string; value: string; tone: string }) {
  return (
    <div>
      <div className="mono faint" style={{ fontSize: "0.6rem", letterSpacing: "0.12em", textTransform: "uppercase" }}>{label}</div>
      <div className="numeral" style={{ fontSize: "var(--text-h2)", color: tone, lineHeight: 1, marginTop: "0.3rem" }}>{value}</div>
    </div>
  );
}
