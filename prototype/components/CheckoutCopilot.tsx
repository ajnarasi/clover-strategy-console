"use client";

import { ChatFlow } from "@/components/ChatFlow";
import { COPILOT_BEATS, COPILOT_STAGES } from "@/lib/lab";

export function CheckoutCopilot() {
  return (
    <ChatFlow
      beats={COPILOT_BEATS}
      title="Clover Checkout Copilot"
      subtitle="chat to wire the checkout + backend"
      panelTitle="Backend pipeline"
      renderPanel={(revealed, active) => (
        <div style={{ display: "grid", gap: "0.7rem" }}>
          {COPILOT_STAGES.map((st, i) => {
            const isDone = revealed.has(st.id);
            const isActive = active === st.id;
            const status = isDone ? "done" : isActive ? "active" : "todo";
            return (
              <div key={st.id} style={{ border: `1px solid ${isDone ? "oklch(76% 0.2 150 / 0.45)" : "var(--hairline-strong)"}`, borderRadius: 8, padding: "0.8rem 0.9rem", background: isDone ? "oklch(20% 0.04 158 / 0.5)" : "transparent", opacity: isDone || isActive ? 1 : 0.5, transition: "opacity 220ms, border-color 220ms" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                    <span className="mono" style={{ fontSize: "0.62rem", color: "var(--text-faint)" }}>{i + 1}</span>
                    <strong style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-sm)" }}>{st.title}</strong>
                    <span className="faint" style={{ fontSize: "0.66rem" }}>· {st.sub}</span>
                  </div>
                  <span className="mono" style={{ fontSize: "0.58rem", letterSpacing: "0.08em", color: status === "done" ? "var(--green-bright)" : status === "active" ? "var(--teal-bright)" : "var(--text-faint)" }}>
                    {status === "done" ? "● DONE" : status === "active" ? "◐ WORKING" : "○ TODO"}
                  </span>
                </div>
                {(isDone || isActive) && (
                  <div className="mono" style={{ marginTop: "0.6rem", display: "grid", gap: "0.25rem", fontSize: "0.64rem", color: "var(--text-dim)" }}>
                    {(isDone ? st.reveals : ["populating from the chat…"]).map((r) => (
                      <div key={r} style={{ display: "flex", gap: "0.4rem" }}><span style={{ color: "var(--teal)" }}>›</span><span style={{ wordBreak: "break-word" }}>{r}</span></div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    />
  );
}
