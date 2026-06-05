"use client";

import { useEffect, useRef } from "react";

export interface ChatMessage { id: string; from: "user" | "copilot"; node: React.ReactNode }

/** Presentational chat shell — parents own the playback state machine and pass
 *  the revealed messages, a typing flag, and quick replies. Terminal/copilot
 *  aesthetic, aria-live, reduced-motion safe. */
export function CopilotChat({
  title,
  subtitle,
  messages,
  typing = false,
  quickReplies,
  onSend,
  inputPlaceholder = "Message the copilot…",
  inputDisabled = false,
  hideInput = false,
  busy = false,
  height = 460,
}: {
  title: string;
  subtitle?: string;
  messages: ChatMessage[];
  typing?: boolean;
  quickReplies?: string[];
  onSend?: (text: string) => void;
  inputPlaceholder?: string;
  inputDisabled?: boolean;
  hideInput?: boolean;
  busy?: boolean;
  height?: number;
}) {
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const el = logRef.current;
    if (!el) return;
    const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ top: el.scrollHeight, behavior: reduce ? "auto" : "smooth" });
  }, [messages, typing]);

  const send = () => {
    const v = inputRef.current?.value.trim();
    if (v && onSend) { onSend(v); if (inputRef.current) inputRef.current.value = ""; }
  };

  return (
    <div className="card" style={{ padding: 0, overflow: "hidden", display: "flex", flexDirection: "column" }}>
      {/* header */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", padding: "0.7rem 1rem", borderBottom: "1px solid var(--hairline)", background: "var(--bg-deep)" }}>
        <span aria-hidden style={{ width: 22, height: 22, borderRadius: 6, background: "linear-gradient(135deg,var(--green),var(--teal))", display: "grid", placeItems: "center", fontSize: "0.7rem", color: "oklch(13% 0.02 158)", fontWeight: 800 }}>✦</span>
        <div style={{ lineHeight: 1.2 }}>
          <div className="mono" style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text)" }}>{title}</div>
          {subtitle && <div className="mono faint" style={{ fontSize: "0.58rem" }}>{subtitle}</div>}
        </div>
        <span className="mono" style={{ marginLeft: "auto", fontSize: "0.56rem", color: "var(--green-bright)", letterSpacing: "0.1em" }}>● LIVE</span>
      </div>

      {/* message log */}
      <div ref={logRef} aria-live="polite" aria-relevant="additions" aria-label="Conversation" style={{ flex: 1, minHeight: height, maxHeight: height, overflowY: "auto", padding: "1rem", display: "flex", flexDirection: "column", gap: "0.7rem", background: "oklch(10% 0.016 158)" }}>
        {messages.map((m) => (
          <div key={m.id} style={{ display: "flex", justifyContent: m.from === "user" ? "flex-end" : "flex-start" }}>
            <div style={{
              maxWidth: "82%",
              background: m.from === "user" ? "linear-gradient(120deg, oklch(34% 0.08 158), oklch(30% 0.06 192))" : "var(--raised)",
              border: "1px solid var(--hairline-strong)",
              borderRadius: m.from === "user" ? "12px 12px 3px 12px" : "12px 12px 12px 3px",
              padding: "0.7rem 0.85rem",
              color: "var(--text)",
              fontSize: "var(--text-sm)",
            }}>
              {m.from === "copilot" && <div className="mono" style={{ fontSize: "0.54rem", letterSpacing: "0.1em", color: "var(--teal-bright)", marginBottom: "0.35rem" }}>CLOVER COPILOT</div>}
              {m.node}
            </div>
          </div>
        ))}
        {typing && (
          <div aria-hidden style={{ display: "flex", justifyContent: "flex-start" }}>
            <div style={{ background: "var(--raised)", border: "1px solid var(--hairline-strong)", borderRadius: "12px 12px 12px 3px", padding: "0.7rem 0.9rem" }}>
              <span className="typing-dots" style={{ display: "inline-flex", gap: 4 }}>
                <i /><i /><i />
              </span>
            </div>
          </div>
        )}
      </div>

      {/* quick replies + input */}
      {!hideInput && (
      <div style={{ borderTop: "1px solid var(--hairline)", padding: "0.7rem 1rem", display: "grid", gap: "0.6rem", background: "var(--bg-deep)" }}>
        {quickReplies && quickReplies.length > 0 && (
          <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
            {quickReplies.map((q) => (
              <button key={q} onClick={() => onSend?.(q)} disabled={busy} className="mono" style={{ cursor: busy ? "not-allowed" : "pointer", opacity: busy ? 0.5 : 1, borderRadius: 999, padding: "0.35rem 0.75rem", fontSize: "0.7rem", border: "1px solid var(--teal)", background: "oklch(80% 0.14 192 / 0.1)", color: "var(--teal-bright)" }}>{q}</button>
            ))}
          </div>
        )}
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <input ref={inputRef} disabled={inputDisabled || busy} placeholder={inputPlaceholder} onKeyDown={(e) => { if (e.key === "Enter") send(); }}
            aria-label="Message the copilot"
            style={{ flex: 1, background: "var(--raised)", border: "1px solid var(--hairline-strong)", borderRadius: 8, padding: "0.6rem 0.8rem", color: "var(--text)", fontFamily: "var(--font-body)", fontSize: "var(--text-sm)", opacity: inputDisabled || busy ? 0.6 : 1 }} />
          <button onClick={send} disabled={inputDisabled || busy} className="btn primary" aria-label="Send" style={{ padding: "0.5rem 1rem" }}>↵</button>
        </div>
      </div>
      )}

      <style>{`
        .typing-dots i { width: 6px; height: 6px; border-radius: 50%; background: var(--text-dim); display: inline-block; animation: td 1s infinite ease-in-out; }
        .typing-dots i:nth-child(2){ animation-delay: .15s } .typing-dots i:nth-child(3){ animation-delay: .3s }
        @keyframes td { 0%,80%,100%{ transform: translateY(0); opacity:.4 } 40%{ transform: translateY(-4px); opacity:1 } }
        @media (prefers-reduced-motion: reduce){ .typing-dots i { animation: none } }
      `}</style>
    </div>
  );
}
