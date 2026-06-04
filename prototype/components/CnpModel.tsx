"use client";

import { useMemo, useState } from "react";
import { DEFAULTS, PRESETS, SLIDERS, runModel, fmtMoney, fmtNum, type ModelParams } from "@/lib/model";

export function CnpModel() {
  const [params, setParams] = useState<ModelParams>(DEFAULTS);
  const [preset, setPreset] = useState<string>("base");
  const result = useMemo(() => runModel(params), [params]);

  const set = (k: keyof ModelParams, v: number) => {
    setParams((p) => ({ ...p, [k]: v }));
    setPreset("custom");
  };
  const applyPreset = (name: string) => {
    setParams(PRESETS[name]);
    setPreset(name);
  };

  const maxGmv = Math.max(...result.years.map((y) => y.gmv));

  return (
    <div>
      {/* preset toggle */}
      <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "1.4rem" }}>
        {["conservative", "base", "aggressive"].map((name) => (
          <button
            key={name}
            onClick={() => applyPreset(name)}
            aria-pressed={preset === name}
            className="mono"
            style={{
              cursor: "pointer", borderRadius: 8, padding: "0.5rem 1rem", fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase",
              border: "1px solid var(--hairline-strong)",
              color: preset === name ? "oklch(15% 0.02 165)" : "var(--text-dim)",
              background: preset === name ? "linear-gradient(120deg,var(--green),var(--teal))" : "transparent",
            }}
          >
            {name}
          </button>
        ))}
        {preset === "custom" && <span className="pill amber" style={{ alignSelf: "center" }}>custom</span>}
      </div>

      <div className="model-grid" style={{ display: "grid", gridTemplateColumns: "0.9fr 1.1fr", gap: "1.6rem", alignItems: "start" }}>
        {/* sliders */}
        <div className="card pad-lg" style={{ display: "grid", gap: "1.3rem" }}>
          <span className="eyebrow">Inputs — drag any one</span>
          {SLIDERS.map((s) => (
            <div key={s.key}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "0.4rem" }}>
                <label htmlFor={s.key} className="dim" style={{ fontSize: "var(--text-sm)" }}>
                  {s.label} {s.flag && <span className="pill amber" style={{ transform: "scale(0.85)", verticalAlign: "middle" }}>confirm</span>}
                </label>
                <span className="mono tnum" style={{ color: "var(--green-bright)", fontWeight: 700 }}>{s.fmt(params[s.key])}</span>
              </div>
              <input
                id={s.key}
                type="range"
                min={s.min}
                max={s.max}
                step={s.step}
                value={params[s.key]}
                onChange={(e) => set(s.key, parseFloat(e.target.value))}
                style={{ width: "100%", accentColor: "var(--green)" }}
              />
            </div>
          ))}
          <p className="faint" style={{ fontSize: "var(--text-micro)", margin: 0 }}>
            Channel-shift GMV is counted at half weight for acceptance economics — the honest, non-cannibalizing read. &ldquo;Confirm&rdquo; inputs must be replaced with Clover internals.
          </p>
        </div>

        {/* results */}
        <div style={{ display: "grid", gap: "1.2rem" }}>
          <div className="card pad-lg">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: "1rem" }}>
              <div>
                <div className="mono faint" style={{ fontSize: "var(--text-micro)", letterSpacing: "0.1em" }}>YEAR-3 INCREMENTAL CNP GMV</div>
                <div className="tnum gradient-text" style={{ fontFamily: "var(--font-numeral)", fontWeight: 700, fontSize: "clamp(2.1rem,5.4vw,3.2rem)", lineHeight: 1 }}>{fmtMoney(result.y3.gmv)}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div className="mono faint" style={{ fontSize: "var(--text-micro)", letterSpacing: "0.1em" }}>YEAR-3 FISERV REVENUE</div>
                <div className="tnum" style={{ fontFamily: "var(--font-numeral)", fontWeight: 700, fontSize: "var(--text-h3)", color: "var(--teal-bright)" }}>{fmtMoney(result.y3.revenue)}</div>
              </div>
            </div>
          </div>

          {/* per-year bars */}
          <div className="card pad-lg">
            <span className="eyebrow">3-year ramp</span>
            <div style={{ display: "grid", gap: "1rem", marginTop: "1.2rem" }}>
              {result.years.map((y) => (
                <div key={y.year}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "var(--text-sm)", marginBottom: "0.35rem" }}>
                    <span className="mono dim">YEAR {y.year} · {fmtNum(y.liveMerchants)} live · {y.ordersPerMo}/mo</span>
                    <span className="mono tnum" style={{ color: "var(--text)", fontWeight: 700 }}>{fmtMoney(y.gmv)}</span>
                  </div>
                  <div style={{ height: 12, borderRadius: 6, background: "var(--bg-deep)", overflow: "hidden", display: "flex" }}>
                    <div style={{ width: `${(y.netNewGmv / maxGmv) * 100}%`, background: "var(--green)", transition: "width 360ms var(--ease)" }} title="net-new" />
                    <div style={{ width: `${(y.shiftGmv / maxGmv) * 100}%`, background: "var(--amber)", opacity: 0.6, transition: "width 360ms var(--ease)" }} title="channel-shift" />
                  </div>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: "1.2rem", marginTop: "1.1rem", fontSize: "var(--text-micro)" }} className="mono faint">
              <span><span style={{ color: "var(--green)" }}>■</span> net-new</span>
              <span><span style={{ color: "var(--amber)" }}>■</span> channel-shift (½ weight)</span>
              <span style={{ marginLeft: "auto" }}>3-yr total GMV: <strong style={{ color: "var(--text)" }}>{fmtMoney(result.totalGmv3yr)}</strong></span>
            </div>
          </div>

          <div className="card" style={{ padding: "1rem 1.3rem" }}>
            <p className="dim" style={{ margin: 0, fontSize: "var(--text-sm)" }}>
              <strong style={{ color: "var(--text)" }}>Attach rate is the whole game.</strong> Frequency (reorders) drives orders/merchant far more than AOV. The enablement case stands on acceptance economics even at a 0-bps take-rate — which is why monetization (AGENTICMON) is sequenced second.
            </p>
          </div>
        </div>
      </div>

      <style>{`@media (max-width: 880px){ .model-grid { grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}
