"use client";

import { useState } from "react";
import type { AgentDef } from "@/lib/agents";

export function AgentCard({ a }: { a: AgentDef }) {
  const [open, setOpen] = useState(false);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<{ output: unknown; simulated: boolean; note?: string; model?: string } | null>(null);

  const toneVar = `var(--${a.tone === "red" ? "red" : a.tone}${a.tone === "red" ? "" : "-bright"})`;
  const accent =
    a.tone === "red" ? "oklch(78% 0.16 25)" : a.tone === "violet" ? "oklch(82% 0.13 285)" : a.tone === "amber" ? "var(--amber)" : a.tone === "teal" ? "var(--teal-bright)" : "var(--green-bright)";

  async function run() {
    setRunning(true);
    setResult(null);
    try {
      const res = await fetch(`/api/agents/${a.id}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({}) });
      const data = await res.json();
      setResult({ output: data.output, simulated: data.simulated, note: data.note, model: data.model });
    } catch (e) {
      setResult({ output: { error: (e as Error).message }, simulated: true });
    } finally {
      setRunning(false);
    }
  }

  return (
    <div className="card" style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "0.8rem" }}>
        <div>
          <span className="mono" style={{ fontSize: "0.62rem", letterSpacing: "0.12em", textTransform: "uppercase", color: a.side === "rails" ? "var(--teal)" : "oklch(78% 0.12 285)" }}>
            {a.side === "rails" ? "Rails-side" : "Merchant suite"}
          </span>
          <h3 style={{ margin: "0.4rem 0 0", fontSize: "var(--text-lg)" }}>{a.name}</h3>
        </div>
        <span className={`pill ${a.real ? "green" : ""}`} style={{ flexShrink: 0 }}>{a.real ? "● REAL" : "○ sim"}</span>
      </div>

      <p className="dim" style={{ margin: "0.7rem 0 0", fontSize: "var(--text-sm)" }}>{a.oneLiner}</p>

      <div className="mono" style={{ display: "flex", gap: "0.8rem", marginTop: "0.8rem", fontSize: "0.62rem", color: "var(--text-mute)" }}>
        <span>v{a.version}</span><span>{a.policyVersion}</span>
      </div>

      <button
        className="btn"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        style={{ marginTop: "1rem", width: "100%", fontSize: "0.74rem" }}
      >
        {open ? "Hide contract" : "View contract"}
      </button>

      {open && (
        <div style={{ marginTop: "1rem", display: "grid", gap: "1rem", borderTop: "1px solid var(--hairline)", paddingTop: "1rem" }}>
          <p className="dim" style={{ margin: 0, fontSize: "var(--text-sm)" }}>{a.charter}</p>

          <Field label="Inputs" tone={accent}>
            {a.inputs.map((f) => (
              <li key={f.name}><code style={{ color: "var(--text)" }}>{f.name}</code> <span className="faint">: {f.type}</span>{f.note && <span className="faint"> — {f.note}</span>}</li>
            ))}
          </Field>
          <Field label="Outputs" tone={accent}>
            {a.outputs.map((f) => (
              <li key={f.name}><code style={{ color: "var(--text)" }}>{f.name}</code> <span className="faint">: {f.type}</span>{f.note && <span className="faint"> — {f.note}</span>}</li>
            ))}
          </Field>
          <Field label="Hard rules" tone={accent}>
            {a.hardRules.map((r, i) => <li key={i} className="dim">{r}</li>)}
          </Field>

          <div className="mono" style={{ fontSize: "0.66rem", color: "var(--text-mute)" }}>
            <span style={{ color: accent }}>handoff</span> {a.handoff}
          </div>

          {a.real ? (
            <div style={{ borderTop: "1px solid var(--hairline)", paddingTop: "1rem" }}>
              <button className="btn primary" onClick={run} disabled={running} style={{ width: "100%" }}>
                {running ? "Calling Claude…" : "▶ Run this agent (live)"}
              </button>
              {result && (
                <div style={{ marginTop: "0.9rem" }}>
                  <div className="mono" style={{ fontSize: "0.62rem", letterSpacing: "0.08em", marginBottom: "0.4rem", color: result.simulated ? "var(--amber)" : "var(--green-bright)" }}>
                    {result.simulated ? "○ GOLDEN FIXTURE (no API key)" : `● LIVE · ${result.model}`}
                  </div>
                  <pre style={{ margin: 0, background: "var(--bg-deep)", border: "1px solid var(--hairline)", borderRadius: 8, padding: "0.8rem", fontSize: "0.66rem", fontFamily: "var(--font-mono)", color: "var(--text-dim)", overflowX: "auto", whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
                    {JSON.stringify(result.output, null, 2)}
                  </pre>
                  {result.note && <p className="faint" style={{ fontSize: "0.66rem", margin: "0.5rem 0 0" }}>{result.note}</p>}
                </div>
              )}
            </div>
          ) : (
            <div style={{ borderTop: "1px solid var(--hairline)", paddingTop: "1rem" }}>
              <div className="mono" style={{ fontSize: "0.62rem", letterSpacing: "0.08em", marginBottom: "0.4rem", color: "var(--text-mute)" }}>GOLDEN OUTPUT (deterministic)</div>
              <pre style={{ margin: 0, background: "var(--bg-deep)", border: "1px solid var(--hairline)", borderRadius: 8, padding: "0.8rem", fontSize: "0.66rem", fontFamily: "var(--font-mono)", color: "var(--text-dim)", overflowX: "auto", whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
                {JSON.stringify(a.golden, null, 2)}
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function Field({ label, tone, children }: { label: string; tone: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mono" style={{ fontSize: "0.62rem", letterSpacing: "0.12em", textTransform: "uppercase", color: tone, marginBottom: "0.4rem" }}>{label}</div>
      <ul style={{ margin: 0, paddingLeft: "1.1rem", fontSize: "var(--text-sm)", lineHeight: 1.7, fontFamily: "var(--font-mono)" }}>{children}</ul>
    </div>
  );
}
