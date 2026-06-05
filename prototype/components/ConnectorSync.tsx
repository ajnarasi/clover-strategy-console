"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { VERTICALS, type Vertical } from "@/lib/foundry";

// Shopify-appropriate verticals (catalog-based).
const SHOPIFY_VERTICALS = VERTICALS.filter((v) => ["products", "subscription", "menu"].includes(v.archetype));

interface SyncStep { dir: "in" | "out" | "both" | "sys"; text: string; ms: number; kind?: "ok" | "log" | "warn" }

function steps(v: Vertical): SyncStep[] {
  const n = v.catalog.length;
  return [
    { dir: "sys", text: `Connecting ${slug(v)}.myshopify.com via OAuth…`, ms: 280 },
    { dir: "sys", text: "Authorized · scopes: read/write products, inventory, orders ✓", ms: 240, kind: "ok" },
    { dir: "in", text: `Reading Shopify catalog — ${n} products`, ms: 300 },
    { dir: "out", text: "Mapping products → Clover /v3 items (item-groups, variants)", ms: 320 },
    { dir: "both", text: "Reconciling inventory — Shopify ↔ Clover stock", ms: 300, kind: "warn" },
    { dir: "out", text: "Subscribing order webhooks — order.created → Clover", ms: 280 },
    { dir: "sys", text: "Installing Clover Gateway on checkout (clover.js)", ms: 300 },
    { dir: "sys", text: "Enabling Clover Payment — /v1/charges · Apple/Google Pay · ACH ✓", ms: 280, kind: "ok" },
    { dir: "sys", text: `✓ Connected — Shopify catalog, Clover checkout. ${n} products live.`, ms: 320, kind: "ok" },
  ];
}
const slug = (v: Vertical) => v.sample.name.toLowerCase().replace(/[^a-z0-9]+/g, "");

const DIR: Record<SyncStep["dir"], { label: string; tone: string }> = {
  in: { label: "SHOPIFY →", tone: "oklch(70% 0.15 150)" },
  out: { label: "→ CLOVER", tone: "var(--teal-bright)" },
  both: { label: "SHOPIFY ⇄ CLOVER", tone: "var(--amber)" },
  sys: { label: "CONNECTOR", tone: "var(--green-bright)" },
};

export function ConnectorSync() {
  const [vId, setVId] = useState(SHOPIFY_VERTICALS[0].id);
  const vertical = useMemo(() => VERTICALS.find((v) => v.id === vId)!, [vId]);
  const log = useMemo(() => steps(vertical), [vertical]);
  const [shown, setShown] = useState(0);
  const [running, setRunning] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const clear = () => { timers.current.forEach((t) => clearTimeout(t)); timers.current = []; };
  useEffect(() => () => clear(), []);
  useEffect(() => { clear(); setShown(0); setRunning(false); }, [vId]);
  const done = shown >= log.length && shown > 0;

  const run = () => {
    clear(); setShown(0); setRunning(true);
    const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let d = 0;
    log.forEach((s, i) => {
      d += reduce ? 50 : Math.max(260, Math.min(640, s.ms + 240));
      timers.current.push(setTimeout(() => { setShown(i + 1); if (i === log.length - 1) setRunning(false); }, d));
    });
  };

  return (
    <div>
      <div className="card" style={{ padding: "1.2rem 1.4rem" }}>
        <span className="eyebrow">Connect a Shopify store</span>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginTop: "1rem" }}>
          {SHOPIFY_VERTICALS.map((v) => {
            const sel = v.id === vId;
            return (
              <button key={v.id} onClick={() => setVId(v.id)} disabled={running} aria-pressed={sel}
                style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", cursor: running ? "not-allowed" : "pointer", borderRadius: 6, padding: "0.45rem 0.7rem", border: `1px solid ${sel ? "var(--green)" : "var(--hairline-strong)"}`, background: sel ? "oklch(22% 0.05 158 / 0.8)" : "transparent", color: sel ? "var(--text)" : "var(--text-dim)" }}>
                <span style={{ color: "var(--green-bright)" }}>{v.glyph}</span>
                <span className="mono" style={{ fontSize: "0.72rem", fontWeight: 600 }}>{v.label}</span>
              </button>
            );
          })}
        </div>
        <div style={{ display: "flex", gap: "1rem", alignItems: "center", flexWrap: "wrap", marginTop: "1.2rem", borderTop: "1px solid var(--hairline)", paddingTop: "1.1rem" }}>
          <span className="mono dim" style={{ fontSize: "var(--text-sm)" }}>{slug(vertical)}.myshopify.com</span>
          <button className="btn primary" onClick={run} disabled={running} style={{ marginLeft: "auto" }}>
            {running ? "Syncing…" : done ? "▶ Re-sync" : "▶ Connect & sync"}
          </button>
          <span className="mono" aria-live="polite" style={{ fontSize: "var(--text-micro)", color: running ? "var(--green-bright)" : done ? "var(--green-bright)" : "var(--text-faint)", letterSpacing: "0.12em" }}>
            {running ? "● SYNCING" : done ? "● CONNECTED" : "○ IDLE"}
          </span>
        </div>
      </div>

      {/* sync visualization */}
      <div className="connect-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr 1fr", gap: "1rem", alignItems: "stretch", marginTop: "1.4rem" }}>
        <SidePanel title="Shopify" sub="storefront + catalog" tone="oklch(70% 0.15 150)" items={vertical.catalog.map((c) => c.name)} active={shown > 1} />
        <div className="card" style={{ padding: "1.1rem", display: "flex", flexDirection: "column" }}>
          <span className="eyebrow">Connector log</span>
          <div aria-live="polite" style={{ marginTop: "0.9rem", fontFamily: "var(--font-mono)", fontSize: "0.7rem", lineHeight: 1.7, display: "grid", gap: "0.25rem", flex: 1 }}>
            {shown === 0 && <span className="faint">Press “Connect &amp; sync” to bridge a Shopify store to Clover and install Clover Gateway + Clover Payment…</span>}
            {log.slice(0, shown).map((s, i) => (
              <div key={i} style={{ display: "flex", gap: "0.55rem" }}>
                <span style={{ color: DIR[s.dir].tone, flexShrink: 0, minWidth: 116, fontSize: "0.58rem", letterSpacing: "0.02em" }}>{DIR[s.dir].label}</span>
                <span style={{ color: s.kind === "ok" ? "var(--green-bright)" : s.kind === "warn" ? "var(--amber)" : "var(--text-dim)", wordBreak: "break-word" }}>{s.text}</span>
              </div>
            ))}
          </div>
        </div>
        <SidePanel title="Clover" sub="catalog · gateway · payment" tone="var(--teal-bright)" items={vertical.catalog.map((c) => c.name)} active={shown > 3} />
      </div>

      {/* result */}
      {done && (
        <div className="card pad-lg frame" style={{ marginTop: "1.4rem", background: "linear-gradient(150deg, oklch(20% 0.05 152 / 0.5), oklch(18% 0.03 192 / 0.4))" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "1rem" }}>
            <div>
              <span className="eyebrow">Connected · Clover checkout live</span>
              <h3 style={{ margin: "0.7rem 0 0.2rem" }}>{vertical.sample.name} on Shopify</h3>
              <span className="mono" style={{ fontSize: "0.74rem", color: "var(--teal-bright)" }}>https://{slug(vertical)}.myshopify.com</span>
            </div>
            <a className="btn primary" href={`/store/${vertical.id}?platform=shopify`} target="_blank" rel="noopener noreferrer">Open Shopify store ↗</a>
          </div>
          <div className="grid grid-4" style={{ marginTop: "1.3rem", gap: "0.9rem" }}>
            <Stat n={`${vertical.catalog.length}`} l="Products synced" />
            <Stat n="live" l="Inventory ⇄" tone="amber" />
            <Stat n="webhook" l="Orders → Clover" tone="teal" />
            <Stat n="Clover" l="Gateway + Payment" tone="green" />
          </div>
          <p className="dim" style={{ margin: "1.2rem 0 0", fontSize: "var(--text-sm)" }}>
            The Shopify storefront keeps its catalog; checkout now runs through <strong style={{ color: "var(--text)" }}>Clover Gateway + Clover Payment</strong>. This is the simulated version — the real connector lives in <span className="mono" style={{ color: "var(--teal-bright)" }}>integrations/shopify-clover</span>.
          </p>
        </div>
      )}

      <style>{`@media (max-width: 900px){ .connect-grid { grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}

function SidePanel({ title, sub, tone, items, active }: { title: string; sub: string; tone: string; items: string[]; active: boolean }) {
  return (
    <div className="card" style={{ padding: "1.1rem", opacity: active ? 1 : 0.6, transition: "opacity 300ms" }}>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
        <strong style={{ fontFamily: "var(--font-display)", color: tone }}>{title}</strong>
        {active && <span className="mono" style={{ fontSize: "0.55rem", color: "var(--green-bright)" }}>● synced</span>}
      </div>
      <div className="mono faint" style={{ fontSize: "0.58rem", letterSpacing: "0.06em", marginTop: "0.2rem" }}>{sub}</div>
      <div style={{ marginTop: "0.9rem", display: "grid", gap: "0.35rem" }}>
        {items.map((it) => (
          <div key={it} className="mono" style={{ fontSize: "0.66rem", color: "var(--text-dim)", padding: "0.35rem 0.5rem", border: "1px solid var(--hairline)", borderRadius: 5 }}>{it}</div>
        ))}
      </div>
    </div>
  );
}

function Stat({ n, l, tone }: { n: string; l: string; tone?: string }) {
  const c = tone === "teal" ? "var(--teal-bright)" : tone === "amber" ? "var(--amber)" : tone === "green" ? "var(--green-bright)" : "var(--text)";
  return (
    <div>
      <div className="numeral" style={{ fontSize: "var(--text-lg)", color: c }}>{n}</div>
      <div className="mono faint" style={{ fontSize: "0.58rem", letterSpacing: "0.1em", textTransform: "uppercase", marginTop: "0.3rem" }}>{l}</div>
    </div>
  );
}
