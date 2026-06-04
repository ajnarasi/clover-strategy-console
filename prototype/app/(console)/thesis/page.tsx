import Link from "next/link";
import { PageHead, Card, Eyebrow, Pill } from "@/components/UI";
import { Reveal } from "@/components/Reveal";
import { PILLARS, INCENTIVES, THE_GAP, HEADLINE } from "@/lib/copy";

export default function Thesis() {
  return (
    <>
      <PageHead
        n="02"
        eyebrow="PayFac-Underneath"
        title={<>Clover sits <span className="gradient-text">underneath</span> agentic commerce — the whole base, agent-ready, zero merchant work.</>}
        lead="Ripper's insight: Stripe won the API era; the AI era is won by whoever puts the embedded layer underneath, so the builder does nothing. Replit×Razorpay proved it for vibe-coders. Clover already is that layer for ~910K merchants."
      />

      {/* the gap */}
      <section className="wrap section" style={{ paddingTop: "1rem" }}>
        <Reveal>
          <Card className="pad-lg" style={{ borderRadius: "var(--radius-xl)", background: "linear-gradient(150deg, oklch(22% 0.04 152 / 0.5), oklch(20% 0.03 195 / 0.4))" }}>
            <Eyebrow>The crux</Eyebrow>
            <p style={{ fontSize: "var(--text-h3)", fontFamily: "var(--font-display)", lineHeight: 1.3, margin: "1rem 0 0", letterSpacing: "-0.01em" }}>
              {THE_GAP}
            </p>
          </Card>
        </Reveal>
      </section>

      {/* four pillars */}
      <section className="wrap section" style={{ paddingTop: 0 }}>
        <Eyebrow>Four pillars</Eyebrow>
        <div className="grid grid-2" style={{ marginTop: "1.6rem" }}>
          {PILLARS.map((p, i) => (
            <Reveal key={p.n} delay={i * 70}>
              <Card hover style={{ height: "100%" }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: "0.9rem" }}>
                  <span className="mono" style={{ fontSize: "var(--text-lg)", color: "var(--text-mute)", fontWeight: 700 }}>{p.n}</span>
                  <h3 style={{ margin: 0 }}>{p.title}</h3>
                </div>
                <p className="dim" style={{ margin: "0.9rem 0 0" }}>{p.body}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      {/* before / after */}
      <section className="wrap section" style={{ paddingTop: 0 }}>
        <Eyebrow>The flip</Eyebrow>
        <div className="grid grid-2" style={{ marginTop: "1.6rem", alignItems: "stretch" }}>
          <Reveal>
            <Card style={{ height: "100%", borderColor: "transparent" }}>
              <Pill tone="red">Today · invisible</Pill>
              <ul className="dim" style={{ margin: "1.1rem 0 0", paddingLeft: "1.1rem", lineHeight: 2 }}>
                <li>No agent-readable product feed</li>
                <li>No delegated-payment credential</li>
                <li>No agent-checkout endpoint</li>
                <li>Agent says &ldquo;order tacos near me&rdquo; → Clover merchant absent</li>
              </ul>
            </Card>
          </Reveal>
          <Reveal delay={90}>
            <Card style={{ height: "100%", background: "linear-gradient(150deg, oklch(24% 0.06 152 / 0.6), oklch(22% 0.05 195 / 0.45))" }}>
              <Pill tone="green">CloverAgent · agent-ready by default</Pill>
              <ul style={{ margin: "1.1rem 0 0", paddingLeft: "1.1rem", lineHeight: 2, color: "var(--text)" }}>
                <li>Catalog projected to the agent feed (opt-out)</li>
                <li>Scoped mandate bound to the existing credential</li>
                <li>Agent endpoint on the existing CNP rail</li>
                <li>Agent says &ldquo;order tacos near me&rdquo; → the merchant shows up &amp; gets paid</li>
              </ul>
            </Card>
          </Reveal>
        </div>
      </section>

      {/* incentives */}
      <section className="wrap section" style={{ paddingTop: 0 }}>
        <Eyebrow>Everyone wins — name each incentive</Eyebrow>
        <div className="grid grid-3" style={{ marginTop: "1.6rem" }}>
          {INCENTIVES.map((inc, i) => (
            <Reveal key={inc.party} delay={i * 80}>
              <Card hover style={{ height: "100%" }}>
                <Pill tone={inc.tone}>{inc.party}</Pill>
                <p style={{ margin: "1rem 0 0", color: "var(--text)" }}>{inc.win}</p>
              </Card>
            </Reveal>
          ))}
        </div>
        <div style={{ marginTop: "2rem", display: "flex", gap: "0.8rem", flexWrap: "wrap" }}>
          <Link className="btn primary" href="/how-it-works">See how it works →</Link>
          <Link className="btn" href="/demo">▶ Watch the live demo →</Link>
        </div>
      </section>
    </>
  );
}
