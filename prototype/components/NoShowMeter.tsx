"use client";

import { useEffect, useRef, useState } from "react";

/** The cost-of-inaction meter: a today↔2027 toggle that re-scales the count of
 *  agent shopping sessions that hit a Clover dead-end. Illustrative. */
export function NoShowMeter() {
  const [year, setYear] = useState<"today" | "2027">("today");
  const target = year === "today" ? 1_900_000 : 14_000_000;
  const [val, setVal] = useState(target);
  const raf = useRef<number | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setVal(target);
      return;
    }
    const from = val;
    const start = performance.now();
    const dur = 900;
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(from + (target - from) * eased);
      if (p < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);

  return (
    <div className="card pad-lg" style={{ display: "grid", gap: "1.4rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
        <span className="eyebrow">Agent sessions that dead-end at Clover</span>
        <div role="group" aria-label="Time horizon" style={{ display: "inline-flex", gap: 4, padding: 4, borderRadius: 10, border: "1px solid var(--hairline-strong)", background: "oklch(18% 0.02 165 / 0.6)" }}>
          {(["today", "2027"] as const).map((y) => (
            <button
              key={y}
              onClick={() => setYear(y)}
              aria-pressed={year === y}
              className="mono"
              style={{
                cursor: "pointer", border: "none", borderRadius: 7,
                padding: "0.4rem 0.9rem", fontSize: "0.74rem", fontWeight: 700, letterSpacing: "0.05em",
                color: year === y ? "oklch(15% 0.02 165)" : "var(--text-dim)",
                background: year === y ? "linear-gradient(120deg, var(--green), var(--teal))" : "transparent",
                transition: "background 150ms, color 150ms",
              }}
            >
              {y === "today" ? "TODAY" : "2027 (est.)"}
            </button>
          ))}
        </div>
      </div>

      <div
        aria-live="polite"
        className="tnum"
        style={{ fontFamily: "var(--font-numeral)", fontWeight: 700, fontSize: "clamp(2.6rem, 8vw, 5.6rem)", lineHeight: 0.95, letterSpacing: "-0.02em" }}
      >
        <span className="gradient-text">{Math.round(val).toLocaleString("en-US")}</span>
        <span className="faint" style={{ fontSize: "var(--text-lg)", fontFamily: "var(--font-mono)", marginLeft: "0.6rem" }}>/ year</span>
      </div>

      <p className="dim" style={{ margin: 0, maxWidth: 640 }}>
        Illustrative. Consumers increasingly ask AI agents to find, order and reorder from local merchants. Today a Clover
        merchant has no feed, no credential and no agent endpoint — so that demand hits a dead end or routes to a rival who
        is agent-ready. The number only grows.
      </p>
    </div>
  );
}
