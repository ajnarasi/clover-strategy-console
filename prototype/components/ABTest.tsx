"use client";

import { useEffect, useRef, useState } from "react";
import { AB_VARIANTS, AB_WINNER, AB_LIFT } from "@/lib/ops";

type Phase = "idle" | "seeded" | "running" | "done";

export function ABTest() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [progress, setProgress] = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const clear = () => { timers.current.forEach((t) => clearTimeout(t)); timers.current = []; };
  useEffect(() => () => clear(), []);

  const seed = () => { clear(); setProgress(0); setPhase("seeded"); };
  const simulate = () => {
    clear(); setPhase("running"); setProgress(0);
    const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const steps = reduce ? 2 : 20;
    for (let i = 1; i <= steps; i++) {
      timers.current.push(setTimeout(() => { setProgress(Math.round((i / steps) * 100)); if (i === steps) setPhase("done"); }, (reduce ? 60 : 110) * i));
    }
  };

  const maxConv = Math.max(...AB_VARIANTS.map((v) => v.conv));

  return (
    <div>
      <div style={{ display: "flex", gap: "0.6rem", alignItems: "center", marginBottom: "1.4rem", flexWrap: "wrap" }}>
        <button className="btn" onClick={seed} disabled={phase === "running"}>Seed variants</button>
        <button className="btn primary" onClick={simulate} disabled={phase === "idle" || phase === "running"}>▶ Run simulation</button>
        <span aria-hidden className="mono" style={{ fontSize: "var(--text-micro)", letterSpacing: "0.12em", color: phase === "running" ? "var(--green-bright)" : phase === "done" ? "var(--green-bright)" : "var(--text-faint)" }}>
          {phase === "idle" ? "○ SEED TO BEGIN" : phase === "seeded" ? "◐ READY" : phase === "running" ? `● SIMULATING ${progress}%` : "● WINNER AUTO-APPLIED"}
        </span>
        {/* phase-level announcements only (not the % ticker) */}
        <span role="status" aria-live="polite" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>
          {phase === "seeded" ? "Variants seeded." : phase === "running" ? "Simulating." : phase === "done" ? `Simulation complete. Variant ${AB_WINNER} won and was applied.` : ""}
        </span>
      </div>

      {phase === "idle" ? (
        <p className="faint" style={{ fontSize: "var(--text-sm)" }}>Generate two Clover checkout variants, simulate conversion against issuer + device traffic, and auto-apply the winner. No manual decision.</p>
      ) : (
        <div className="grid grid-2">
          {AB_VARIANTS.map((v) => {
            const isWinner = phase === "done" && v.id === AB_WINNER;
            return (
              <div key={v.id} className={`card ${isWinner ? "frame" : ""}`} style={{ borderColor: isWinner ? "oklch(50% 0.14 150 / 0.4)" : undefined, boxShadow: isWinner ? "var(--glow)" : undefined, transition: "box-shadow 300ms, border-color 300ms" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span className="mono" style={{ fontSize: "0.62rem", letterSpacing: "0.12em", color: "var(--teal)" }}>VARIANT {v.id}</span>
                  {isWinner && <span className="pill green">★ WINNER · {AB_LIFT}</span>}
                </div>
                <h3 style={{ margin: "0.7rem 0 0.3rem", fontSize: "var(--text-base)" }}>{v.name}</h3>
                <p className="faint" style={{ margin: 0, fontSize: "var(--text-sm)" }}>{v.detail}</p>
                <div style={{ marginTop: "1.1rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                    <span className="mono faint" style={{ fontSize: "0.6rem", letterSpacing: "0.1em" }}>CONVERSION</span>
                    <span className="numeral" style={{ fontSize: "var(--text-h3)", color: isWinner ? "var(--green-bright)" : "var(--text)" }}>
                      {phase === "done" ? `${v.conv}%` : phase === "running" ? `${(v.conv * progress / 100).toFixed(1)}%` : "—"}
                    </span>
                  </div>
                  <div style={{ height: 8, borderRadius: 4, background: "var(--bg-deep)", overflow: "hidden", marginTop: "0.4rem" }}>
                    <div style={{ width: phase === "seeded" ? "0%" : `${(v.conv / maxConv) * (phase === "running" ? progress : 100)}%`, height: "100%", background: isWinner ? "linear-gradient(90deg,var(--green),var(--teal))" : "var(--text-mute)", transition: "width 200ms" }} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {phase === "done" && (
        <p className="dim" style={{ fontSize: "var(--text-sm)", marginTop: "1.2rem" }}>
          Autopilot applied <strong style={{ color: "var(--green-bright)" }}>Variant {AB_WINNER}</strong> ({AB_LIFT} conversion) to the live Clover checkout and is monitoring guardrails. Throttling traffic back if it regresses.
        </p>
      )}
    </div>
  );
}
