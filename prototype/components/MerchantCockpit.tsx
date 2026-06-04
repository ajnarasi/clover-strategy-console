"use client";

import { useState } from "react";

interface Order { id: string; agent: string; item: string; cents: number; }

const SEED: Order[] = [
  { id: "ord_4471", agent: "ChatGPT", item: "2× Al Pastor + Queso", cents: 1245 },
  { id: "ord_4468", agent: "Gemini", item: "Reorder · weekly beans", cents: 3600 },
  { id: "ord_4462", agent: "Copilot", item: "3× Taco + Chips", cents: 980 },
];

const NEXT: Order[] = [
  { id: "ord_4475", agent: "ChatGPT", item: "Burrito Bowl + Guac", cents: 1490 },
  { id: "ord_4476", agent: "Gemini", item: "2× Al Pastor", cents: 850 },
  { id: "ord_4477", agent: "Copilot", item: "Family pack", cents: 2620 },
];

const usd = (c: number) => `$${(c / 100).toFixed(2)}`;

export function MerchantCockpit() {
  const [orders, setOrders] = useState<Order[]>(SEED);
  const [extra, setExtra] = useState(0);

  const total = orders.reduce((a, o) => a + o.cents, 0);

  const addOrder = () => {
    if (extra >= NEXT.length) return;
    setOrders((o) => [NEXT[extra], ...o]);
    setExtra((e) => e + 1);
  };

  return (
    <div className="cockpit-grid" style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: "1.4rem", alignItems: "start" }}>
      {/* left: order feed */}
      <div className="card pad-lg">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.8rem" }}>
          <div>
            <span className="eyebrow">Casa Rosa Taqueria · agent channel</span>
            <p className="faint" style={{ margin: "0.5rem 0 0", fontSize: "var(--text-sm)" }}>The merchant did nothing to enable any of this.</p>
          </div>
          <div style={{ textAlign: "right" }}>
            <div className="mono faint" style={{ fontSize: "var(--text-micro)", letterSpacing: "0.1em" }}>CNP TODAY</div>
            <div className="tnum gradient-text" style={{ fontFamily: "var(--font-numeral)", fontWeight: 700, fontSize: "var(--text-h3)" }}>{usd(total)}</div>
          </div>
        </div>

        <div style={{ marginTop: "1.4rem", display: "grid", gap: "0.6rem" }}>
          {orders.map((o, i) => (
            <div key={o.id + i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.75rem 0.9rem", borderRadius: 10, border: "1px solid var(--hairline)", background: i === 0 && extra > 0 ? "oklch(24% 0.06 152 / 0.4)" : "transparent", transition: "background 300ms" }}>
              <div>
                <div className="mono" style={{ fontSize: "0.72rem", color: "var(--text)" }}>{o.id} · <span style={{ color: "oklch(82% 0.13 285)" }}>{o.agent}</span></div>
                <div className="faint" style={{ fontSize: "var(--text-sm)" }}>{o.item}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div className="tnum" style={{ fontFamily: "var(--font-mono)", color: "var(--text)" }}>{usd(o.cents)}</div>
                <span className="mono" style={{ fontSize: "0.6rem", color: "var(--green-bright)" }}>● CNP · settled</span>
              </div>
            </div>
          ))}
        </div>

        <button className="btn primary" onClick={addOrder} disabled={extra >= NEXT.length} style={{ marginTop: "1.2rem", width: "100%" }}>
          {extra >= NEXT.length ? "All caught up" : "▶ Simulate the next agent order"}
        </button>
      </div>

      {/* right: agent activity */}
      <div style={{ display: "grid", gap: "1rem" }}>
        <ActivityCard
          tone="oklch(82% 0.13 285)"
          agent="Concierge"
          badge="REAL"
          did="Answered ChatGPT: guacamole is out — offered queso per policy."
          meta="grounded in the live feed · confidence 0.96"
        />
        <ActivityCard
          tone="var(--teal-bright)"
          agent="Reorder"
          badge="sim"
          did="Proposed a weekly bean subscription to a returning customer — pending their confirmation."
          meta="within standing mandate · max_per_period set"
        />
        <ActivityCard
          tone="var(--green-bright)"
          agent="Growth"
          badge="sim"
          did="Suggested a 'chips + queso' bundle (peers see +18% attach) and extending feed hours to 23:00 Fri/Sat."
          meta="read-and-recommend · merchant approves changes"
        />
        <div className="card" style={{ padding: "1rem 1.3rem" }}>
          <p className="dim" style={{ margin: 0, fontSize: "var(--text-sm)" }}>
            This is the stickiness layer. &ldquo;Agent-ready&rdquo; earns the order; <strong style={{ color: "var(--text)" }}>&ldquo;agent-operated&rdquo;</strong> keeps the merchant — and lifts NRR.
          </p>
        </div>
      </div>

      <style>{`@media (max-width: 880px){ .cockpit-grid { grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}

function ActivityCard({ tone, agent, badge, did, meta }: { tone: string; agent: string; badge: string; did: string; meta: string }) {
  return (
    <div className="card" style={{ padding: "1.1rem 1.3rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span className="mono" style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: tone }}>{agent} agent</span>
        <span className={`pill ${badge === "REAL" ? "green" : ""}`} style={{ transform: "scale(0.85)" }}>{badge === "REAL" ? "● REAL" : "○ sim"}</span>
      </div>
      <p style={{ margin: "0.6rem 0 0", color: "var(--text)", fontSize: "var(--text-sm)" }}>{did}</p>
      <p className="faint mono" style={{ margin: "0.5rem 0 0", fontSize: "0.62rem", letterSpacing: "0.04em" }}>{meta}</p>
    </div>
  );
}
