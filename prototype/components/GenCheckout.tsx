"use client";

import { useState } from "react";
import { GEN_PROMPTS, parsePrompt, embedSnippet, type GenConfig } from "@/lib/lab";

const CUR: Record<string, string> = { USD: "$", EUR: "€", GBP: "£", BRL: "R$" };

export function GenCheckout() {
  const [prompt, setPrompt] = useState(GEN_PROMPTS[0]);
  const [cfg, setCfg] = useState<GenConfig | null>(null);
  const [copied, setCopied] = useState(false);

  const generate = (p: string) => { setPrompt(p); setCfg(parsePrompt(p)); setCopied(false); };
  const copy = () => { if (cfg) { navigator.clipboard?.writeText(embedSnippet(cfg)); setCopied(true); setTimeout(() => setCopied(false), 1500); } };

  return (
    <div>
      {/* prompt input */}
      <div className="card" style={{ padding: "1.2rem 1.4rem" }}>
        <span className="eyebrow">Describe the checkout you want</span>
        <div style={{ display: "flex", gap: "0.5rem", marginTop: "1rem", flexWrap: "wrap" }}>
          <input value={prompt} onChange={(e) => setPrompt(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") generate(prompt); }}
            aria-label="Checkout prompt"
            style={{ flex: "1 1 320px", background: "var(--bg-deep)", border: "1px solid var(--hairline-strong)", borderRadius: 8, padding: "0.7rem 0.9rem", color: "var(--text)", fontFamily: "var(--font-mono)", fontSize: "var(--text-sm)" }} />
          <button className="btn primary" onClick={() => generate(prompt)}>Generate</button>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginTop: "0.9rem" }}>
          {GEN_PROMPTS.map((p) => (
            <button key={p} onClick={() => generate(p)} className="mono" style={{ cursor: "pointer", borderRadius: 999, padding: "0.32rem 0.7rem", fontSize: "0.66rem", border: "1px solid var(--hairline-strong)", background: "transparent", color: "var(--text-dim)" }}>{p}</button>
          ))}
        </div>
      </div>

      <div role="status" aria-live="polite" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>
        {cfg ? `Generated a ${cfg.theme} ${cfg.layout} checkout in ${cfg.currency} with ${cfg.methods.join(", ")}.` : ""}
      </div>

      {!cfg ? (
        <p className="faint" style={{ fontSize: "var(--text-sm)", marginTop: "1.4rem" }}>Type a checkout — theme, layout, currency, methods, subscription — and Clover generates it. Natural language in, production-ready Clover checkout out.</p>
      ) : (
        <div className="gen-grid" style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: "1.4rem", marginTop: "1.4rem", alignItems: "start" }}>
          {/* live preview */}
          <div className="card" style={{ padding: 0, overflow: "hidden" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.55rem 0.9rem", borderBottom: "1px solid var(--hairline)", background: "var(--bg-deep)" }}>
              <span className="mono faint" style={{ fontSize: "0.6rem" }}>live preview · {cfg.theme} · {cfg.layout} · {cfg.currency}</span>
              <span className="mono" style={{ marginLeft: "auto", fontSize: "0.55rem", color: "var(--green-bright)" }}>● Clover Gateway</span>
            </div>
            <CheckoutPreview cfg={cfg} />
          </div>

          {/* embed snippet */}
          <div className="card" style={{ padding: "1.1rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span className="eyebrow">Embed snippet</span>
              <button onClick={copy} className="btn" aria-label={copied ? "Embed snippet copied" : "Copy embed snippet"} style={{ padding: "0.35rem 0.7rem", fontSize: "0.66rem" }}>{copied ? "Copied ✓" : "Copy"}</button>
            </div>
            <pre style={{ marginTop: "1rem", background: "var(--bg-deep)", border: "1px solid var(--hairline)", borderRadius: 8, padding: "0.9rem", fontSize: "0.64rem", fontFamily: "var(--font-mono)", color: "var(--text-dim)", overflowX: "auto", whiteSpace: "pre-wrap", wordBreak: "break-word", lineHeight: 1.7 }}>{embedSnippet(cfg)}</pre>
            <p className="dim" style={{ margin: "0.9rem 0 0", fontSize: "var(--text-sm)" }}>Paste it anywhere — the checkout runs on <strong style={{ color: "var(--text)" }}>Clover Gateway + Clover Payment</strong>, issuer-aware, with self-healing declines. One sentence in; a production checkout out.</p>
          </div>
        </div>
      )}

      <style>{`@media (max-width: 880px){ .gen-grid { grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}

function CheckoutPreview({ cfg }: { cfg: GenConfig }) {
  const sym = CUR[cfg.currency] ?? "$";
  const amount = cfg.recurring ? `${sym}29.00 / mo` : `${sym}42.00`;
  // theme-aware foreground — light/holiday render on a white surface (near-black ink);
  // neon/dark themes render on a near-black surface and need light ink so text stays legible.
  const isLight = cfg.theme === "light" || cfg.theme === "holiday";
  const label = isLight ? "var(--text-faint)" : "oklch(74% 0.02 160)";
  const priceColor = isLight ? "var(--green)" : cfg.accent;
  const base = isLight ? "var(--text)" : "oklch(96% 0.01 160)";
  const fieldBorder = isLight ? "var(--hairline-strong)" : "oklch(100% 0 0 / 0.2)";

  const fields = (
    <div style={{ display: "grid", gap: "0.5rem" }}>
      <PreviewField label="Card number" value="4242 4242 4242 4242" accent={cfg.accent} labelColor={label} text={base} />
      <div style={{ display: "flex", gap: "0.5rem" }}>
        <PreviewField label="Exp" value="12 / 34" accent={cfg.accent} labelColor={label} text={base} />
        <PreviewField label="CVV" value="123" accent={cfg.accent} labelColor={label} text={base} />
      </div>
    </div>
  );
  const summary = (
    <div>
      <div className="mono" style={{ fontSize: "0.58rem", letterSpacing: "0.1em", color: label }}>{cfg.headline.toUpperCase()}</div>
      <div className="numeral" style={{ fontSize: "var(--text-h2)", color: priceColor, lineHeight: 1.1, marginTop: "0.3rem" }}>{amount}</div>
      {cfg.recurring && <div className="mono" style={{ fontSize: "0.6rem", marginTop: "0.2rem", color: label }}>{cfg.recurring} · card on file</div>}
      <div style={{ display: "flex", gap: "0.35rem", flexWrap: "wrap", marginTop: "0.8rem" }}>
        {cfg.methods.map((m) => (
          <span key={m} className="mono" style={{ fontSize: "0.6rem", padding: "0.2rem 0.5rem", borderRadius: 4, border: `1px solid ${fieldBorder}`, color: base }}>{m}</span>
        ))}
      </div>
    </div>
  );
  const cta = <button style={{ width: "100%", marginTop: "1rem", padding: "0.8rem", borderRadius: cfg.theme === "neon" ? "40% 60% 55% 45%" : 8, border: "none", cursor: "pointer", background: cfg.accent, color: "oklch(15% 0.02 158)", fontWeight: 800, fontFamily: "var(--font-display)", fontSize: "1rem", boxShadow: `0 0 24px -8px ${cfg.accent}` }}>{cfg.cta}</button>;

  return (
    <div style={{ padding: "1.3rem", background: isLight ? "var(--raised)" : "oklch(11% 0.018 158)", color: base }}>
      {cfg.layout === "wizard" && (
        <div style={{ display: "flex", gap: "0.4rem", marginBottom: "1rem" }}>
          {["Details", "Payment"].map((t, i) => (
            <span key={t} className="mono" style={{ fontSize: "0.62rem", padding: "0.3rem 0.7rem", borderRadius: 5, border: `1px solid ${i === 1 ? priceColor : fieldBorder}`, color: i === 1 ? priceColor : base }}>{i + 1}. {t}</span>
          ))}
        </div>
      )}
      {cfg.layout === "two-column" ? (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.2rem", alignItems: "start" }}>
          {summary}
          <div>{fields}{cta}</div>
        </div>
      ) : (
        <div>{summary}<div style={{ marginTop: "1rem" }}>{fields}</div>{cta}</div>
      )}
      <div className="mono" style={{ marginTop: "0.9rem", fontSize: "0.58rem", color: label }}>powered by Clover Gateway + Clover Payment</div>
    </div>
  );
}

function PreviewField({ label, value, accent, labelColor, text }: { label: string; value: string; accent: string; labelColor: string; text: string }) {
  return (
    <div style={{ flex: 1 }}>
      <div className="mono" style={{ fontSize: "0.54rem", letterSpacing: "0.08em", color: labelColor, marginBottom: "0.2rem" }}>{label.toUpperCase()}</div>
      <div className="mono" style={{ background: "oklch(50% 0.02 160 / 0.12)", border: `1px solid ${accent}`, borderRadius: 5, padding: "0.5rem 0.6rem", fontSize: "0.72rem", color: text }}>{value}</div>
    </div>
  );
}
