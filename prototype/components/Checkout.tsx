"use client";

import { useMemo, useState } from "react";
import type { Vertical } from "@/lib/foundry";

export interface CartLine { name: string; priceCents: number; qty: number }

const usd = (c: number) => `$${(c / 100).toFixed(2)}`;

type Method = "card" | "applepay" | "googlepay" | "ach";

const METHOD_LABEL: Record<Method, string> = { card: "Card", applepay: "Apple Pay", googlepay: "Google Pay", ach: "Bank / ACH" };

/** Which payment methods to show, derived from the vertical's payment list. */
function methodsFor(v: Vertical): Method[] {
  const set: Method[] = ["card"];
  const joined = v.payments.join(" ").toLowerCase();
  if (joined.includes("apple")) set.push("applepay");
  if (joined.includes("google")) set.push("googlepay");
  if (joined.includes("ach") || joined.includes("bank")) set.push("ach");
  return set;
}

export function Checkout({ open, onClose, vertical, cart }: { open: boolean; onClose: () => void; vertical: Vertical; cart: CartLine[] }) {
  const methods = useMemo(() => methodsFor(vertical), [vertical]);
  const [method, setMethod] = useState<Method>("card");
  const [phase, setPhase] = useState<"form" | "processing" | "done">("form");

  const subtotal = cart.reduce((a, l) => a + l.priceCents * l.qty, 0);
  const isBooking = vertical.archetype === "booking";
  const isDonation = vertical.archetype === "donation";
  const wantsTip = /tip/i.test(vertical.payments.join(" "));
  const [tipPct, setTipPct] = useState(wantsTip ? 18 : 0);
  const tip = Math.round(subtotal * (tipPct / 100));
  const deposit = isBooking ? Math.round(subtotal * 0.3) : 0;
  const dueNow = isBooking ? deposit : subtotal + tip;

  if (!open) return null;

  const pay = () => {
    setPhase("processing");
    const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(() => setPhase("done"), reduce ? 80 : 1100);
  };

  const reset = () => { setPhase("form"); onClose(); };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Checkout"
      onClick={reset}
      style={{ position: "fixed", inset: 0, zIndex: 100, background: "oklch(8% 0.01 158 / 0.78)", backdropFilter: "blur(6px)", display: "grid", placeItems: "center", padding: "1.2rem" }}
    >
      <div className="card frame" onClick={(e) => e.stopPropagation()} style={{ width: "min(560px, 100%)", maxHeight: "90vh", overflowY: "auto", padding: 0 }}>
        {/* header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1rem 1.3rem", borderBottom: "1px solid var(--hairline)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
            <span className="mono" style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.06em", color: "var(--text)" }}>Clover Ecommerce</span>
            <span className="pill amber" style={{ transform: "scale(0.85)" }}>● TEST MODE</span>
          </div>
          <button onClick={reset} aria-label="Close checkout" className="mono" style={{ background: "transparent", border: "none", color: "var(--text-dim)", cursor: "pointer", fontSize: "1.1rem" }}>✕</button>
        </div>

        {phase === "done" ? (
          <div style={{ padding: "2rem 1.4rem", textAlign: "center" }}>
            <div style={{ width: 56, height: 56, borderRadius: "50%", margin: "0 auto 1rem", display: "grid", placeItems: "center", background: "linear-gradient(135deg, var(--green), var(--teal))", color: "oklch(13% 0.02 158)", fontSize: "1.6rem", fontWeight: 800 }}>✓</div>
            <h3 style={{ margin: "0 0 0.4rem" }}>Payment approved</h3>
            <p className="dim" style={{ margin: "0 0 1.2rem", fontSize: "var(--text-sm)" }}>
              {isBooking ? "Deposit charged" : isDonation ? "Donation received" : "Charged"} {usd(dueNow)} · card-not-present
            </p>
            <div className="mono" style={{ textAlign: "left", background: "var(--bg-deep)", border: "1px solid var(--hairline)", borderRadius: 6, padding: "0.8rem", fontSize: "0.66rem", color: "var(--text-dim)", lineHeight: 1.7 }}>
              <div style={{ color: "var(--green-bright)" }}>POST /v1/charges → 200 OK</div>
              <div>{`{ status:"approved", channel:"ecommerce",`}</div>
              <div>{`  amount:${dueNow}, auth_code:"CLV-A8842",`}</div>
              <div>{`  source:"${method}", cnp:true }`}</div>
            </div>
            <button className="btn primary" onClick={reset} style={{ marginTop: "1.2rem", width: "100%" }}>Done</button>
            <p className="faint mono" style={{ fontSize: "0.58rem", marginTop: "0.8rem" }}>Sandbox: amounts under $100 approve · no real money moves.</p>
          </div>
        ) : (
          <div style={{ padding: "1.3rem 1.4rem" }}>
            {/* order summary */}
            <div style={{ marginBottom: "1.1rem" }}>
              {cart.map((l, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: "var(--text-sm)", padding: "0.25rem 0" }}>
                  <span className="dim">{l.qty}× {l.name}</span>
                  <span className="mono">{usd(l.priceCents * l.qty)}</span>
                </div>
              ))}
              {wantsTip && (
                <div style={{ display: "flex", gap: "0.4rem", alignItems: "center", margin: "0.6rem 0", flexWrap: "wrap" }}>
                  <span className="mono faint" style={{ fontSize: "0.62rem", letterSpacing: "0.1em" }}>TIP</span>
                  {[15, 18, 20, 0].map((p) => (
                    <button key={p} onClick={() => setTipPct(p)} aria-pressed={tipPct === p} className="mono" style={{ cursor: "pointer", borderRadius: 4, padding: "0.25rem 0.55rem", fontSize: "0.66rem", border: `1px solid ${tipPct === p ? "var(--green)" : "var(--hairline-strong)"}`, background: tipPct === p ? "oklch(76% 0.2 150 / 0.15)" : "transparent", color: tipPct === p ? "var(--green-bright)" : "var(--text-dim)" }}>{p === 0 ? "None" : `${p}%`}</button>
                  ))}
                </div>
              )}
              <div style={{ borderTop: "1px solid var(--hairline)", marginTop: "0.6rem", paddingTop: "0.6rem", display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <span className="mono faint" style={{ fontSize: "0.62rem", letterSpacing: "0.1em" }}>{isBooking ? "DEPOSIT DUE NOW (30%)" : "TOTAL"}</span>
                <span className="numeral" style={{ fontSize: "var(--text-h3)", color: "var(--green-bright)" }}>{usd(dueNow)}</span>
              </div>
            </div>

            {/* payment method selector */}
            <div className="mono" style={{ fontSize: "0.6rem", letterSpacing: "0.12em", color: "var(--teal)", marginBottom: "0.5rem" }}>PAYMENT METHOD</div>
            <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap", marginBottom: "1rem" }}>
              {methods.map((m) => (
                <button key={m} onClick={() => setMethod(m)} aria-pressed={method === m} className="mono" style={{ cursor: "pointer", borderRadius: 5, padding: "0.5rem 0.8rem", fontSize: "0.72rem", fontWeight: 600, border: `1px solid ${method === m ? "var(--teal)" : "var(--hairline-strong)"}`, background: method === m ? "oklch(80% 0.14 192 / 0.12)" : "transparent", color: method === m ? "var(--teal-bright)" : "var(--text-dim)" }}>
                  {METHOD_LABEL[m]}
                </button>
              ))}
            </div>

            {/* method bodies */}
            {method === "card" && (
              <div>
                <div className="mono faint" style={{ fontSize: "0.58rem", marginBottom: "0.5rem" }}>Hosted by clover.js · PCI-light fields · test card prefilled</div>
                <Field label="Card number" value="4242 4242 4242 4242" />
                <div style={{ display: "flex", gap: "0.6rem" }}>
                  <Field label="Expiry" value="12 / 34" />
                  <Field label="CVV" value="123" />
                  <Field label="ZIP" value="78701" />
                </div>
              </div>
            )}
            {(method === "applepay" || method === "googlepay") && (
              <div>
                <button onClick={pay} style={{ width: "100%", padding: "0.9rem", borderRadius: 8, border: "none", cursor: "pointer", background: method === "applepay" ? "#000" : "linear-gradient(120deg,#fff,#eee)", color: method === "applepay" ? "#fff" : "#111", fontWeight: 700, fontSize: "1rem", fontFamily: "var(--font-display)" }}>
                  {method === "applepay" ? " Pay" : "G Pay"}
                </button>
                <p className="faint mono" style={{ fontSize: "0.58rem", marginTop: "0.6rem" }}>Wallets run through Clover&rsquo;s iframe / Hosted Checkout (not the REST API) — the Foundry default for wallet-heavy verticals.</p>
              </div>
            )}
            {method === "ach" && (
              <div>
                <Field label="Routing number" value="110000000" />
                <Field label="Account number" value="000123456789" />
                <p className="faint mono" style={{ fontSize: "0.58rem", marginTop: "0.3rem" }}>ACH via TeleCheck (Clover) · test account.</p>
              </div>
            )}

            {method !== "applepay" && method !== "googlepay" && (
              <button className="btn primary" onClick={pay} disabled={phase === "processing"} style={{ width: "100%", marginTop: "1.1rem" }}>
                {phase === "processing" ? "Authorizing…" : `Pay ${usd(dueNow)}`}
              </button>
            )}
            {phase === "processing" && (method === "applepay" || method === "googlepay") && (
              <p className="mono" style={{ textAlign: "center", color: "var(--green-bright)", marginTop: "0.8rem", fontSize: "0.7rem" }}>Authorizing…</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ marginBottom: "0.6rem", flex: 1 }}>
      <div className="mono faint" style={{ fontSize: "0.56rem", letterSpacing: "0.1em", marginBottom: "0.25rem" }}>{label.toUpperCase()}</div>
      <div className="mono" style={{ background: "var(--bg-deep)", border: "1px solid var(--hairline-strong)", borderRadius: 5, padding: "0.55rem 0.7rem", fontSize: "0.78rem", color: "var(--text)" }}>{value}</div>
    </div>
  );
}
