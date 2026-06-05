"use client";

import Link from "next/link";
import { useState } from "react";
import type { Vertical, StoreItem } from "@/lib/foundry";
import { Checkout, type CartLine, type Platform } from "@/components/Checkout";

const usd = (c: number) => `$${(c / 100).toFixed(2)}`;

const toneVar = (t: string) =>
  t === "teal" ? "var(--teal-bright)" : t === "amber" ? "var(--amber)" : t === "violet" ? "oklch(83% 0.13 285)" : t === "red" ? "oklch(80% 0.16 25)" : "var(--green-bright)";

export function StoreTemplate({ vertical, platform = "clover" }: { vertical: Vertical; platform?: Platform }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [recurring, setRecurring] = useState(false);
  const accent = toneVar(vertical.tone);
  const isShopify = platform === "shopify";

  const add = (item: StoreItem, priceOverride?: number) => {
    const price = priceOverride ?? item.priceCents ?? 0;
    setCart((c) => {
      const idx = c.findIndex((l) => l.name === item.name);
      if (idx >= 0) { const n = [...c]; n[idx] = { ...n[idx], qty: n[idx].qty + 1 }; return n; }
      return [...c, { name: item.name, priceCents: price, qty: 1 }];
    });
  };

  const count = cart.reduce((a, l) => a + l.qty, 0);
  const subtotal = cart.reduce((a, l) => a + l.priceCents * l.qty, 0);
  const ctaLabel = ({ menu: "Add", products: "Add to cart", subscription: "Subscribe", booking: "Book", tickets: "Get tickets", donation: "Give" } as const)[vertical.archetype];

  return (
    <div style={{ minHeight: "100vh" }}>
      {/* demo ribbon */}
      <div style={{ background: isShopify ? "linear-gradient(90deg, oklch(40% 0.16 150 / 0.2), oklch(15% 0.02 192 / 0.5))" : "linear-gradient(90deg, oklch(16% 0.06 158 / 0.85), oklch(14% 0.02 192 / 0.6))", borderBottom: "1px solid var(--hairline-strong)" }}>
        <div className="wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", minHeight: 38, gap: "1rem", flexWrap: "wrap" }}>
          <span className="mono" style={{ fontSize: "0.6rem", letterSpacing: "0.08em", color: "var(--text-dim)" }}>
            <span style={{ color: "var(--green-bright)" }}>●</span> {isShopify
              ? "DEMO · Shopify storefront · checkout by Clover Gateway + Clover Payment · catalog synced from Clover"
              : "DEMO · built completely on Clover · storefront + Clover Gateway + Clover Payment"}
          </span>
          <Link href={isShopify ? "/connect" : "/builder"} className="mono" style={{ fontSize: "0.62rem", color: "var(--teal-bright)", textDecoration: "none" }}>
            {isShopify ? "← back to connector" : "← back to builder"}
          </Link>
        </div>
      </div>

      {/* hero header */}
      <header style={{ position: "relative", overflow: "hidden", borderBottom: "1px solid var(--hairline)" }}>
        <div aria-hidden style={{ position: "absolute", inset: 0, background: `radial-gradient(60% 120% at 12% -10%, color-mix(in oklab, ${accent} 16%, transparent), transparent 60%)`, opacity: 0.6 }} />
        <div className="wrap" style={{ position: "relative", paddingTop: "clamp(2.2rem,5vw,3.6rem)", paddingBottom: "clamp(1.6rem,3vw,2.4rem)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "1.1rem", flexWrap: "wrap" }}>
            <span className="frame" style={{ display: "grid", placeItems: "center", width: 64, height: 64, borderRadius: 12, border: "1px solid var(--hairline-strong)", background: "var(--glass)", fontSize: "2rem", color: accent, boxShadow: `0 0 28px -10px ${accent}` }}>{vertical.glyph}</span>
            <div>
              <h1 style={{ fontSize: "clamp(1.9rem,4.5vw,3.1rem)", margin: 0 }}>{vertical.sample.name}</h1>
              <p className="dim" style={{ margin: "0.25rem 0 0" }}>{vertical.sample.tagline} · {vertical.sample.location}</p>
            </div>
          </div>
          <div style={{ display: "flex", gap: "0.45rem", flexWrap: "wrap", marginTop: "1.2rem", alignItems: "center" }}>
            <span className={`pill ${isShopify ? "" : "green"}`} style={{ transform: "scale(0.92)", transformOrigin: "left center" }}>{isShopify ? "Shopify × Clover" : "Built on Clover"}</span>
            {vertical.payments.map((p) => <span key={p} className="pill" style={{ transform: "scale(0.92)" }}>{p}</span>)}
          </div>
        </div>
      </header>

      {/* catalog */}
      <section className="wrap section" style={{ paddingTop: "2.2rem", paddingBottom: "6rem" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.7rem", marginBottom: "1.6rem", flexWrap: "wrap" }}>
          <span className="eyebrow">{vertical.catalogLabel}</span>
          {vertical.archetype === "subscription" && (
            <button onClick={() => setRecurring((v) => !v)} aria-pressed={recurring} className="mono" style={{ cursor: "pointer", borderRadius: 6, padding: "0.4rem 0.8rem", fontSize: "0.66rem", border: `1px solid ${recurring ? accent : "var(--hairline-strong)"}`, background: recurring ? "oklch(80% 0.14 192 / 0.12)" : "transparent", color: recurring ? accent : "var(--text-dim)" }}>
              {recurring ? "◉ Subscribe & save (15%)" : "○ One-time"}
            </button>
          )}
        </div>

        <div className="grid grid-3" style={{ gap: "1.1rem" }}>
          {vertical.catalog.map((item, i) => {
            const price = item.priceCents;
            const subPrice = recurring && price ? Math.round(price * 0.85) : price;
            return (
              <div key={item.name} className="card hover" style={{ padding: 0, overflow: "hidden", display: "flex", flexDirection: "column" }}>
                {/* image tile */}
                <div aria-hidden style={{ position: "relative", aspectRatio: "5 / 3", background: `radial-gradient(120% 120% at ${20 + (i % 3) * 25}% 20%, color-mix(in oklab, ${accent} 18%, var(--bg-deep)), var(--bg-deep))`, display: "grid", placeItems: "center", borderBottom: "1px solid var(--hairline)" }}>
                  <span style={{ fontSize: "2.6rem", color: accent, opacity: 0.85 }}>{vertical.glyph}</span>
                  {item.badge && <span className="pill" style={{ position: "absolute", top: 10, left: 10, transform: "scale(0.82)", transformOrigin: "left center", color: accent, borderColor: accent }}>{item.badge}</span>}
                </div>
                {/* body */}
                <div style={{ padding: "0.95rem 1rem", display: "flex", flexDirection: "column", flex: 1 }}>
                  <strong style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-base)" }}>{item.name}</strong>
                  {item.meta && <div className="faint" style={{ fontSize: "var(--text-sm)", marginTop: "0.2rem" }}>{item.meta}</div>}
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.6rem", marginTop: "0.9rem" }}>
                    <span className="numeral" style={{ fontSize: "var(--text-lg)", color: accent }}>
                      {price == null ? <span className="mono" style={{ fontSize: "0.78rem", color: "var(--text-dim)" }}>by request</span> : usd(subPrice!)}
                      {recurring && price != null && <span className="mono faint" style={{ fontSize: "0.58rem", marginLeft: "0.35rem" }}>/ ship</span>}
                    </span>
                    <button className="btn primary" onClick={() => add(item, subPrice ?? 0)} style={{ padding: "0.5rem 0.9rem", fontSize: "0.72rem" }}>{ctaLabel}</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {vertical.archetype === "donation" && (
          <p className="faint" style={{ fontSize: "var(--text-sm)", marginTop: "1.2rem" }}>Recurring giving + tax-deductible receipt generated at checkout (Foundry donation module).</p>
        )}
        {vertical.archetype === "booking" && (
          <p className="faint" style={{ fontSize: "var(--text-sm)", marginTop: "1.2rem" }}>Booking shows a date/time picker in production; a 30% deposit is taken now via card-on-file (Foundry booking module).</p>
        )}
      </section>

      {/* sticky cart bar */}
      {count > 0 && (
        <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 60, background: "oklch(9% 0.01 158 / 0.92)", backdropFilter: "blur(16px)", borderTop: "1px solid var(--hairline-strong)", boxShadow: "0 -8px 30px -20px var(--green)" }}>
          <div className="wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", height: 64, gap: "1rem" }}>
            <span className="mono dim" style={{ fontSize: "var(--text-sm)" }}>{count} item{count > 1 ? "s" : ""} · <span className="numeral" style={{ color: accent }}>{usd(subtotal)}</span></span>
            <button className="btn primary" onClick={() => setCheckoutOpen(true)}>Checkout →</button>
          </div>
        </div>
      )}

      <Checkout open={checkoutOpen} onClose={() => setCheckoutOpen(false)} vertical={vertical} cart={cart} platform={platform} />
    </div>
  );
}
