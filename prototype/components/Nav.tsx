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
  { href: "/checkout-chat", label: "Copilot", n: "14", track: "supply" },
  { href: "/connect", label: "Connect", n: "15", track: "supply" },
];

const DEMAND = ROUTES.filter((r) => r.track === "demand");
const SUPPLY = ROUTES.filter((r) => r.track === "supply");

export function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  const link = (r: Route) => (
    <Link
      key={r.href}
      href={r.href}
      aria-current={path === r.href ? "page" : undefined}
      className={`nav-link${path === r.href ? " active" : ""}`}
    >
      {r.label}
    </Link>
  );

  return (
    <header
      style={{
        position: "sticky", top: 0, zIndex: 50,
        backdropFilter: "blur(20px) saturate(1.3)", WebkitBackdropFilter: "blur(20px) saturate(1.3)",
        background: "var(--glass-strong)", borderBottom: "1px solid var(--hairline-strong)",
      }}
    >
      {/* tier 1 — brand strip */}
      <div className="wrap" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", minHeight: 54, gap: "1rem" }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: "0.6rem", textDecoration: "none", flexShrink: 0 }}>
          <span aria-hidden style={{ width: 22, height: 22, borderRadius: 5, background: "linear-gradient(135deg, var(--green), var(--teal))", boxShadow: "var(--shadow-soft)" }} />
          <span style={{ fontFamily: "var(--font-numeral)", fontWeight: 800, letterSpacing: "0.02em", color: "var(--text)", fontSize: "0.82rem" }}>
            CLOVER<span style={{ color: "var(--green-bright)" }}>AGENT</span>
          </span>
          <span className="mono" style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: "0.58rem", letterSpacing: "0.14em", color: "var(--green-bright)", border: "1px solid var(--hairline-strong)", borderRadius: 4, padding: "0.15rem 0.4rem" }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--green-bright)" }} /> ONLINE
          </span>
        </Link>

        <span className="nav-tag mono" aria-hidden style={{ fontSize: "0.6rem", letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--text-faint)" }}>
          Agentic commerce · grow Clover CNP
        </span>

        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-label="Toggle navigation"
          onClick={() => setOpen((v) => !v)}
          style={{ display: "none", background: "transparent", border: "1px solid var(--hairline-strong)", borderRadius: 5, color: "var(--text)", padding: "0.4rem 0.7rem", cursor: "pointer", fontFamily: "var(--font-mono)", fontSize: "0.72rem", textTransform: "uppercase" }}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {/* tier 2 — section tab band, grouped by engine */}
      <nav aria-label="Sections" className="nav-band wrap">
        <span className="nav-group"><span aria-hidden>▸</span> Demand</span>
        {DEMAND.map(link)}
        <span aria-hidden className="nav-div" />
        <span className="nav-group nav-group-supply"><span aria-hidden>▸</span> Supply</span>
        {SUPPLY.map(link)}
      </nav>

      {/* mobile drawer */}
      {open && (
        <nav aria-label="Sections" className="nav-mobile" style={{ display: "none", flexDirection: "column", padding: "0.5rem 1.1rem 1rem", borderTop: "1px solid var(--hairline)" }}>
          {ROUTES.map((r, i) => {
            const active = path === r.href;
            const prev = ROUTES[i - 1];
            const groupBreak = !prev || prev.track !== r.track;
            return (
              <span key={r.href}>
                {groupBreak && (
                  <div className="mono" style={{ fontSize: "0.74rem", fontWeight: 700, letterSpacing: "0.1em", color: r.track === "demand" ? "var(--green)" : "var(--violet)", padding: "0.8rem 0.4rem 0.4rem" }}>
                    {r.track === "demand" ? "▸ AGENTIC DEMAND" : "▸ STOREFRONT SUPPLY"}
                  </div>
                )}
                <Link
                  href={r.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  style={{ fontFamily: "var(--font-mono)", fontSize: "0.8rem", fontWeight: 600, textTransform: "uppercase", padding: "0.55rem 0.4rem", textDecoration: "none", color: active ? "var(--green)" : "var(--text-dim)", borderBottom: "1px solid var(--hairline)", display: "flex", gap: "0.7rem" }}
                >
                  <span className="faint">{r.n}</span> {r.label}
                </Link>
              </span>
            );
          })}
        </nav>
      )}

      <style>{`
        .nav-band {
          display: flex; flex-wrap: wrap; align-items: center;
          gap: 0.3rem 0.22rem;
          padding: 0.45rem 0 0.6rem;
          border-top: 1px solid var(--hairline);
        }
        .nav-group {
          font-family: var(--font-mono); font-size: 0.82rem; font-weight: 700;
          letter-spacing: 0.08em; text-transform: uppercase; color: var(--green);
          display: inline-flex; align-items: center; gap: 0.34rem;
          padding: 0 0.5rem 0 0.1rem;
        }
        .nav-group span[aria-hidden] { color: var(--teal); }
        .nav-group-supply { color: var(--violet); margin-left: 0.1rem; }
        .nav-div {
          width: 1px; height: 18px; background: var(--hairline-strong);
          margin: 0 0.55rem; align-self: center;
        }
        .nav-link {
          font-family: var(--font-mono); font-size: 0.7rem; font-weight: 600;
          letter-spacing: 0.04em; text-transform: uppercase;
          padding: 0.34rem 0.62rem; border-radius: 6px;
          text-decoration: none; white-space: nowrap;
          color: var(--text-dim);
          transition: color 150ms, background 150ms;
        }
        .nav-link:hover { color: var(--green); background: var(--tint-green); }
        .nav-link.active { color: var(--on-accent); background: var(--green-solid); }
        .nav-link.active:hover { color: var(--on-accent); background: var(--green-dim); }

        @media (max-width: 1180px) {
          .nav-band, .nav-tag { display: none !important; }
          .nav-toggle { display: inline-block !important; }
          .nav-mobile { display: flex !important; }
        }
      `}</style>
    </header>
  );
}
