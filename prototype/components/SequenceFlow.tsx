"use client";

import { useEffect, useRef, useState } from "react";

export interface FlowStep {
  actor: string;
  actorTone: string;
  title: string;
  detail: string;
}

/** Accessible sequence flow. Renders ALL steps statically (the ordered list IS
 *  the text alternative). A Play button walks a highlight through them — no
 *  autoplay (WCAG 2.2.2), and under reduced-motion it reveals all at once. */
export function SequenceFlow({ steps }: { steps: FlowStep[] }) {
  const [active, setActive] = useState(-1); // -1 = all shown static
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const [playing, setPlaying] = useState(false);

  const clear = () => {
    timers.current.forEach((t) => clearTimeout(t));
    timers.current = [];
  };

  useEffect(() => () => clear(), []);

  const play = () => {
    clear();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setActive(steps.length - 1);
      return;
    }
    setPlaying(true);
    setActive(-1);
    steps.forEach((_, i) => {
      timers.current.push(
        setTimeout(() => {
          setActive(i);
          if (i === steps.length - 1) setPlaying(false);
        }, 120 + i * 620)
      );
    });
  };

  return (
    <div>
      <div style={{ display: "flex", gap: "0.6rem", marginBottom: "1.2rem" }}>
        <button className="btn" onClick={play} disabled={playing} aria-label="Play the sequence">
          {playing ? "Playing…" : "▶ Play sequence"}
        </button>
        <button className="btn" onClick={() => { clear(); setActive(-1); setPlaying(false); }} aria-label="Show all steps">
          Show all
        </button>
      </div>

      <ol aria-label="Agent checkout sequence" style={{ listStyle: "none", margin: 0, padding: 0, position: "relative" }}>
        {/* connector line */}
        <div aria-hidden style={{ position: "absolute", left: 19, top: 12, bottom: 12, width: 2, background: "linear-gradient(var(--green), var(--teal))", opacity: 0.3 }} />
        {steps.map((s, i) => {
          const lit = active === -1 || active >= i;
          const current = active === i;
          return (
            <li
              key={i}
              style={{
                position: "relative",
                paddingLeft: "3.2rem",
                paddingBottom: i === steps.length - 1 ? 0 : "1.4rem",
                opacity: lit ? 1 : 0.32,
                transition: "opacity 280ms var(--ease)",
              }}
            >
              <span
                aria-hidden
                style={{
                  position: "absolute", left: 8, top: 2,
                  width: 24, height: 24, borderRadius: "50%",
                  display: "grid", placeItems: "center",
                  fontFamily: "var(--font-mono)", fontSize: "0.7rem", fontWeight: 700,
                  background: current ? "linear-gradient(135deg, var(--green), var(--teal))" : "var(--raised)",
                  color: current ? "oklch(15% 0.02 165)" : "var(--text-dim)",
                  border: "1px solid var(--hairline-strong)",
                  boxShadow: current ? "0 0 16px -2px var(--teal)" : "none",
                  transition: "all 280ms var(--ease)",
                }}
              >
                {i + 1}
              </span>
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", flexWrap: "wrap" }}>
                <span className="mono" style={{ fontSize: "0.66rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: s.actorTone }}>
                  {s.actor}
                </span>
                <strong style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-base)" }}>{s.title}</strong>
              </div>
              <p className="dim" style={{ margin: "0.3rem 0 0", fontSize: "var(--text-sm)" }}>{s.detail}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
