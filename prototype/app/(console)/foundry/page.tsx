import Link from "next/link";
import { PageHead, Card, Eyebrow, Pill } from "@/components/UI";
import { Reveal } from "@/components/Reveal";
import { VerticalExplorer } from "@/components/VerticalExplorer";
import { LabCopilot } from "@/components/LabCopilot";
import { LAB, HERO_STATS, FLOWS, OPS } from "@/lib/lab";
import { FOUNDRY_GROWTH } from "@/lib/foundry";

const toneColor = (t: string) =>
  t === "teal" ? "var(--teal-bright)" : t === "amber" ? "var(--amber)" : t === "violet" ? "var(--violet-bright)" : "var(--green-bright)";

export default function Foundry() {
  const flows = FLOWS.filter((f) => f.track === "onboarding");
  const alts = FLOWS.filter((f) => f.track === "alt");

  return (
    <>
      <PageHead
        n="11"
        eyebrow="Foundry · Acquisition funnel"
        title={<><span className="gradient-text">{LAB.headline}</span></>}
        lead={LAB.sub}
      />

      {/* hero stats */}
      <section className="wrap" style={{ paddingTop: "0.5rem" }}>
        <div className="grid grid-4">
          {HERO_STATS.map((s, i) => (
            <Reveal key={s.l} delay={i * 60}>
              <Card style={{ textAlign: "left" }}>
                <div className="numeral" style={{ fontSize: "var(--text-h2)", color: "var(--green-bright)", lineHeight: 1 }}>{s.n}</div>
                <div className="mono faint" style={{ fontSize: "0.6rem", letterSpacing: "0.12em", textTransform: "uppercase", marginTop: "0.5rem" }}>{s.l}</div>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      {/* where Foundry fits — acquisition funnel, additive to the demand engine */}
      <section className="wrap section" style={{ paddingTop: "var(--space-section)", paddingBottom: 0 }}>
        <Reveal>
          <Card className="pad-lg frame" style={{ borderRadius: "var(--radius-xl)", background: "linear-gradient(150deg, var(--tint-violet), var(--tint-teal))" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", flexWrap: "wrap" }}>
              <Eyebrow>Where Foundry fits</Eyebrow>
              <Pill tone="violet">Acquisition funnel · additive</Pill>
            </div>
            <p style={{ fontSize: "var(--text-h3)", fontFamily: "var(--font-display)", lineHeight: 1.32, margin: "1rem 0 0", letterSpacing: "-0.01em", maxWidth: 940 }}>{LAB.funnel}</p>
          </Card>
        </Reveal>
      </section>

      {/* AI onboarding track */}
      <section className="wrap section" style={{ paddingTop: "var(--space-section)" }}>
        <Eyebrow>AI Onboarding — describe it, Clover builds it</Eyebrow>
        <div className="grid grid-3" style={{ marginTop: "1.6rem" }}>
          {flows.map((f, i) => (
            <Reveal key={f.id} delay={i * 70}>
              <Card hover className="frame" style={{ height: "100%", display: "flex", flexDirection: "column" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                  <span style={{ fontSize: "1.5rem", color: toneColor(f.tone) }}>{f.glyph}</span>
                  <h3 style={{ margin: 0, fontSize: "var(--text-lg)" }}>{f.label}</h3>
                </div>
                <p className="dim" style={{ margin: "0.8rem 0 0", fontSize: "var(--text-sm)", flex: 1 }}>{f.blurb}</p>
                <Link className="btn primary" href={f.href} style={{ marginTop: "1.1rem" }}>Open →</Link>
              </Card>
            </Reveal>
          ))}
        </div>
        <div className="grid grid-2" style={{ marginTop: "1.2rem" }}>
          {alts.map((f) => (
            <Reveal key={f.id}>
              <Card hover style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <span style={{ fontSize: "1.3rem", color: toneColor(f.tone) }}>{f.glyph}</span>
                <div style={{ flex: 1 }}>
                  <strong style={{ fontFamily: "var(--font-display)" }}>{f.label}</strong>
                  <p className="faint" style={{ margin: "0.2rem 0 0", fontSize: "var(--text-sm)" }}>{f.blurb}</p>
                </div>
                <Link className="btn" href={f.href}>Open →</Link>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Ops Lab */}
      <section className="wrap section" style={{ paddingTop: 0 }}>
        <Eyebrow>Ops Lab — payments that run themselves</Eyebrow>
        <div className="grid grid-3" style={{ marginTop: "1.6rem" }}>
          {OPS.map((o, i) => {
            const inner = (
              <Card hover={!!o.href} style={{ height: "100%", display: "flex", flexDirection: "column" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "1.2rem", color: toneColor(o.tone) }}>{o.glyph}</span>
                  {o.stat ? <Pill tone={o.tone}>{o.stat}</Pill> : o.href ? <Pill tone="green">live</Pill> : <Pill>concept</Pill>}
                </div>
                <h3 style={{ margin: "0.7rem 0 0.4rem", fontSize: "var(--text-base)" }}>{o.label}</h3>
                <p className="dim" style={{ margin: 0, fontSize: "var(--text-sm)", flex: 1 }}>{o.blurb}</p>
                {o.href && <span className="mono" style={{ marginTop: "0.8rem", fontSize: "0.66rem", color: "var(--green-bright)" }}>Open →</span>}
              </Card>
            );
            return (
              <Reveal key={o.label} delay={(i % 3) * 60}>
                {o.href ? <Link href={o.href} style={{ textDecoration: "none", display: "block", height: "100%" }}>{inner}</Link> : inner}
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* persistent copilot */}
      <section className="wrap section" style={{ paddingTop: 0 }}>
        <div className="grid grid-2" style={{ gap: "1.6rem", alignItems: "center" }}>
          <Reveal>
            <div>
              <Eyebrow>The persistent copilot</Eyebrow>
              <h2 style={{ margin: "1rem 0 0.8rem" }}>Never a dashboard. <span className="gradient-text">Just ask.</span></h2>
              <p className="lead" style={{ maxWidth: 480 }}>Across the Lab, one copilot handles routing tweaks, decline-uplift plays, dispute autopilot and anomaly storytelling — surfacing telemetry, not dashboards. Try a prompt.</p>
            </div>
          </Reveal>
          <Reveal delay={90}><LabCopilot /></Reveal>
        </div>
      </section>

      {/* thesis */}
      <section className="wrap section" style={{ paddingTop: 0 }}>
        <Reveal>
          <Card className="pad-lg frame" style={{ borderRadius: "var(--radius-xl)", background: "linear-gradient(150deg, var(--tint-green), var(--tint-teal))" }}>
            <Eyebrow>Why this is Clover's ripper.dev</Eyebrow>
            <p style={{ fontSize: "var(--text-h3)", fontFamily: "var(--font-display)", lineHeight: 1.32, margin: "1rem 0 0", letterSpacing: "-0.01em" }}>{LAB.thesis}</p>
          </Card>
        </Reveal>
      </section>

      {/* the agenda behind the lab — strategy preserved */}
      <section className="wrap section" style={{ paddingTop: 0 }}>
        <Eyebrow>The agenda behind the Lab — 13 verticals, one strength gradient</Eyebrow>
        <p className="lead" style={{ maxWidth: 760, margin: "1rem 0 1.8rem" }}>
          The Lab is the workflow; the agenda is unchanged — stand up Clover e-commerce and grow card-not-present. Each vertical's store requirements, and the Foundry modules that fill Clover's gaps:
        </p>
        <Reveal><VerticalExplorer /></Reveal>
      </section>

      <section className="wrap section" style={{ paddingTop: 0 }}>
        <Eyebrow>How it grows Clover's base &amp; CNP</Eyebrow>
        <div className="grid grid-4" style={{ marginTop: "1.6rem" }}>
          {FOUNDRY_GROWTH.map((g, i) => (
            <Reveal key={g.label} delay={i * 70}>
              <Card style={{ height: "100%" }}>
                <div className="numeral" style={{ fontSize: "var(--text-h3)", color: toneColor(g.tone) }}>{g.stat}</div>
                <div className="mono faint" style={{ fontSize: "0.6rem", letterSpacing: "0.12em", textTransform: "uppercase", margin: "0.5rem 0 0.5rem" }}>{g.label}</div>
                <p className="dim" style={{ margin: 0, fontSize: "var(--text-sm)" }}>{g.note}</p>
              </Card>
            </Reveal>
          ))}
        </div>
        <div style={{ marginTop: "2rem", display: "flex", gap: "0.8rem", flexWrap: "wrap" }}>
          <Link className="btn primary" href="/onboarding">▶ Onboard a merchant →</Link>
          <Link className="btn" href="/">Feeds the demand engine →</Link>
        </div>
      </section>
    </>
  );
}
