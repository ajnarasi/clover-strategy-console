"use client";

import { useMemo, useState } from "react";
import { ChatFlow } from "@/components/ChatFlow";
import { BUSINESS_TYPES, ONBOARDING_TRACE, onboardingBeats, onboardingResult } from "@/lib/lab";

const toneColor = (t: string) =>
  t === "teal" ? "var(--teal-bright)" : t === "violet" ? "oklch(83% 0.13 285)" : t === "amber" ? "var(--amber)" : "var(--green-bright)";

const TYPE_TO_VERTICAL: Record<string, string> = {
  Restaurant: "restaurant", Retail: "retail", "Salon / spa": "salon", "Coffee / subscription": "coffee", Services: "services",
};

export function OnboardingCopilot() {
  const [name, setName] = useState("Casa Rosa Taqueria");
  const [type, setType] = useState(BUSINESS_TYPES[0]);
  const beats = useMemo(() => onboardingBeats(name, type), [name, type]);
  const result = useMemo(() => onboardingResult(name, type), [name, type]);
  const verticalId = TYPE_TO_VERTICAL[type] ?? "restaurant";

  return (
    <div>
      {/* intake */}
      <div className="card" style={{ padding: "1.1rem 1.4rem", marginBottom: "1.2rem", display: "flex", gap: "1.4rem", flexWrap: "wrap", alignItems: "flex-end" }}>
        <div style={{ flex: "1 1 240px" }}>
          <label htmlFor="biz" className="mono" style={{ fontSize: "0.6rem", letterSpacing: "0.12em", color: "var(--teal-bright)", textTransform: "uppercase" }}>Business name</label>
          <input id="biz" value={name} onChange={(e) => setName(e.target.value)}
            style={{ width: "100%", marginTop: "0.4rem", background: "var(--bg-deep)", border: "1px solid var(--hairline-strong)", borderRadius: 6, padding: "0.6rem 0.7rem", color: "var(--text)", fontFamily: "var(--font-display)", fontSize: "var(--text-base)" }} />
        </div>
        <div style={{ flex: "2 1 320px" }}>
          <div className="mono" style={{ fontSize: "0.6rem", letterSpacing: "0.12em", color: "var(--teal-bright)", textTransform: "uppercase", marginBottom: "0.4rem" }}>Business type</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
            {BUSINESS_TYPES.map((b) => {
              const sel = b === type;
              return (
                <button key={b} onClick={() => setType(b)} aria-pressed={sel} className="mono"
                  style={{ cursor: "pointer", borderRadius: 5, padding: "0.4rem 0.65rem", fontSize: "0.7rem", fontWeight: 600, border: `1px solid ${sel ? "var(--green)" : "var(--hairline-strong)"}`, background: sel ? "oklch(22% 0.05 158 / 0.7)" : "transparent", color: sel ? "var(--text)" : "var(--text-dim)" }}>{b}</button>
              );
            })}
          </div>
        </div>
      </div>

      <ChatFlow
        beats={beats}
        runKey={`${name}|${type}`}
        title="Clover Onboarding Copilot"
        subtitle="ai-guided merchant boarding · no PDF forms"
        panelTitle="Automation trace"
        renderPanel={(revealed, active) => (
          <div>
            <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: "0.6rem" }}>
              {ONBOARDING_TRACE.map((s) => {
                const isDone = revealed.has(s.id);
                const isActive = active === s.id;
                return (
                  <li key={s.id} style={{ display: "flex", gap: "0.7rem", opacity: isDone || isActive ? 1 : 0.4, transition: "opacity 220ms" }}>
                    <span aria-hidden style={{ marginTop: 2, width: 18, height: 18, borderRadius: "50%", flexShrink: 0, display: "grid", placeItems: "center", fontSize: "0.6rem", fontWeight: 700, background: isDone ? `linear-gradient(135deg,var(--green),var(--teal))` : "var(--raised)", color: isDone ? "oklch(13% 0.02 158)" : "var(--text-dim)", border: "1px solid var(--hairline-strong)", boxShadow: isActive ? "0 0 10px -1px var(--teal)" : "none" }}>{isDone ? "✓" : ""}</span>
                    <div>
                      <div style={{ display: "flex", gap: "0.5rem", alignItems: "baseline" }}>
                        <span className="mono" style={{ fontSize: "0.62rem", color: "var(--text-faint)" }}>{s.at}</span>
                        <strong style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-sm)", color: toneColor(s.tone) }}>{s.label}</strong>
                      </div>
                      <div className="dim" style={{ fontSize: "var(--text-sm)" }}>{s.detail}</div>
                    </div>
                  </li>
                );
              })}
            </ol>
            <div className="mono faint" style={{ fontSize: "0.6rem", marginTop: "0.9rem", letterSpacing: "0.06em" }}>
              completed {revealed.size}/{ONBOARDING_TRACE.length} · {Math.round((revealed.size / ONBOARDING_TRACE.length) * 100)}%
            </div>
          </div>
        )}
        done={() => (
          <div className="card frame" style={{ padding: "1.1rem", background: "linear-gradient(150deg, oklch(20% 0.05 152 / 0.5), oklch(18% 0.03 192 / 0.4))" }}>
            <span className="eyebrow">Payment stack live</span>
            <div className="mono" style={{ marginTop: "0.8rem", fontSize: "0.66rem", lineHeight: 1.9, color: "var(--text-dim)" }}>
              <div><span className="faint">merchant</span> {result.merchantId} · <span className="faint">sub</span> {result.subMerchant}</div>
              <div><span className="faint">gateway</span> {result.gateway}</div>
              <div><span className="faint">payment</span> {result.payment}</div>
              <div><span className="faint">payout</span> {result.payout}</div>
            </div>
            <a className="btn primary" href={`/store/${verticalId}`} target="_blank" rel="noopener noreferrer" style={{ marginTop: "1rem", width: "100%" }}>Open the live store ↗</a>
          </div>
        )}
      />
    </div>
  );
}
