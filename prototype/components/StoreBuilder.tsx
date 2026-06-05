"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { VERTICALS, TIER_LABEL } from "@/lib/foundry";

const usd = (c: number) => `$${(c / 100).toFixed(2)}`;

const ACCENTS = [
  { id: "green", label: "Clover green", color: "var(--green-bright)" },
  { id: "teal", label: "Teal", color: "var(--teal-bright)" },
  { id: "violet", label: "Violet", color: "oklch(80% 0.13 285)" },
  { id: "amber", label: "Amber", color: "var(--amber)" },
];

const BUILD_STEPS = [
  "Generating Clover storefront — theme + pages + domain",
  "Wiring Clover Gateway — clover.js tokenization",
  "Enabling Clover Payment — /v1/charges · Apple/Google Pay · ACH",
  "Connecting Clover inventory — /v3 ↔ /v1 sync",
  "Installing merchant agents — Concierge · Reorder · Growth",
  "✓ Published — your store is live, completely on Clover.",
];

export function StoreBuilder() {
  const [name, setName] = useState("");
  const [vId, setVId] = useState("retail");
  const [accent, setAccent] = useState(ACCENTS[0]);
  const vertical = useMemo(() => VERTICALS.find((v) => v.id === vId)!, [vId]);
  const displayName = name.trim() || vertical.sample.name;

  const [phase, setPhase] = useState<"build" | "publishing" | "done">("build");
  const [step, setStep] = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const clear = () => { timers.current.forEach((t) => clearTimeout(t)); timers.current = []; };
  useEffect(() => () => clear(), []);
  useEffect(() => { clear(); setPhase("build"); setStep(0); }, [vId]);

  const publish = () => {
    clear(); setPhase("publishing"); setStep(0);
    const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let d = 0;
    BUILD_STEPS.forEach((_, i) => {
      d += reduce ? 50 : 620;
      timers.current.push(setTimeout(() => { setStep(i + 1); if (i === BUILD_STEPS.length - 1) timers.current.push(setTimeout(() => setPhase("done"), 350)); }, d));
    });
  };

  return (
    <div className="builder-grid" style={{ display: "grid", gridTemplateColumns: "0.85fr 1.15fr", gap: "1.4rem", alignItems: "start" }}>
      {/* controls */}
      <div className="card pad-lg" style={{ display: "grid", gap: "1.3rem" }}>
        <div>
          <label className="mono" htmlFor="bname" style={{ fontSize: "0.6rem", letterSpacing: "0.12em", color: "var(--teal-bright)", textTransform: "uppercase" }}>Business name</label>
          <input id="bname" value={name} onChange={(e) => setName(e.target.value)} placeholder={vertical.sample.name} disabled={phase === "publishing"}
            style={{ width: "100%", marginTop: "0.4rem", background: "var(--bg-deep)", border: "1px solid var(--hairline-strong)", borderRadius: 6, padding: "0.6rem 0.7rem", color: "var(--text)", fontFamily: "var(--font-display)", fontSize: "var(--text-base)" }} />
        </div>

        <div>
          <div className="mono" style={{ fontSize: "0.6rem", letterSpacing: "0.12em", color: "var(--teal-bright)", textTransform: "uppercase", marginBottom: "0.5rem" }}>Vertical</div>
          {[1, 2, 3].map((tier) => (
            <div key={tier} style={{ marginBottom: "0.5rem" }}>
              <div className="mono faint" style={{ fontSize: "0.54rem", letterSpacing: "0.1em", marginBottom: "0.3rem" }}>{TIER_LABEL[tier as 1 | 2 | 3].toUpperCase()}</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
                {VERTICALS.filter((v) => v.tier === tier).map((v) => {
                  const sel = v.id === vId;
                  return (
                    <button key={v.id} onClick={() => setVId(v.id)} disabled={phase === "publishing"} aria-pressed={sel}
                      style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem", cursor: phase === "publishing" ? "not-allowed" : "pointer", opacity: phase === "publishing" ? 0.5 : 1, borderRadius: 5, padding: "0.35rem 0.55rem", border: `1px solid ${sel ? accent.color : "var(--hairline-strong)"}`, background: sel ? "oklch(22% 0.05 158 / 0.7)" : "transparent", color: sel ? "var(--text)" : "var(--text-dim)" }}>
                      <span style={{ color: accent.color }}>{v.glyph}</span>
                      <span className="mono" style={{ fontSize: "0.64rem", fontWeight: 600 }}>{v.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div>
          <div className="mono" style={{ fontSize: "0.6rem", letterSpacing: "0.12em", color: "var(--teal-bright)", textTransform: "uppercase", marginBottom: "0.5rem" }}>Theme accent</div>
          <div style={{ display: "flex", gap: "0.5rem" }}>
            {ACCENTS.map((a) => (
              <button key={a.id} onClick={() => setAccent(a)} aria-pressed={accent.id === a.id} aria-label={a.label} disabled={phase === "publishing"}
                style={{ width: 30, height: 30, borderRadius: "50%", cursor: phase === "publishing" ? "not-allowed" : "pointer", opacity: phase === "publishing" ? 0.5 : 1, background: a.color, border: accent.id === a.id ? "2px solid var(--text)" : "2px solid var(--hairline-strong)", boxShadow: accent.id === a.id ? "0 0 12px -2px " + a.color : "none" }} />
            ))}
          </div>
        </div>

        <button className="btn primary" onClick={publish} disabled={phase === "publishing"} style={{ width: "100%" }}>
          {phase === "publishing" ? "Publishing…" : phase === "done" ? "▶ Re-publish" : "▶ Publish to Clover"}
        </button>
        <p className="faint mono" style={{ fontSize: "0.58rem", margin: 0 }}>Everything generated runs on Clover — storefront, gateway, payment, inventory, agents. No third-party platform.</p>
      </div>

      {/* live preview / result */}
      <div style={{ display: "grid", gap: "1rem" }}>
        {/* preview frame */}
        <div className="card" style={{ padding: 0, overflow: "hidden" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.55rem 0.9rem", borderBottom: "1px solid var(--hairline)", background: "var(--bg-deep)" }}>
            <span style={{ width: 9, height: 9, borderRadius: "50%", background: "var(--red)" }} /><span style={{ width: 9, height: 9, borderRadius: "50%", background: "var(--amber)" }} /><span style={{ width: 9, height: 9, borderRadius: "50%", background: "var(--green)" }} />
            <span className="mono faint" style={{ fontSize: "0.6rem", marginLeft: "0.4rem" }}>{(name.trim() || vertical.sample.name).toLowerCase().replace(/[^a-z0-9]+/g, "")}.clover.store</span>
            <span className="mono" style={{ marginLeft: "auto", fontSize: "0.55rem", color: accent.color, letterSpacing: "0.08em" }}>LIVE PREVIEW</span>
          </div>
          <div style={{ padding: "1.3rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.7rem" }}>
              <span style={{ fontSize: "1.8rem", color: accent.color }}>{vertical.glyph}</span>
              <div>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "var(--text-lg)" }}>{displayName}</div>
                <div className="faint" style={{ fontSize: "var(--text-sm)" }}>{vertical.sample.tagline}</div>
              </div>
            </div>
            <div className="mono" style={{ fontSize: "0.6rem", color: "var(--text-faint)", margin: "0.8rem 0 0.5rem", letterSpacing: "0.08em" }}>{vertical.catalogLabel.toUpperCase()}</div>
            <div style={{ display: "grid", gap: "0.4rem" }}>
              {vertical.catalog.slice(0, 4).map((it) => (
                <div key={it.name} style={{ display: "flex", justifyContent: "space-between", padding: "0.45rem 0.6rem", border: "1px solid var(--hairline)", borderRadius: 5 }}>
                  <span style={{ fontSize: "var(--text-sm)" }}>{it.name}</span>
                  <span className="mono" style={{ fontSize: "0.66rem", color: accent.color }}>{it.priceCents != null ? usd(it.priceCents) : "by request"}</span>
                </div>
              ))}
            </div>
            <div className="mono" style={{ marginTop: "0.9rem", fontSize: "0.6rem", color: "var(--green-bright)" }}>● Checkout · Clover Gateway + Clover Payment</div>
          </div>
        </div>

        {/* publish progress / result */}
        {phase === "publishing" && (
          <div className="card pad-lg" role="status" aria-live="polite">
            <span className="eyebrow">Publishing to Clover</span>
            <div style={{ display: "grid", gap: "0.5rem", marginTop: "1rem" }}>
              {BUILD_STEPS.map((s, i) => (
                <div key={i} style={{ display: "flex", gap: "0.6rem", alignItems: "center", opacity: step > i ? 1 : step === i ? 0.9 : 0.4, transition: "opacity 200ms" }}>
                  <span aria-hidden style={{ width: 14, height: 14, borderRadius: "50%", flexShrink: 0, display: "grid", placeItems: "center", fontSize: "0.55rem", background: step > i ? "linear-gradient(135deg,var(--green),var(--teal))" : "var(--raised)", color: "oklch(13% 0.02 158)" }}>{step > i ? "✓" : ""}</span>
                  <span className="mono" style={{ fontSize: "0.68rem", color: step > i ? "var(--text)" : "var(--text-dim)" }}>{s}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {phase === "done" && (
          <div className="card pad-lg frame" style={{ background: "linear-gradient(150deg, oklch(20% 0.05 152 / 0.5), oklch(18% 0.03 192 / 0.4))" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "1rem" }}>
              <div>
                <span className="eyebrow">Published · completely on Clover</span>
                <h3 style={{ margin: "0.7rem 0 0.2rem" }}>{displayName}</h3>
                <span className="mono" style={{ fontSize: "0.74rem", color: "var(--teal-bright)" }}>https://{displayName.toLowerCase().replace(/[^a-z0-9]+/g, "")}.clover.store</span>
              </div>
              <a className="btn primary" href={`/store/${vertical.id}`} target="_blank" rel="noopener noreferrer">Open your store ↗</a>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginTop: "1.1rem" }}>
              {["Clover storefront", "Clover Gateway", "Clover Payment", "Clover inventory", "Merchant agents"].map((t) => (
                <span key={t} className="pill green" style={{ transform: "scale(0.9)", transformOrigin: "left center" }}>✓ {t}</span>
              ))}
            </div>
            <p className="dim" style={{ margin: "1.1rem 0 0", fontSize: "var(--text-sm)" }}>
              No Shopify, no third-party platform — the merchant&rsquo;s entire website runs on Clover, and it&rsquo;s born agent-ready.
            </p>
          </div>
        )}
      </div>

      <style>{`@media (max-width: 880px){ .builder-grid { grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}
