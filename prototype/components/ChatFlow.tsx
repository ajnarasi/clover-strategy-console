"use client";

import { useEffect, useRef, useState } from "react";
import { CopilotChat, type ChatMessage } from "@/components/CopilotChat";
import type { ChatBeat } from "@/lib/lab";

/** Ripper's signature pattern: a chat thread on the left drives a live panel on
 *  the right. Plays a deterministic beat script; beats with `reveal` activate a
 *  panel item. No autoplay (press Run); reduced-motion shortens timing.
 *  `renderPanel(revealed, active)` lets each flow draw its own right pane. */
export function ChatFlow({
  beats,
  title,
  subtitle,
  panelTitle,
  renderPanel,
  runKey,
  done: renderDone,
}: {
  beats: ChatBeat[];
  title: string;
  subtitle?: string;
  panelTitle: string;
  renderPanel: (revealed: Set<string>, active: string | null) => React.ReactNode;
  runKey?: string | number;
  done?: () => React.ReactNode;
}) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [typing, setTyping] = useState(false);
  const [revealed, setRevealed] = useState<Set<string>>(new Set());
  const [active, setActive] = useState<string | null>(null);
  const [running, setRunning] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clear = () => { timers.current.forEach((t) => clearTimeout(t)); timers.current = []; };
  useEffect(() => () => clear(), []);
  // reset whenever the run key changes (e.g. onboarding intake edited). `beats`
  // must be referentially stable per runKey (callers memoize or pass constants).
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { clear(); setMessages([]); setTyping(false); setRevealed(new Set()); setActive(null); setRunning(false); setIsDone(false); }, [runKey]);

  const run = () => {
    clear();
    setMessages([]); setTyping(false); setRevealed(new Set()); setActive(null); setIsDone(false); setRunning(true);
    const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let delay = 0;
    beats.forEach((b, i) => {
      const think = b.from === "copilot" ? (reduce ? 80 : 520) : (reduce ? 40 : 260);
      // typing indicator for copilot turns
      if (b.from === "copilot") {
        delay += reduce ? 30 : 160;
        timers.current.push(setTimeout(() => setTyping(true), delay));
      }
      delay += think;
      timers.current.push(setTimeout(() => {
        setTyping(false);
        setMessages((m) => [...m, { id: `b${i}`, from: b.from === "copilot" ? "copilot" : "user", node: <span>{b.text}</span> }]);
        if (b.reveal) { const id = b.reveal; setActive(id); setRevealed((s) => new Set(s).add(id)); }
        if (i === beats.length - 1) { setRunning(false); setActive(null); setIsDone(true); }
      }, delay));
    });
  };

  return (
    <div>
      <div style={{ display: "flex", gap: "0.6rem", alignItems: "center", marginBottom: "1rem", flexWrap: "wrap" }}>
        <button className="btn primary" onClick={run} disabled={running}>{running ? "Running…" : isDone ? "▶ Replay" : "▶ Run the copilot"}</button>
        <span className="mono" aria-live="polite" style={{ fontSize: "var(--text-micro)", letterSpacing: "0.12em", color: running ? "var(--green-bright)" : isDone ? "var(--green-bright)" : "var(--text-faint)" }}>
          {running ? "● WORKING" : isDone ? "● DONE" : "○ READY"}
        </span>
      </div>

      <div className="chatflow-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.2rem", alignItems: "start" }}>
        <CopilotChat title={title} subtitle={subtitle} messages={messages} typing={typing} hideInput inputDisabled />
        <div className="card" style={{ padding: "1.1rem", minHeight: 460 }}>
          <span className="eyebrow">{panelTitle}</span>
          <div style={{ marginTop: "1rem" }}>
            {messages.length === 0 ? (
              <p className="faint" style={{ fontSize: "var(--text-sm)" }}>Press “Run the copilot” — the panel assembles itself from the conversation.</p>
            ) : (
              renderPanel(revealed, active)
            )}
            {isDone && renderDone && <div style={{ marginTop: "1.2rem" }}>{renderDone()}</div>}
          </div>
        </div>
      </div>

      <style>{`@media (max-width: 900px){ .chatflow-grid { grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}
