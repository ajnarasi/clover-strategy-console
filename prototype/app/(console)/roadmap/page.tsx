import Link from "next/link";
import { PageHead, Card, Eyebrow, Pill } from "@/components/UI";
import { Reveal } from "@/components/Reveal";
import { ROADMAP, OBJECTIONS } from "@/lib/copy";
import { FACTS } from "@/lib/facts";

const DECISIONS = [
  "Approve a Phase-1 pilot: ~50 high-frequency QSR/coffee Clover merchants made agent-discoverable (read-only).",
  "Confirm the opt-out (not opt-in) default for catalog projection, with a merchant quality gate.",
  "Name the mandate standard to lead with (Google AP2) and confirm the Visa TAP / Mastercard Agent Pay enablement terms.",
  "Designate the kill/scale gate metric that unlocks Phase-2 spend (agent-order threshold, not calendar).",
  "Replace the model's flagged inputs (orderable base, AOV, CNP share) with Clover internal data.",
];

export default function Roadmap() {
  const flags = FACTS.filter((f) => f.confidence !== "HIGH");

  return (
    <>
      <PageHead
        n="10"
        eyebrow="Roadmap & The Ask"
        title={<>Finish what Fiserv started — <span className="gradient-text">ship the merchant surface</span>.</>}
        lead="The rails are signed. The ask is to build the thin Clover layer that plugs into them, prove attach on a narrow cohort, then scale. Enablement first; monetization gated on proof."
      />

      {/* phases */}
      <section className="wrap section" style={{ paddingTop: "1rem" }}>
        <Eyebrow>Three phases · gated, not calendar-driven</Eyebrow>
        <div className="grid grid-3" style={{ marginTop: "1.6rem" }}>
          {ROADMAP.map((p, i) => (
            <Reveal key={p.phase} delay={i * 80}>
              <Card hover style={{ height: "100%", display: "flex", flexDirection: "column" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <Pill tone={p.tone}>{p.phase}</Pill>
                  {p.gate && <span className="mono" style={{ fontSize: "0.6rem", color: "var(--amber)", letterSpacing: "0.08em" }}>◆ KILL / SCALE GATE</span>}
                </div>
                <h3 style={{ margin: "0.9rem 0 0.3rem" }}>{p.title}</h3>
                <div className="mono faint" style={{ fontSize: "0.64rem", letterSpacing: "0.06em", marginBottom: "0.8rem" }}>{p.window}</div>
                <p className="dim" style={{ margin: 0, fontSize: "var(--text-sm)", flex: 1 }}>{p.scope}</p>
                <div style={{ marginTop: "1rem", borderTop: "1px solid var(--hairline)", paddingTop: "0.8rem", display: "grid", gap: "0.3rem" }}>
                  <div className="mono" style={{ fontSize: "0.62rem" }}><span className="faint">OWNER</span> <span style={{ color: "var(--text-dim)" }}>{p.owner}</span></div>
                  <div className="mono" style={{ fontSize: "0.62rem" }}><span className="faint">METRIC</span> <span style={{ color: "var(--text)" }}>{p.metric}</span></div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      {/* the ask + decisions */}
      <section className="wrap section" style={{ paddingTop: 0 }}>
        <div className="grid grid-2" style={{ gap: "1.4rem", alignItems: "start" }}>
          <Reveal>
            <Card className="pad-lg" style={{ height: "100%", background: "linear-gradient(150deg, oklch(24% 0.06 152 / 0.55), oklch(20% 0.04 195 / 0.4))" }}>
              <Eyebrow>The ask</Eyebrow>
              <p style={{ fontSize: "var(--text-h3)", fontFamily: "var(--font-display)", lineHeight: 1.3, margin: "1rem 0 0", letterSpacing: "-0.01em" }}>
                Fund a 90-day Phase-1 pilot to make a cohort of Clover merchants agent-discoverable and prove the no-show is closeable — then gate Phase-2 checkout on real agent-order volume.
              </p>
              <p className="dim" style={{ marginTop: "1rem", marginBottom: 0 }}>
                Small, reversible, and built entirely on rails Fiserv already owns or has signed. The downside is a feed build; the upside is the agent channel.
              </p>
            </Card>
          </Reveal>
          <Reveal delay={90}>
            <Card className="pad-lg" style={{ height: "100%" }}>
              <Eyebrow>Decisions needed</Eyebrow>
              <ul style={{ margin: "1.2rem 0 0", padding: 0, listStyle: "none", display: "grid", gap: "0.8rem" }}>
                {DECISIONS.map((d, i) => (
                  <li key={i} style={{ display: "flex", gap: "0.7rem", alignItems: "flex-start" }}>
                    <span aria-hidden style={{ marginTop: 2, width: 18, height: 18, borderRadius: 5, border: "1.5px solid var(--green)", flexShrink: 0 }} />
                    <span className="dim" style={{ fontSize: "var(--text-sm)" }}>{d}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        </div>
      </section>

      {/* objections */}
      <section className="wrap section" style={{ paddingTop: 0 }}>
        <Eyebrow>Objections, answered in one line</Eyebrow>
        <div className="grid grid-2" style={{ marginTop: "1.4rem" }}>
          {OBJECTIONS.map((o, i) => (
            <Reveal key={i} delay={(i % 2) * 70}>
              <Card style={{ height: "100%" }}>
                <p className="mono" style={{ margin: 0, fontSize: "var(--text-sm)", color: "var(--amber)", fontWeight: 600 }}>“{o.q}”</p>
                <p className="dim" style={{ margin: "0.7rem 0 0", fontSize: "var(--text-sm)" }}>{o.a}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      {/* confirm before the room */}
      <section className="wrap section" style={{ paddingTop: 0 }}>
        <Reveal>
          <Card className="pad-lg" style={{ borderRadius: "var(--radius-xl)", borderColor: "oklch(82% 0.15 80 / 0.3)" }}>
            <Eyebrow>Confirm before the room</Eyebrow>
            <p className="dim" style={{ margin: "0.8rem 0 1.2rem", fontSize: "var(--text-sm)" }}>Facts below carry MED/FLAG confidence — verify against primary or internal sources before presenting. Full sourcing in RESEARCH-BRIEF.md.</p>
            <div style={{ display: "grid", gap: "0.7rem" }}>
              {flags.map((f) => (
                <div key={f.id} style={{ display: "flex", gap: "0.8rem", alignItems: "flex-start", borderBottom: "1px solid var(--hairline)", paddingBottom: "0.7rem" }}>
                  <span className={`pill ${f.confidence === "FLAG" ? "red" : "amber"}`} style={{ flexShrink: 0 }}>{f.confidence}</span>
                  <div>
                    <p style={{ margin: 0, fontSize: "var(--text-sm)", color: "var(--text)" }}>{f.claim}</p>
                    <p className="faint mono" style={{ margin: "0.3rem 0 0", fontSize: "0.62rem" }}>{f.source}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </Reveal>
        <div style={{ marginTop: "2rem", display: "flex", gap: "0.8rem", flexWrap: "wrap" }}>
          <Link className="btn primary" href="/">Back to the top →</Link>
          <Link className="btn" href="/demo">▶ Run the demo once more →</Link>
        </div>
      </section>
    </>
  );
}
