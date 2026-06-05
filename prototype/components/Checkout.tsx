"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Vertical } from "@/lib/foundry";

export interface CartLine { name: string; priceCents: number; qty: number }
export type Platform = "clover" | "shopify";

const usd = (c: number) => `$${(c / 100).toFixed(2)}`;

type Method = "card" | "applepay" | "googlepay" | "ach";
const METHOD_LABEL: Record<Method, string> = { card: "Card", applepay: "Apple Pay", googlepay: "Google Pay", ach: "Bank / ACH" };

function methodsFor(v: Vertical): Method[] {
  const set: Method[] = ["card"];
  const joined = v.payments.join(" ").toLowerCase();
  if (joined.includes("apple")) set.push("applepay");
  if (joined.includes("google")) set.push("googlepay");
  if (joined.includes("ach") || joined.includes("bank")) set.push("ach");
  return set;
}

// deterministic clv_ token for the demo
const fakeToken = () => "clv_" + "8f2c71a4e9b3".slice(0, 12);

export function Checkout({ open, onClose, vertical, cart, platform = "clover" }: { open: boolean; onClose: () => void; vertical: Vertical; cart: CartLine[]; platform?: Platform }) {
  const methods = useMemo(() => methodsFor(vertical), [vertical]);
  const [method, setMethod] = useState<Method>("card");
  const [phase, setPhase] = useState<"form" | "processing" | "done">("form");
  const [stage, setStage] = useState<0 | 1 | 2>(0); // 0 none, 1 gateway done, 2 payment done
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const dialogRef = useRef<HTMLDivElement>(null);
  const prevFocus = useRef<HTMLElement | null>(null);

  const subtotal = cart.reduce((a, l) => a + l.priceCents * l.qty, 0);
  const isBooking = vertical.archetype === "booking";
  const isDonation = vertical.archetype === "donation";
  const wantsTip = /tip/i.test(vertical.payments.join(" ")) && !isBooking;
  const [tipPct, setTipPct] = useState(18);
  const tip = wantsTip ? Math.round(subtotal * (tipPct / 100)) : 0;
  const deposit = isBooking ? Math.round(subtotal * 0.3) : 0;
  const dueNow = isBooking ? deposit : subtotal + tip;
  const token = fakeToken();

  const clearTimers = () => { timers.current.forEach((t) => clearTimeout(t)); timers.current = []; };

  // unmount cleanup (matches the other animated components)
  useEffect(() => () => clearTimers(), []);

  // focus management + trap + Escape while the dialog is open
  useEffect(() => {
    if (!open) return;
    prevFocus.current = document.activeElement as HTMLElement | null;
    const el = dialogRef.current;
    el?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { reset(); return; }
      if (e.key !== "Tab" || !el) return;
      const focusables = Array.from(el.querySelectorAll<HTMLElement>('button, input, select, a[href], [tabindex]:not([tabindex="-1"])')).filter((n) => !n.hasAttribute("disabled"));
      if (!focusables.length) return;
      const first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); prevFocus.current?.focus?.(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, phase]);

  if (!open) return null;

  const pay = () => {
    clearTimers();
    setPhase("processing"); setStage(0);
    const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const a = reduce ? 30 : 850, b = reduce ? 60 : 1700, c = reduce ? 90 : 2200;
    timers.current.push(setTimeout(() => setStage(1), a)); // Clover Gateway tokenized
    timers.current.push(setTimeout(() => setStage(2), b)); // Clover Payment authorized
    timers.current.push(setTimeout(() => setPhase("done"), c));
  };

  const reset = () => { clearTimers(); setPhase("form"); setStage(0); onClose(); };

  return (
    <div role="dialog" aria-modal="true" aria-label="Checkout" onClick={reset}
      style={{ position: "fixed", inset: 0, zIndex: 100, background: "oklch(8% 0.01 158 / 0.78)", backdropFilter: "blur(6px)", display: "grid", placeItems: "center", padding: "1.2rem" }}>
      <div ref={dialogRef} tabIndex={-1} className="card frame" onClick={(e) => e.stopPropagation()} style={{ width: "min(560px, 100%)", maxHeight: "90vh", overflowY: "auto", padding: 0, outline: "none" }}>
        {/* header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1rem 1.3rem", borderBottom: "1px solid var(--hairline)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", flexWrap: "wrap" }}>
            <span aria-hidden style={{ width: 16, height: 16, borderRadius: 4, background: "linear-gradient(135deg,var(--green),var(--teal))" }} />
            <span className="mono" style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.04em", color: "var(--text)" }}>Clover Gateway · Clover Payment</span>
            <span className="pill amber" style={{ transform: "scale(0.85)" }}>● TEST MODE</span>
          </div>
          <button onClick={reset} aria-label="Close checkout" className="mono" style={{ background: "transparent", border: "none", color: "var(--text-dim)", cursor: "pointer", fontSize: "1.1rem" }}>✕</button>
        </div>

        {phase === "done" ? (
          <div role="status" aria-live="polite" style={{ padding: "1.8rem 1.4rem", textAlign: "center" }}>
            <div style={{ width: 56, height: 56, borderRadius: "50%", margin: "0 auto 1rem", display: "grid", placeItems: "center", background: "linear-gradient(135deg, var(--green), var(--teal))", color: "oklch(13% 0.02 158)", fontSize: "1.6rem", fontWeight: 800 }}>✓</div>
            <h3 style={{ margin: "0 0 0.4rem" }}>Payment approved</h3>
            <p className="dim" style={{ margin: "0 0 1.2rem", fontSize: "var(--text-sm)" }}>
              {isBooking ? "Deposit charged" : isDonation ? "Donation received" : "Charged"} {usd(dueNow)} · card-not-present · {platform === "shopify" ? "Shopify catalog" : "Clover store"}
            </p>
            <div className="mono" style={{ textAlign: "left", background: "var(--bg-deep)", border: "1px solid var(--hairline)", borderRadius: 6, padding: "0.8rem", fontSize: "0.64rem", color: "var(--text-dim)", lineHeight: 1.8, display: "grid", gap: "0.5rem" }}>
              <div>
                <span style={{ color: "var(--green-bright)" }}>① Clover Gateway</span> — card tokenized<br />
                <span style={{ color: "var(--text-faint)" }}>token {token} · {METHOD_LABEL[method]}</span>
              </div>
              <div>
                <span style={{ color: "var(--teal-bright)" }}>② Clover Payment</span> — authorized &amp; settled<br />
                <span style={{ color: "var(--text-faint)" }}>{`POST /v1/charges → 200 · { amount:${dueNow}, auth_code:"CLV-A8842", cnp:true }`}</span>
              </div>
            </div>
            <button className="btn primary" onClick={reset} style={{ marginTop: "1.2rem", width: "100%" }}>Done</button>
            <p className="faint mono" style={{ fontSize: "0.58rem", marginTop: "0.8rem" }}>Simulated · Clover sandbox approves amounts under $100 · no real money moves.</p>
          </div>
        ) : phase === "processing" ? (
          <div role="status" aria-live="polite" style={{ padding: "2rem 1.4rem" }}>
            <span className="eyebrow">Processing on Clover</span>
            <div style={{ display: "grid", gap: "1rem", marginTop: "1.4rem" }}>
              <ProcStep n="①" label="Clover Gateway" detail="Tokenizing card → clv_…" done={stage >= 1} active={stage < 1} tone="var(--green-bright)" />
              <ProcStep n="②" label="Clover Payment" detail="Authorize + settle → auth_code" done={stage >= 2} active={stage === 1} tone="var(--teal-bright)" />
            </div>
          </div>
        ) : (
          <div style={{ padding: "1.3rem 1.4rem" }}>
            {/* order summary */}
            <div style={{ marginBottom: "1.1rem" }}>
              {cart.map((l) => (
                <div key={l.name} style={{ display: "flex", justifyContent: "space-between", fontSize: "var(--text-sm)", padding: "0.25rem 0" }}>
                  <span className="dim">{l.qty}× {l.name}</span><span className="mono">{usd(l.priceCents * l.qty)}</span>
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
            <div className="mono" style={{ fontSize: "0.6rem", letterSpacing: "0.12em", color: "var(--teal-bright)", marginBottom: "0.5rem" }}>PAYMENT METHOD · CLOVER GATEWAY</div>
            <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap", marginBottom: "1rem" }}>
              {methods.map((m) => (
                <button key={m} onClick={() => setMethod(m)} aria-pressed={method === m} className="mono" style={{ cursor: "pointer", borderRadius: 5, padding: "0.5rem 0.8rem", fontSize: "0.72rem", fontWeight: 600, border: `1px solid ${method === m ? "var(--teal)" : "var(--hairline-strong)"}`, background: method === m ? "oklch(80% 0.14 192 / 0.12)" : "transparent", color: method === m ? "var(--teal-bright)" : "var(--text-dim)" }}>
                  {METHOD_LABEL[m]}
                </button>
              ))}
            </div>

            {method === "card" && (
              <div>
                <div className="mono faint" style={{ fontSize: "0.58rem", marginBottom: "0.5rem" }}>Hosted by clover.js (Clover Gateway) · PCI-light · test card prefilled</div>
                <Field label="Card number" value="4242 4242 4242 4242" />
                <div style={{ display: "flex", gap: "0.6rem" }}>
                  <Field label="Expiry" value="12 / 34" /><Field label="CVV" value="123" /><Field label="ZIP" value="78701" />
                </div>
              </div>
            )}
            {(method === "applepay" || method === "googlepay") && (
              <div>
                <button onClick={pay} aria-label={method === "applepay" ? `Pay ${usd(dueNow)} with Apple Pay` : `Pay ${usd(dueNow)} with Google Pay`}
                  style={{ width: "100%", padding: "0.9rem", borderRadius: 8, border: "2px solid var(--hairline-strong)", cursor: "pointer", background: method === "applepay" ? "#000" : "linear-gradient(120deg,#fff,#eee)", color: method === "applepay" ? "#fff" : "#111", fontWeight: 700, fontSize: "1rem", fontFamily: "var(--font-display)" }}>
                  {method === "applepay" ? " Pay" : "G Pay"} · {usd(dueNow)}
                </button>
                <p className="faint mono" style={{ fontSize: "0.58rem", marginTop: "0.6rem" }}>Wallets run through Clover Gateway&rsquo;s iframe / Hosted Checkout (not the REST API).</p>
              </div>
            )}
            {method === "ach" && (
              <div>
                <Field label="Routing number" value="110000000" /><Field label="Account number" value="000123456789" />
                <p className="faint mono" style={{ fontSize: "0.58rem", marginTop: "0.3rem" }}>ACH via TeleCheck (Clover) · test account.</p>
              </div>
            )}

            {method !== "applepay" && method !== "googlepay" && (
              <button className="btn primary" onClick={pay} style={{ width: "100%", marginTop: "1.1rem" }}>Pay {usd(dueNow)} with Clover</button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function ProcStep({ n, label, detail, done, active, tone }: { n: string; label: string; detail: string; done: boolean; active: boolean; tone: string }) {
  return (
    <div style={{ display: "flex", gap: "0.8rem", alignItems: "center", opacity: done || active ? 1 : 0.4, transition: "opacity 200ms" }}>
      <span aria-hidden style={{ width: 26, height: 26, borderRadius: "50%", flexShrink: 0, display: "grid", placeItems: "center", fontSize: "0.7rem", fontWeight: 700, background: done ? "linear-gradient(135deg,var(--green),var(--teal))" : "var(--raised)", color: done ? "oklch(13% 0.02 158)" : "var(--text-dim)", border: "1px solid var(--hairline-strong)", boxShadow: active ? "0 0 12px -1px var(--teal)" : "none" }}>{done ? "✓" : n}</span>
      <div>
        <div className="mono" style={{ fontSize: "0.78rem", fontWeight: 700, color: tone }}>{label}</div>
        <div className="faint mono" style={{ fontSize: "0.64rem" }}>{active ? detail + " …" : done ? "done" : detail}</div>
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
