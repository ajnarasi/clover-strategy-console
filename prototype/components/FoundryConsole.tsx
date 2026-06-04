"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  VERTICALS, TIER_LABEL, type Vertical, type ExistingPlatform,
  buildFoundryLog, buildResult, agentsForVertical,
} from "@/lib/foundry";

const toneColor = (t: string) =>
  t === "teal" ? "var(--teal-bright)" : t === "amber" ? "var(--amber)" : t === "violet" ? "oklch(83% 0.13 285)" : t === "red" ? "oklch(80% 0.16 25)" : "var(--green-bright)";

const lineColor = (kind?: string) =>
  kind === "cmd" ? "var(--green-bright)" : kind === "ok" ? "var(--green-bright)" : kind === "warn" ? "var(--amber)" : "var(--text-dim)";

const usd = (c: number) => `$${(c / 100).toFixed(2)}`;

export function FoundryConsole() {
  const [vId, setVId] = useState<string>("restaurant");
  const [existing, setExisting] = useState<ExistingPlatform>("none");
  const vertical = useMemo(() => VERTICALS.find((v) => v.id === vId)!, [vId]);
  const crew = useMemo(() => agentsForVertical(vertical, existing), [vertical, existing]);
  const log = useMemo(() => buildFoundryLog(vertical, existing), [vertical, existing]);
  const result = useMemo(() => buildResult(vertical, existing), [vertical, existing]);

  const [shown, setShown] = useState(0);
  const [running, setRunning] = useState(false);
  const [activeAgent, setActiveAgent] = useState<string | null>(null);
  const [doneAgents, setDoneAgents] = useState<Set<string>>(new Set());
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const termRef = useRef<HTMLDivElement | null>(null);

  const clear = () => { timers.current.forEach((t) => clearTimeout(t)); timers.current = []; };
  useEffect(() => () => clear(), []);
  useEffect(() => { clear(); setShown(0); setRunning(false); setActiveAgent(null); setDoneAgents(new Set()); }, [vId, existing]);

  const done = shown >= log.length && shown > 0;

  const run = () => {
    clear();
    setShown(0); setActiveAgent(null); setDoneAgents(new Set()); setRunning(true);
    const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let delay = 0;
    log.forEach((ln, i) => {
      delay += reduce ? 55 : Math.max(240, Math.min(640, ln.ms + 260));
      timers.current.push(setTimeout(() => {
        setShown(i + 1);
        setActiveAgent(ln.agent);
        setDoneAgents((prev) => { const next = new Set(prev); if (i > 0) next.add(log[i - 1].agent); return next; });
        const el = termRef.current;
        if (el) el.scrollTo({ top: el.scrollHeight, behavior: reduce ? "auto" : "smooth" });
        if (i === log.length - 1) { setDoneAgents((prev) => new Set(prev).add(ln.agent)); setActiveAgent(null); setRunning(false); }
      }, delay));
    });
  };

  const tiers = [1, 2, 3] as const;

  return (
    <div>
      {/* picker — grouped by tier */}
      <div className="card" style={{ padding: "1.2rem 1.4rem" }}>
        <span className="eyebrow">clover init — pick a vertical (13)</span>
        {tiers.map((tier) => (
          <div key={tier} style={{ marginTop: "1rem" }}>
            <div className="mono" style={{ fontSize: "0.58rem", letterSpacing: "0.12em", color: "var(--text-mute)", marginBottom: "0.5rem" }}>{TIER_LABEL[tier].toUpperCase()}</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {VERTICALS.filter((v) => v.tier === tier).map((v) => {
                const sel = v.id === vId;
                return (
                  <button
                    key={v.id}
                    onClick={() => setVId(v.id)}
                    disabled={running}
                    aria-pressed={sel}
                    style={{
                      display: "inline-flex", alignItems: "center", gap: "0.45rem",
                      cursor: running ? "not-allowed" : "pointer",
                      background: sel ? "oklch(22% 0.05 158 / 0.8)" : "transparent",
                      border: `1px solid ${sel ? toneColor(v.tone) : "var(--hairline-strong)"}`,
                      borderRadius: 6, padding: "0.45rem 0.7rem", color: sel ? "var(--text)" : "var(--text-dim)",
                      transition: "border-color 150ms, background 150ms",
                    }}
                  >
                    <span style={{ color: toneColor(v.tone) }}>{v.glyph}</span>
                    <span className="mono" style={{ fontSize: "0.72rem", fontWeight: 600 }}>{v.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        <div style={{ display: "flex", gap: "1rem", alignItems: "center", flexWrap: "wrap", marginTop: "1.3rem", borderTop: "1px solid var(--hairline)", paddingTop: "1.1rem" }}>
          <label className="mono" style={{ fontSize: "var(--text-micro)", letterSpacing: "0.1em", color: "var(--text-dim)", display: "flex", flexDirection: "column", gap: 6 }}>
            EXISTING STORE TO BRIDGE
            <select value={existing} onChange={(e) => setExisting(e.target.value as ExistingPlatform)} disabled={running} style={selStyle}>
              <option value="none">None — start fresh</option>
              <option value="shopify">Shopify (bridge)</option>
              <option value="woocommerce">WooCommerce (bridge)</option>
            </select>
          </label>
          <button className="btn primary" onClick={run} disabled={running} style={{ marginLeft: "auto" }}>
            {running ? "Running…" : done ? "▶ Run again" : "▶ Run clover init"}
          </button>
          <span className="mono" aria-live="polite" style={{ fontSize: "var(--text-micro)", color: running ? "var(--green-bright)" : "var(--text-mute)", letterSpacing: "0.12em" }}>
            {running ? "● BUILDING" : done ? "● STORE READY" : "○ IDLE"}
          </span>
        </div>
      </div>

      <p className="dim" style={{ fontSize: "var(--text-sm)", margin: "0.8rem 0 1.4rem" }}>
        <strong style={{ color: "var(--text)" }}>{vertical.sample.name}</strong> — {vertical.fitNote} Deterministic simulation; no live keys.
      </p>

      {/* terminal + crew */}
      <div className="foundry-grid" style={{ display: "grid", gridTemplateColumns: "1.4fr 0.85fr", gap: "1rem", alignItems: "start" }}>
        <div className="card" style={{ padding: 0, overflow: "hidden" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.6rem 0.9rem", borderBottom: "1px solid var(--hairline)", background: "var(--bg-deep)" }}>
            <span style={{ width: 10, height: 10, borderRadius: "50%", background: "var(--red)" }} />
            <span style={{ width: 10, height: 10, borderRadius: "50%", background: "var(--amber)" }} />
            <span style={{ width: 10, height: 10, borderRadius: "50%", background: "var(--green)" }} />
            <span className="mono faint" style={{ fontSize: "0.62rem", marginLeft: "0.5rem", letterSpacing: "0.08em" }}>foundry — clover integration agent</span>
          </div>
          <div ref={termRef} aria-live="polite" style={{ padding: "1rem 1.1rem", fontFamily: "var(--font-mono)", fontSize: "0.72rem", lineHeight: 1.75, minHeight: 320, maxHeight: 420, overflowY: "auto", background: "oklch(9% 0.016 158)" }}>
            {shown === 0 && <span className="faint">Pick a vertical and press “Run clover init” to stand up a full online store on Clover…</span>}
            {log.slice(0, shown).map((ln, i) => (
              <div key={i} style={{ display: "flex", gap: "0.6rem", marginBottom: "0.15rem" }}>
                {ln.kind !== "cmd" && (
                  <span style={{ color: toneColor(ln.tone), flexShrink: 0, minWidth: 96, fontSize: "0.62rem", textTransform: "uppercase", letterSpacing: "0.02em", paddingTop: 1 }}>{ln.agent}</span>
                )}
                <span style={{ color: lineColor(ln.kind), fontWeight: ln.kind === "cmd" ? 700 : 400, wordBreak: "break-word" }}>
                  {ln.kind === "ok" ? "✓ " : ln.kind === "warn" ? "▲ " : ""}{ln.text}
                </span>
              </div>
            ))}
            {running && <span style={{ color: "var(--green-bright)" }}>▋</span>}
          </div>
        </div>

        <div className="card" style={{ padding: "1.1rem" }}>
          <span className="eyebrow">Agent crew</span>
          <div style={{ display: "grid", gap: "0.45rem", marginTop: "1rem" }}>
            {crew.map((a) => {
              const isActive = activeAgent === a.name;
              const isDone = doneAgents.has(a.name);
              return (
                <div key={a.id} style={{ display: "flex", gap: "0.6rem", alignItems: "center", opacity: isActive || isDone ? 1 : 0.42, transition: "opacity 200ms" }}>
                  <span aria-hidden style={{ width: 14, height: 14, borderRadius: "50%", flexShrink: 0, display: "grid", placeItems: "center", fontSize: "0.55rem", background: isActive ? "linear-gradient(135deg, var(--green), var(--teal))" : isDone ? "var(--green-dim)" : "var(--raised)", color: "oklch(13% 0.02 158)", boxShadow: isActive ? "0 0 10px -1px var(--teal)" : "none" }}>
                    {isDone ? "✓" : ""}
                  </span>
                  <div className="mono" style={{ fontSize: "0.68rem", fontWeight: 600, color: isActive ? toneColor(a.tone) : "var(--text)" }}>{a.name}</div>
                  {isActive && <span className="mono" style={{ marginLeft: "auto", fontSize: "0.55rem", color: "var(--green-bright)" }}>RUN</span>}
                </div>
              );
            })}
          </div>
          <p className="faint mono" style={{ fontSize: "0.58rem", marginTop: "1rem", letterSpacing: "0.04em" }}>
            Dynamic DAG — {crew.length} agents for {vertical.label}{existing !== "none" ? " + connector" : ""}.
          </p>
        </div>
      </div>

      {/* result */}
      {done && (
        <div className="card pad-lg frame" style={{ marginTop: "1.4rem", background: "linear-gradient(150deg, oklch(20% 0.05 152 / 0.5), oklch(18% 0.03 192 / 0.4))" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "1rem" }}>
            <div>
              <span className="eyebrow">Store ready</span>
              <h3 style={{ margin: "0.7rem 0 0.2rem" }}>{vertical.sample.name}</h3>
              <span className="mono" style={{ fontSize: "0.74rem", color: "var(--teal-bright)" }}>https://{result.url}</span>
            </div>
            <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap", justifyContent: "flex-end", alignItems: "center" }}>
              {result.connector && <span className="pill violet">Bridged: {result.connector.platform}</span>}
              {result.agentReady && <span className="pill green">Agent-ready</span>}
              <a className="btn primary" href={result.storePath} target="_blank" rel="noopener noreferrer">Open demo store ↗</a>
            </div>
          </div>

          <div className="grid grid-2" style={{ marginTop: "1.3rem", gap: "1rem" }}>
            <div style={{ border: "1px solid var(--hairline-strong)", borderRadius: 8, overflow: "hidden" }}>
              <div className="mono" style={{ fontSize: "0.6rem", letterSpacing: "0.1em", padding: "0.5rem 0.8rem", background: "var(--bg-deep)", color: "var(--text-dim)", borderBottom: "1px solid var(--hairline)" }}>
                {vertical.catalogLabel.toUpperCase()} · {vertical.storeKind}
              </div>
              <div style={{ padding: "0.8rem" }}>
                {vertical.catalog.map((it) => (
                  <div key={it.name} style={{ display: "flex", justifyContent: "space-between", padding: "0.45rem 0", borderBottom: "1px solid var(--hairline)" }}>
                    <span style={{ fontSize: "var(--text-sm)", color: "var(--text)" }}>{it.name}</span>
                    <span className="mono faint" style={{ fontSize: "0.66rem" }}>{it.priceCents != null ? usd(it.priceCents) : it.meta}</span>
                  </div>
                ))}
                <div className="mono" style={{ marginTop: "0.7rem", fontSize: "0.62rem", color: "var(--green-bright)" }}>● checkout live · {vertical.payments.slice(0, 3).join(" · ")}</div>
              </div>
            </div>

            <div style={{ display: "grid", gap: "0.8rem", alignContent: "start" }}>
              <SummaryRow label="Pages" value={vertical.storePages.join(" · ")} />
              <SummaryRow label="Payments" value={result.paymentMethods.join(" · ")} tone="teal" />
              <SummaryRow label="Inventory" value={result.inventory} />
              <SummaryRow label="Gaps filled" value={result.gapsFilled.join(" · ")} tone="amber" />
              <SummaryRow label="Agents" value={result.agents.join(" · ") + " + agent feed"} tone="teal" />
            </div>
          </div>
          <p className="dim" style={{ margin: "1.2rem 0 0", fontSize: "var(--text-sm)" }}>
            A POS-only Clover merchant is now an <strong style={{ color: "var(--text)" }}>omnichannel, card-not-present, agent-ready</strong> merchant — built on Clover&rsquo;s own stack, in minutes. Click <strong style={{ color: "var(--teal-bright)" }}>Open demo store ↗</strong> to shop it.
          </p>
        </div>
      )}

      <style>{`@media (max-width: 920px){ .foundry-grid { grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}

function SummaryRow({ label, value, tone }: { label: string; value: string; tone?: string }) {
  return (
    <div>
      <div className="mono" style={{ fontSize: "0.58rem", letterSpacing: "0.12em", textTransform: "uppercase", color: tone === "amber" ? "var(--amber)" : tone === "teal" ? "var(--teal)" : "var(--green)", marginBottom: "0.2rem" }}>{label}</div>
      <div style={{ fontSize: "var(--text-sm)", color: "var(--text)" }}>{value}</div>
    </div>
  );
}

const selStyle: React.CSSProperties = {
  fontFamily: "var(--font-mono)", fontSize: "0.82rem", fontWeight: 600,
  background: "var(--raised)", color: "var(--text)", border: "1px solid var(--hairline-strong)",
  borderRadius: 4, padding: "0.5rem 0.7rem", cursor: "pointer", minWidth: 200,
};
