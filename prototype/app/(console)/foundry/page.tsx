import Link from "next/link";
import { PageHead, Card, Eyebrow, Pill } from "@/components/UI";
import { Reveal } from "@/components/Reveal";
import { VerticalExplorer } from "@/components/VerticalExplorer";
import { FOUNDRY_SUB, FOUNDRY_WEDGE, FOUNDRY_AGENTS, FOUNDRY_GROWTH } from "@/lib/foundry";

export default function Foundry() {
  return (
    <>
      <PageHead
        n="11"
        eyebrow="Foundry · Integration Agent"
        title={<>Clover gives a merchant the parts. <span className="gradient-text">Foundry builds the store.</span></>}
        lead={FOUNDRY_SUB}
      />

      {/* the supply-side framing */}
      <section className="wrap section" style={{ paddingTop: "1rem" }}>
        <Reveal>
          <Card className="pad-lg frame" style={{ borderRadius: "var(--radius-xl)", background: "linear-gradient(150deg, oklch(20% 0.05 152 / 0.45), oklch(18% 0.03 192 / 0.4))" }}>
            <Eyebrow>Two engines, one goal</Eyebrow>
            <p style={{ fontSize: "var(--text-h3)", fontFamily: "var(--font-display)", lineHeight: 1.3, margin: "1rem 0 0", letterSpacing: "-0.01em" }}>
              The demand engine makes Clover&rsquo;s existing merchants transactable by AI agents. The supply engine — <strong className="gradient-text">Foundry</strong> — stands up brand-new online stores for merchants who don&rsquo;t have one. Both grow card-not-present volume; together they turn Clover&rsquo;s POS base into an omnichannel, agent-ready network.
            </p>
          </Card>
        </Reveal>
      </section>

      {/* the wedge */}
      <section className="wrap section" style={{ paddingTop: 0 }}>
        <Eyebrow>The wedge</Eyebrow>
        <div className="grid grid-2" style={{ marginTop: "1.6rem" }}>
          {FOUNDRY_WEDGE.map((w, i) => (
            <Reveal key={w.title} delay={i * 70}>
              <Card hover style={{ height: "100%" }}>
                <Pill tone={w.tone}>{`0${i + 1}`}</Pill>
                <h3 style={{ margin: "1rem 0 0.6rem", fontSize: "var(--text-lg)" }}>{w.title}</h3>
                <p className="dim" style={{ margin: 0 }}>{w.body}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      {/* two ways to launch */}
      <section className="wrap section" style={{ paddingTop: 0 }}>
        <Eyebrow>Two ways to launch — both end on Clover</Eyebrow>
        <div className="grid grid-2" style={{ marginTop: "1.6rem" }}>
          <Reveal>
            <Card hover className="frame" style={{ height: "100%" }}>
              <Pill tone="green">Version 2 · build on Clover</Pill>
              <h3 style={{ margin: "1rem 0 0.6rem", fontSize: "var(--text-lg)" }}>Clover Store Builder</h3>
              <p className="dim" style={{ margin: 0 }}>Merchant has no store yet. Name + vertical + theme → a complete website running <strong style={{ color: "var(--text)" }}>completely on Clover</strong>: storefront, Clover Gateway, Clover Payment, inventory, agents.</p>
              <Link className="btn primary" href="/builder" style={{ marginTop: "1.2rem" }}>Open the builder →</Link>
            </Card>
          </Reveal>
          <Reveal delay={80}>
            <Card hover className="frame" style={{ height: "100%" }}>
              <Pill tone="teal">Version 1 · Shopify connector</Pill>
              <h3 style={{ margin: "1rem 0 0.6rem", fontSize: "var(--text-lg)" }}>Shopify × Clover</h3>
              <p className="dim" style={{ margin: 0 }}>Merchant is already on Shopify. The connector syncs catalog, inventory and orders, then installs <strong style={{ color: "var(--text)" }}>Clover Gateway + Clover Payment</strong> on checkout — same storefront, Clover-powered payments.</p>
              <Link className="btn" href="/connect" style={{ marginTop: "1.2rem" }}>Open the connector →</Link>
            </Card>
          </Reveal>
        </div>
      </section>

      {/* 13 verticals + store requirements */}
      <section className="wrap section" style={{ paddingTop: 0 }}>
        <Eyebrow>13 verticals — pick one to see its store requirements</Eyebrow>
        <p className="lead" style={{ maxWidth: 760, margin: "1rem 0 1.8rem" }}>
          Archetype-driven, ordered by Clover&rsquo;s native strength gradient. Each shows the store pages, fulfillment, payment methods, the Foundry modules that fill Clover&rsquo;s gaps — and opens a real demo store.
        </p>
        <Reveal><VerticalExplorer /></Reveal>
      </section>

      {/* the agent crew */}
      <section className="wrap section" style={{ paddingTop: 0 }}>
        <Eyebrow>The build crew — a dynamic agentic workflow</Eyebrow>
        <div className="grid grid-3" style={{ marginTop: "1.6rem" }}>
          {FOUNDRY_AGENTS.map((a, i) => (
            <Reveal key={a.id} delay={(i % 3) * 60}>
              <Card style={{ height: "100%" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.6rem" }}>
                  <strong style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-base)" }}>{a.name}</strong>
                  <span className="mono" style={{ fontSize: "0.55rem", color: "var(--text-mute)", letterSpacing: "0.08em", textAlign: "right" }}>
                    {a.archetypes === "all" ? "ALL" : a.archetypes.map((x) => x.slice(0, 4).toUpperCase()).join(" ")}
                  </span>
                </div>
                <p className="dim" style={{ margin: "0.5rem 0 0", fontSize: "var(--text-sm)" }}>{a.role}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      {/* how it grows */}
      <section className="wrap section" style={{ paddingTop: 0 }}>
        <Eyebrow>How it grows Clover&rsquo;s base &amp; CNP</Eyebrow>
        <div className="grid grid-4" style={{ marginTop: "1.6rem" }}>
          {FOUNDRY_GROWTH.map((g, i) => (
            <Reveal key={g.label} delay={i * 70}>
              <Card style={{ height: "100%" }}>
                <div className="numeral" style={{ fontSize: "var(--text-h3)", color: `var(--${g.tone === "amber" ? "amber" : g.tone === "violet" ? "violet" : g.tone}${g.tone === "amber" || g.tone === "violet" ? "" : "-bright"})` }}>{g.stat}</div>
                <div className="mono faint" style={{ fontSize: "0.6rem", letterSpacing: "0.12em", textTransform: "uppercase", margin: "0.5rem 0 0.5rem" }}>{g.label}</div>
                <p className="dim" style={{ margin: 0, fontSize: "var(--text-sm)" }}>{g.note}</p>
              </Card>
            </Reveal>
          ))}
        </div>
        <div style={{ marginTop: "2rem", display: "flex", gap: "0.8rem", flexWrap: "wrap" }}>
          <Link className="btn primary" href="/launch">▶ Run the launch demo →</Link>
          <Link className="btn" href="/">The demand engine →</Link>
        </div>
      </section>
    </>
  );
}
