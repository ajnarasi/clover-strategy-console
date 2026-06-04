import Link from "next/link";
import { Card, Eyebrow, Pill, Stat, SectionHeader } from "@/components/UI";
import { Reveal } from "@/components/Reveal";
import { Counter } from "@/components/Counter";
import { NoShowMeter } from "@/components/NoShowMeter";
import { HEADLINE, SUBHEAD, URGENCY, MECHANISMS } from "@/lib/copy";

export default function Home() {
  return (
    <>
      {/* ---------- hero ---------- */}
      <section className="wrap" style={{ paddingTop: "clamp(3rem, 8vw, 6.5rem)", paddingBottom: "2rem" }}>
        <Eyebrow>CloverAgent · Agentic commerce for Clover</Eyebrow>
        <h1 style={{ marginTop: "1.4rem", maxWidth: 1040, fontSize: "var(--text-hero)" }}>
          In the agent channel, <span className="gradient-text">Clover is a no-show.</span>
        </h1>
        <p className="lead" style={{ maxWidth: 720, marginTop: "1.6rem" }}>{SUBHEAD}</p>

        <div style={{ display: "flex", gap: "0.8rem", marginTop: "2rem", flexWrap: "wrap" }}>
          <Link className="btn primary" href="/demo">▶ See the live agent checkout</Link>
          <Link className="btn" href="/thesis">The thesis</Link>
          <Link className="btn" href="/roadmap">The ask</Link>
        </div>
      </section>

      {/* ---------- the gap, in numbers ---------- */}
      <section className="wrap section" style={{ paddingTop: "2rem" }}>
        <div className="grid grid-4">
          <Reveal><Card><Stat value={<Counter to={910} suffix="K" />} label="Clover merchants" tone="green" sub="~$300B GPV (2025)" /></Card></Reveal>
          <Reveal delay={70}><Card><Stat value="$0" label="Agent-channel CNP today" tone="red" sub="No feed. No endpoint. A no-show." /></Card></Reveal>
          <Reveal delay={140}><Card><Stat value={<><Counter to={11} suffix="×" /></>} label="Shopify AI orders, YoY" tone="amber" sub="On-by-default since Mar 2026" /></Card></Reveal>
          <Reveal delay={210}><Card><Stat value="2" label="Signed agentic rails" tone="teal" sub="Visa + Mastercard, Dec 2025" /></Card></Reveal>
        </div>
        <p className="faint mono" style={{ fontSize: "var(--text-micro)", marginTop: "1.2rem", letterSpacing: "0.06em" }}>
          FIGURES ILLUSTRATIVE / DIRECTIONAL · MERCHANT &amp; GPV COUNTS TO CONFIRM AGAINST FISERV EARNINGS · SEE RESEARCH-BRIEF
        </p>
      </section>

      {/* ---------- dead-end meter ---------- */}
      <section className="wrap section" style={{ paddingTop: 0 }}>
        <Reveal><NoShowMeter /></Reveal>
      </section>

      {/* ---------- urgency ---------- */}
      <section className="wrap section" style={{ paddingTop: 0 }}>
        <Reveal>
          <Card className="pad-lg" style={{ borderRadius: "var(--radius-xl)" }}>
            <Eyebrow>Why now</Eyebrow>
            <p style={{ fontSize: "var(--text-h3)", fontFamily: "var(--font-display)", lineHeight: 1.25, margin: "1rem 0 0", maxWidth: 980, letterSpacing: "-0.01em" }}>
              {URGENCY}
            </p>
          </Card>
        </Reveal>
      </section>

      {/* ---------- three mechanisms ---------- */}
      <section className="wrap section" style={{ paddingTop: 0 }}>
        <SectionHeader
          eyebrow="How it grows CNP"
          title={<>Three auditable ways agent commerce grows <span className="gradient-text">card-not-present</span> volume</>}
          lead="We model each separately — so the cannibalization question has an honest answer, not a hand-wave."
        />
        <div className="grid grid-3" style={{ marginTop: "2rem" }}>
          {MECHANISMS.map((m, i) => (
            <Reveal key={m.key} delay={i * 80}>
              <Card hover style={{ height: "100%" }}>
                <Pill tone={m.tone}>{`0${i + 1}`}</Pill>
                <h3 style={{ margin: "1rem 0 0.6rem" }}>{m.label}</h3>
                <p className="dim" style={{ margin: 0 }}>{m.body}</p>
              </Card>
            </Reveal>
          ))}
        </div>
        <div style={{ marginTop: "2rem", display: "flex", gap: "0.8rem", flexWrap: "wrap" }}>
          <Link className="btn primary" href="/thesis">Read the PayFac-underneath thesis →</Link>
          <Link className="btn" href="/cnp-model">Run the CNP growth model →</Link>
        </div>
      </section>
    </>
  );
}
