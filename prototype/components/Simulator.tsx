"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { SCENARIOS, AGENT_LABELS, ACTOR_META, buildSteps, COMPARE_ROWS, type DashState, type Actor } from "@/lib/demo";

const usd = (c: number) => `$${(c / 100).toFixed(2)}`;

const DASH_TONE: Record<DashState, { label: string; color: string }> = {
  idle: { label: "—", color: "var(--text-mute)" },
  pending: { label: "pending risk", color: "var(--amber)" },
  authorized: { label: "authorized · CNP", color: "var(--teal-bright)" },
  captured: { label: "captured", color: "var(--green-bright)" },
  complete: { label: "complete", color: "var(--green-bright)" },
};

export function Simulator() {
  const [scenarioKey, setScenarioKey] = useState(SCENARIOS[0].key);
  const [agent, setAgent] = useState(AGENT_LABELS[0]);

  const scenario = useMemo(() => SCENARIOS.find((s) => s.key === scenarioKey)!, [scenarioKey]);
  const steps = useMemo(() => buildSteps(scenarioKey, agent), [scenarioKey, agent]);

  const [idx, setIdx] = useState(-1); // -1 idle; steps.length = done
  const [running, setRunning] = useState(false);
  const [transcript, setTranscript] = useState<{ actor: Actor; line: string }[]>([]);
  const [ledger, setLedger] = useState<string>("—");
  const [dash, setDash] = useState<DashState>("idle");
  const [cnp, setCnp] = useState(0);
  const [clock, setClock] = useState(0);
  const [fee, setFee] = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = () => {
    timers.current.forEach((t) => clearTimeout(t));
    timers.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  // reset whenever the scenario/agent changes
  useEffect(() => {
    clearTimers();
    setIdx(-1); setRunning(false); setTranscript([]); setLedger("—"); setDash("idle"); setCnp(0); setClock(0); setFee(0);
  }, [scenarioKey, agent]);

  const done = idx >= steps.length;

  const run = () => {
    clearTimers();
    setIdx(-1); setTranscript([]); setLedger("—"); setDash("idle"); setCnp(0); setClock(0); setFee(0);
    setRunning(true);
    let delay = 0;
    steps.forEach((s, i) => {
      delay += Math.max(380, Math.min(920, (s.ms || 0) + 420));
      timers.current.push(
        setTimeout(() => {
          setIdx(i);
          setLedger(s.holds);
          setClock((c) => c + (s.ms || 0));
          if (s.feeCents) setFee((f) => f + s.feeCents!);
          if (s.dash) setDash(s.dash);
          if (s.cnpTick) setCnp((v) => v + s.cnpTick!);
          if (s.http) setTranscript((t) => [...t, ...s.http!.map((line) => ({ actor: s.actor, line }))]);
          if (i === steps.length - 1) {
            timers.current.push(setTimeout(() => { setIdx(steps.length); setRunning(false); }, 380));
          }
        }, delay)
      );
    });
  };

  return (
    <div>
      {/* controls */}
      <div className="card" style={{ display: "flex", gap: "1rem", alignItems: "center", flexWrap: "wrap", padding: "1rem 1.3rem" }}>
        <label className="mono" style={{ fontSize: "var(--text-micro)", letterSpacing: "0.1em", color: "var(--text-dim)", display: "flex", flexDirection: "column", gap: 6 }}>
          SCENARIO
          <select value={scenarioKey} onChange={(e) => setScenarioKey(e.target.value)} disabled={running} style={selStyle}>
            {SCENARIOS.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}
          </select>
        </label>
        <label className="mono" style={{ fontSize: "var(--text-micro)", letterSpacing: "0.1em", color: "var(--text-dim)", display: "flex", flexDirection: "column", gap: 6 }}>
          AGENT
          <select value={agent} onChange={(e) => setAgent(e.target.value)} disabled={running} style={selStyle}>
            {AGENT_LABELS.map((a) => <option key={a} value={a}>{a}</option>)}
          </select>
        </label>
        <button className="btn primary" onClick={run} disabled={running} style={{ marginLeft: "auto" }}>
          {running ? "Running…" : done ? "▶ Run again" : "▶ Run agent checkout"}
        </button>
        <span className="mono" aria-live="polite" style={{ fontSize: "var(--text-micro)", color: running ? "var(--green-bright)" : "var(--text-mute)", letterSpacing: "0.12em" }}>
          {running ? "● LIVE" : done ? "● COMPLETE" : "○ IDLE"}
        </span>
      </div>

      <p className="dim" style={{ fontSize: "var(--text-sm)", margin: "0.8rem 0 1.4rem" }}>
        <strong style={{ color: "var(--text)" }}>{scenario.merchant}</strong> — {scenario.note} Deterministic simulation; no live keys, identical every run.
      </p>

      {/* three panels */}
      <div className="sim-grid" style={{ display: "grid", gridTemplateColumns: "1.1fr 1.2fr 1fr", gap: "1rem", alignItems: "start" }}>
        {/* step rail */}
        <div className="card" style={{ padding: "1.1rem" }}>
          <span className="eyebrow">Flow</span>
          <ol style={{ listStyle: "none", margin: "1rem 0 0", padding: 0, display: "grid", gap: "0.55rem" }}>
            {steps.map((s, i) => {
              const state = idx === i ? "on" : idx > i ? "done" : "todo";
              const meta = ACTOR_META[s.actor];
              return (
                <li key={i} style={{ opacity: state === "todo" ? 0.4 : 1, transition: "opacity 240ms", display: "flex", gap: "0.6rem", alignItems: "flex-start" }}>
                  <span aria-hidden style={{ marginTop: 3, width: 16, height: 16, borderRadius: "50%", flexShrink: 0, display: "grid", placeItems: "center", fontSize: "0.6rem", fontWeight: 700, fontFamily: "var(--font-mono)", background: state === "on" ? "linear-gradient(135deg,var(--green),var(--teal))" : state === "done" ? "var(--green-dim)" : "var(--raised)", color: state === "todo" ? "var(--text-mute)" : "oklch(15% 0.02 165)", boxShadow: state === "on" ? "0 0 12px -1px var(--teal)" : "none", transition: "all 240ms" }}>
                    {state === "done" ? "✓" : i + 1}
                  </span>
                  <div>
                    <span className="mono" style={{ fontSize: "0.6rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: meta.tone }}>{meta.label}</span>
                    <div style={{ fontSize: "var(--text-sm)", fontWeight: state === "on" ? 700 : 500, color: state === "todo" ? "var(--text-faint)" : "var(--text)", lineHeight: 1.3 }}>{s.title}</div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* transcript */}
        <div className="card" style={{ padding: "1.1rem", minHeight: 320 }}>
          <span className="eyebrow">Transcript</span>
          <div aria-live="polite" aria-label="Protocol transcript" style={{ marginTop: "1rem", fontFamily: "var(--font-mono)", fontSize: "0.74rem", lineHeight: 1.7, display: "grid", gap: "0.2rem", maxHeight: 360, overflowY: "auto" }}>
            {transcript.length === 0 && <span className="faint">Press Run to stream the agent-feed query, AP2 mandates, the Clover agent-checkout request and the Clover Payments auth/settle response…</span>}
            {transcript.map((t, i) => (
              <div key={i} style={{ display: "flex", gap: "0.5rem" }}>
                <span style={{ color: ACTOR_META[t.actor].tone, flexShrink: 0, fontWeight: 700 }}>{ACTOR_META[t.actor].label.slice(0, 4).toUpperCase()}</span>
                <span style={{ color: "var(--text-dim)", wordBreak: "break-word" }}>{t.line}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ledger + dashboard */}
        <div style={{ display: "grid", gap: "1rem" }}>
          <div className="card" style={{ padding: "1.1rem" }}>
            <span className="eyebrow">Where value sits</span>
            <p aria-live="polite" style={{ margin: "0.9rem 0 0", fontFamily: "var(--font-display)", fontSize: "var(--text-base)", lineHeight: 1.4, color: "var(--text)" }}>{ledger}</p>
            <div style={{ display: "flex", gap: "1.2rem", marginTop: "1rem", borderTop: "1px solid var(--hairline)", paddingTop: "0.8rem" }}>
              <div><div className="mono faint" style={{ fontSize: "0.6rem", letterSpacing: "0.1em" }}>LATENCY</div><div className="tnum" style={{ fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>{clock} ms</div></div>
              <div><div className="mono faint" style={{ fontSize: "0.6rem", letterSpacing: "0.1em" }}>FEE</div><div className="tnum" style={{ fontFamily: "var(--font-mono)", color: "var(--text-dim)" }}>{usd(fee)}</div></div>
            </div>
          </div>

          <div className="card" style={{ padding: "1.1rem", background: dash === "complete" ? "linear-gradient(150deg, oklch(24% 0.06 152 / 0.55), oklch(20% 0.03 165 / 0.4))" : undefined }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span className="eyebrow">Merchant dashboard</span>
              {dash !== "idle" && <span className="pill green">Agent channel</span>}
            </div>
            <div style={{ marginTop: "1rem" }}>
              {dash === "idle" ? (
                <p className="faint" style={{ margin: 0, fontSize: "var(--text-sm)" }}>No agent orders yet. The merchant has done nothing to enable this.</p>
              ) : (
                <div style={{ border: "1px solid var(--hairline-strong)", borderRadius: 10, padding: "0.8rem", display: "grid", gap: "0.4rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span className="mono" style={{ fontSize: "0.72rem", color: "var(--text)" }}>ord_4471 · {agent}</span>
                    <span className="tnum" style={{ fontFamily: "var(--font-mono)", color: "var(--text)" }}>{usd(scenario.totalCents)}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span className="mono" style={{ fontSize: "0.66rem", color: DASH_TONE[dash].color, letterSpacing: "0.06em" }}>● {DASH_TONE[dash].label}</span>
                    <span className="mono faint" style={{ fontSize: "0.62rem" }}>card-not-present</span>
                  </div>
                </div>
              )}
              <div style={{ marginTop: "0.9rem", display: "flex", justifyContent: "space-between", alignItems: "baseline", borderTop: "1px solid var(--hairline)", paddingTop: "0.8rem" }}>
                <span className="mono faint" style={{ fontSize: "0.62rem", letterSpacing: "0.08em" }}>AGENT-CHANNEL CNP TODAY</span>
                <span className="tnum gradient-text numeral" style={{ fontSize: "var(--text-lg)" }}>{usd(cnp)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* compare table on completion */}
      {done && (
        <div className="card pad-lg" style={{ marginTop: "1.4rem" }}>
          <span className="eyebrow">Card-present vs agent-checkout</span>
          <div style={{ overflowX: "auto", marginTop: "1rem" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "var(--text-sm)", minWidth: 640 }}>
              <thead>
                <tr className="mono" style={{ textAlign: "left", color: "var(--text-dim)", fontSize: "var(--text-micro)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                  <th style={thS}>Dimension</th><th style={thS}>Before</th><th style={thS}>With CloverAgent</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE_ROWS.map((r) => (
                  <tr key={r.dim}>
                    <td style={{ ...tdS, color: "var(--text)", fontWeight: 600 }}>{r.dim}</td>
                    <td style={{ ...tdS, color: "var(--text-faint)" }}>{r.before}</td>
                    <td style={{ ...tdS, color: "var(--green-bright)" }}>{r.after}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="dim" style={{ margin: "1rem 0 0", fontSize: "var(--text-sm)" }}>
            The honest read: auth, fraud and settlement are the <strong style={{ color: "var(--text)" }}>same proven Clover payment rail</strong> — Clover&rsquo;s own stack, not CommerceHub. The new part is discovery + mandate — not the money movement.
          </p>
        </div>
      )}

      <style>{`@media (max-width: 940px){ .sim-grid { grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}

const selStyle: React.CSSProperties = {
  fontFamily: "var(--font-mono)", fontSize: "0.82rem", fontWeight: 600,
  background: "var(--raised)", color: "var(--text)", border: "1px solid var(--hairline-strong)",
  borderRadius: 8, padding: "0.5rem 0.7rem", cursor: "pointer", minWidth: 180,
};
const thS: React.CSSProperties = { padding: "0.5rem 0.8rem", borderBottom: "1px solid var(--hairline-strong)" };
const tdS: React.CSSProperties = { padding: "0.55rem 0.8rem", borderBottom: "1px solid var(--hairline)" };
