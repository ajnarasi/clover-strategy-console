"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export interface Route { href: string; label: string; n: string; track: "demand" | "supply" }

export const ROUTES: Route[] = [
  { href: "/", label: "No-Show", n: "01", track: "demand" },
  { href: "/thesis", label: "Thesis", n: "02", track: "demand" },
  { href: "/how-it-works", label: "How", n: "03", track: "demand" },
  { href: "/demo", label: "Demo", n: "04", track: "demand" },
  { href: "/agents", label: "Agents", n: "05", track: "demand" },
  { href: "/merchant", label: "Cockpit", n: "06", track: "demand" },
  { href: "/cnp-model", label: "CNP", n: "07", track: "demand" },
  { href: "/landscape", label: "Landscape", n: "08", track: "demand" },
  { href: "/build-vs-partner", label: "Build/Partner", n: "09", track: "demand" },
  { href: "/roadmap", label: "Roadmap", n: "10", track: "demand" },
  { href: "/foundry", label: "Lab", n: "11", track: "supply" },
  { href: "/onboarding", label: "Onboarding", n: "12", track: "supply" },
  { href: "/gen-checkout", label: "Gen Checkout", n: "13", track: "supply" },
  { href: "/checkout-chat", label: "Checkout Copilot", n: "14", track: "supply" },
  { href: "/connect", label: "Connect", n: "15", track: "supply" },
];

export function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  const linkStyle = (active: boolean): React.CSSProperties => ({
    fontFamily: "var(--font-mono)",
    fontSize: "0.7rem",
    fontWeight: 600,
    letterSpacing: "0.04em",
    textTransform: "uppercase",
    padding: "0.32rem 0.5rem",
    borderRadius: 3,
    textDecoration: "none",
    color: active ? "oklch(13% 0.02 158)" : "var(--text-dim)",
    background: active ? "linear-gradient(120deg, var(--green), var(--teal))" : "transparent",
    transition: "color 150ms, background 150ms",
    whiteSpace: "nowrap",
  });

  return (
    <header
      style={{
        position: "sticky", top: 0, zIndex: 50,
        backdropFilter: "blur(20px) saturate(1.3)", WebkitBackdropFilter: "blur(20px) saturate(1.3)",
        background: "oklch(11% 0.018 158 / 0.82)", borderBottom: "1px solid var(--hairline-strong)",
      }}
    >
      <div className="wrap" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", minHeight: 58, gap: "1rem" }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: "0.6rem", textDecoration: "none", flexShrink: 0 }}>
          <span aria-hidden style={{ width: 22, height: 22, borderRadius: 4, background: "linear-gradient(135deg, var(--green), var(--teal))", boxShadow: "var(--glow)" }} />
          <span style={{ fontFamily: "var(--font-numeral)", fontWeight: 800, letterSpacing: "0.02em", color: "var(--text)", fontSize: "0.82rem" }}>
            CLOVER<span style={{ color: "var(--green-bright)" }}>AGENT</span>
          </span>
          <span className="mono" style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: "0.58rem", letterSpacing: "0.14em", color: "var(--green-bright)", border: "1px solid var(--hairline-strong)", borderRadius: 3, padding: "0.15rem 0.4rem" }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--green-bright)", boxShadow: "0 0 8px var(--green-bright)" }} /> ONLINE
          </span>
        </Link>

        {/* desktop nav */}
        <nav aria-label="Sections" className="nav-desktop" style={{ display: "flex", gap: "0.12rem", flexWrap: "wrap", justifyContent: "flex-end", alignItems: "center" }}>
          {ROUTES.map((r, i) => {
            const active = path === r.href;
            const prev = ROUTES[i - 1];
            const groupBreak = prev && prev.track !== r.track;
            return (
              <span key={r.href} style={{ display: "inline-flex", alignItems: "center" }}>
                {groupBreak && (
                  <span aria-hidden className="mono" style={{ color: "var(--teal)", fontSize: "0.62rem", margin: "0 0.5rem 0 0.3rem", letterSpacing: "0.1em" }}>▹ SUPPLY</span>
                )}
                <Link href={r.href} aria-current={active ? "page" : undefined} style={linkStyle(active)}>{r.label}</Link>
              </span>
            );
          })}
        </nav>

        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-label="Toggle navigation"
          onClick={() => setOpen((v) => !v)}
          style={{ display: "none", background: "transparent", border: "1px solid var(--hairline-strong)", borderRadius: 4, color: "var(--text)", padding: "0.4rem 0.7rem", cursor: "pointer", fontFamily: "var(--font-mono)", fontSize: "0.72rem", textTransform: "uppercase" }}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav aria-label="Sections" className="nav-mobile" style={{ display: "none", flexDirection: "column", padding: "0.5rem 1.1rem 1rem", borderTop: "1px solid var(--hairline)" }}>
          {ROUTES.map((r, i) => {
            const active = path === r.href;
            const prev = ROUTES[i - 1];
            const groupBreak = !prev || prev.track !== r.track;
            return (
              <span key={r.href}>
                {groupBreak && (
                  <div className="mono" style={{ fontSize: "0.6rem", letterSpacing: "0.16em", color: "var(--teal)", padding: "0.7rem 0.4rem 0.3rem" }}>
                    {r.track === "demand" ? "▸ AGENTIC DEMAND" : "▸ STOREFRONT SUPPLY"}
                  </div>
                )}
                <Link
                  href={r.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  style={{ fontFamily: "var(--font-mono)", fontSize: "0.8rem", fontWeight: 600, textTransform: "uppercase", padding: "0.55rem 0.4rem", textDecoration: "none", color: active ? "var(--green-bright)" : "var(--text-dim)", borderBottom: "1px solid var(--hairline)", display: "flex", gap: "0.7rem" }}
                >
                  <span className="faint">{r.n}</span> {r.label}
                </Link>
              </span>
            );
          })}
        </nav>
      )}

      <style>{`
        @media (max-width: 1180px) {
          .nav-desktop { display: none !important; }
          .nav-toggle { display: inline-block !important; }
          .nav-mobile { display: flex !important; }
        }
      `}</style>
    </header>
  );
}
