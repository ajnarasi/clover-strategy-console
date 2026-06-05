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
      <div style={{ background: isShopify ? "linear-gradient(90deg, oklch(58% 0.16 150 / 0.22), oklch(18% 0.04 192 / 0.6))" : "linear-gradient(90deg, oklch(20% 0.05 158 / 0.9), oklch(18% 0.04 192 / 0.7))", borderBottom: "1px solid var(--hairline-strong)" }}>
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

      {/* store header */}
      <header className="wrap" style={{ paddingTop: "clamp(2rem,5vw,3.5rem)", paddingBottom: "1.5rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.9rem" }}>
          <span style={{ fontSize: "2.4rem", color: accent }}>{vertical.glyph}</span>
          <div>
            <h1 style={{ fontSize: "clamp(2rem,5vw,3.4rem)", margin: 0 }}>{vertical.sample.name}</h1>
            <p className="dim" style={{ margin: "0.2rem 0 0" }}>{vertical.sample.tagline} · {vertical.sample.location}</p>
          </div>
        </div>
        <div style={{ display: "flex", gap: "0.45rem", flexWrap: "wrap", marginTop: "1rem", alignItems: "center" }}>
          <span className={`pill ${isShopify ? "" : "green"}`} style={{ transform: "scale(0.9)", transformOrigin: "left center" }}>{isShopify ? "Shopify × Clover" : "Built on Clover"}</span>
          {vertical.payments.map((p) => (
            <span key={p} className="pill" style={{ transform: "scale(0.9)" }}>{p}</span>
          ))}
        </div>
      </header>

      {/* catalog */}
      <section className="wrap" style={{ paddingBottom: "6rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.7rem", marginBottom: "1.3rem" }}>
          <h2 style={{ fontSize: "var(--text-h3)", margin: 0 }}>{vertical.catalogLabel}</h2>
          {vertical.archetype === "subscription" && (
            <button onClick={() => setRecurring((v) => !v)} aria-pressed={recurring} className="mono" style={{ cursor: "pointer", borderRadius: 5, padding: "0.35rem 0.7rem", fontSize: "0.64rem", border: `1px solid ${recurring ? accent : "var(--hairline-strong)"}`, background: recurring ? "oklch(80% 0.14 192 / 0.12)" : "transparent", color: recurring ? accent : "var(--text-dim)" }}>
              {recurring ? "◉ Subscribe & save (15%)" : "○ One-time"}
            </button>
          )}
        </div>

        <div className="grid grid-2" style={{ gap: "0.9rem" }}>
          {vertical.catalog.map((item) => {
            const price = item.priceCents;
            const subPrice = recurring && price ? Math.round(price * 0.85) : price;
            return (
              <div key={item.name} className="card hover" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem" }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <strong style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-base)" }}>{item.name}</strong>
                    {item.badge && <span className="pill" style={{ transform: "scale(0.82)", color: accent, borderColor: accent }}>{item.badge}</span>}
                  </div>
                  {item.meta && <div className="faint" style={{ fontSize: "var(--text-sm)", marginTop: "0.2rem" }}>{item.meta}</div>}
                  <div className="numeral" style={{ fontSize: "var(--text-lg)", color: accent, marginTop: "0.5rem" }}>
                    {price == null ? <span className="mono" style={{ fontSize: "0.8rem", color: "var(--text-dim)" }}>by request</span> : usd(subPrice!)}
                    {recurring && price != null && <span className="mono faint" style={{ fontSize: "0.6rem", marginLeft: "0.4rem" }}>/ delivery</span>}
                  </div>
                </div>
                <button className="btn primary" onClick={() => add(item, subPrice ?? 0)} style={{ flexShrink: 0 }}>{ctaLabel}</button>
              </div>
            );
          })}
        </div>

        {vertical.archetype === "donation" && (
          <p className="faint" style={{ fontSize: "var(--text-sm)", marginTop: "1rem" }}>Recurring giving + tax-deductible receipt generated at checkout (Foundry donation module).</p>
        )}
        {vertical.archetype === "booking" && (
          <p className="faint" style={{ fontSize: "var(--text-sm)", marginTop: "1rem" }}>Booking shows a date/time picker in production; a 30% deposit is taken now via card-on-file (Foundry booking module).</p>
        )}
      </section>

      {/* sticky cart bar */}
      {count > 0 && (
        <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 60, background: "oklch(11% 0.018 158 / 0.94)", backdropFilter: "blur(14px)", borderTop: "1px solid var(--hairline-strong)" }}>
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
