import Link from "next/link";
import { PageHead, Card, Eyebrow, Pill } from "@/components/UI";
import { Reveal } from "@/components/Reveal";
import { SequenceFlow, FlowStep } from "@/components/SequenceFlow";
import { RACI } from "@/lib/copy";

const FLOW: FlowStep[] = [
  { actor: "Agent", actorTone: "oklch(82% 0.13 285)", title: "Discover via the Clover Agent Feed", detail: "An external agent (ChatGPT/Gemini/Copilot) reads the merchant's catalog, hours and live availability — projected from Clover inventory to the open feed schema." },
  { actor: "Agent", actorTone: "oklch(82% 0.13 285)", title: "Sign AP2 mandates", detail: "Intent + Cart mandates as W3C Verifiable Credentials: scoped, capped, on-behalf-of a real human, independently verifiable." },
  { actor: "Clover", actorTone: "var(--green-bright)", title: "Agent-checkout endpoint", detail: "POST /agent-checkout ingests the cart + mandate chain on Clover's existing acceptance stack — a new front door, not a new rail." },
  { actor: "Trust / Risk", actorTone: "oklch(78% 0.16 25)", title: "Verify the agent", detail: "Agent-vs-bot signature check (Visa Trusted Agent Protocol), mandate-scope check, velocity → pass / step-up / block." },
  { actor: "Clover Payments", actorTone: "var(--teal-bright)", title: "Authorize (card-not-present)", detail: "The delegated credential is authorized on Clover's own payment gateway with network tokenization + auth-boost + fraud. This is the CNP authorization — Clover's stack, not a shared gateway." },
  { actor: "Clover Payments", actorTone: "var(--teal-bright)", title: "Capture & settle", detail: "Capture equals the cart total exactly; Clover Rapid-Deposit-eligible settlement funds the merchant." },
  { actor: "Merchant", actorTone: "var(--amber)", title: "Order lands in the dashboard", detail: "A webhook prints the ticket and a new Agent-channel CNP order appears. The merchant did nothing to enable it." },
];

const LAYERS = [
  { label: "Agent Feed service", tone: "var(--green)", note: "Projects Clover catalog → ACP/AP2-discoverable feed" },
  { label: "Mandate / credential service", tone: "var(--teal)", note: "AP2 mandates + Visa/MC agentic tokens" },
  { label: "Agent-Checkout endpoint", tone: "var(--green)", note: "Thin front door on Clover Ecommerce API" },
  { label: "Clover Payments", tone: "var(--teal)", note: "Clover's own gateway — auth · fraud · settlement (existing)" },
  { label: "Merchant dashboard + agent suite", tone: "oklch(70% 0.15 285)", note: "Agent channel + Concierge / Reorder / Growth" },
];

export default function HowItWorks() {
  return (
    <>
      <PageHead
        n="03"
        eyebrow="How It Works"
        title={<>One thin layer on top of a rail Fiserv <span className="gradient-text">already runs</span>.</>}
        lead="Discovery and mandate are the new parts. Authorization, fraud and settlement are the same proven Clover payment rail merchants use today — Clover's own stack, independent of CommerceHub — which is why this is an extension, not a greenfield build."
      />

      {/* architecture layers */}
      <section className="wrap section" style={{ paddingTop: "1rem" }}>
        <Eyebrow>The stack</Eyebrow>
        <div className="grid" style={{ marginTop: "1.6rem", gap: "0.7rem" }}>
          {LAYERS.map((l, i) => (
            <Reveal key={l.label} delay={i * 60}>
              <Card style={{ display: "flex", alignItems: "center", gap: "1rem", padding: "1rem 1.4rem" }}>
                <span aria-hidden style={{ width: 10, height: 10, borderRadius: "50%", background: l.tone, flexShrink: 0, boxShadow: `0 0 12px -1px ${l.tone}` }} />
                <strong style={{ fontFamily: "var(--font-display)", minWidth: 220 }}>{l.label}</strong>
                <span className="dim" style={{ fontSize: "var(--text-sm)" }}>{l.note}</span>
                {(i === 2 || i === 3) && <span style={{ marginLeft: "auto" }}><Pill tone="green">new / extended</Pill></span>}
                {(i === 3) && null}
              </Card>
            </Reveal>
          ))}
        </div>
        <p className="faint" style={{ fontSize: "var(--text-sm)", marginTop: "1rem" }}>
          Only the feed projection and the agent-checkout endpoint are net-new. Everything below them already exists in Clover + Fiserv.
        </p>
      </section>

      {/* sequence */}
      <section className="wrap section" style={{ paddingTop: 0 }}>
        <div className="grid grid-2" style={{ gap: "2rem", alignItems: "start" }}>
          <Reveal>
            <div>
              <Eyebrow>The agent-checkout sequence</Eyebrow>
              <p className="dim" style={{ marginTop: "1rem" }}>
                Press play to walk the flow, or read it as a list. The same flow runs live on the <Link href="/demo">demo tab</Link>.
              </p>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <Card className="pad-lg"><SequenceFlow steps={FLOW} /></Card>
          </Reveal>
        </div>
      </section>

      {/* RACI */}
      <section className="wrap section" style={{ paddingTop: 0 }}>
        <Eyebrow>Who owns what (RACI)</Eyebrow>
        <Reveal>
          <Card className="pad-lg" style={{ marginTop: "1.4rem", overflowX: "auto" }}>
            <table className="mono" style={{ width: "100%", borderCollapse: "collapse", fontSize: "var(--text-sm)", minWidth: 720 }}>
              <thead>
                <tr style={{ textAlign: "left", color: "var(--text-dim)" }}>
                  {["Step", "Clover", "Clover Payments", "Funding bank", "Network rail", "Agent"].map((h) => (
                    <th key={h} style={{ padding: "0.6rem 0.8rem", borderBottom: "1px solid var(--hairline-strong)", fontSize: "var(--text-micro)", letterSpacing: "0.1em", textTransform: "uppercase" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {RACI.map((r) => (
                  <tr key={r.step}>
                    <td style={{ padding: "0.6rem 0.8rem", borderBottom: "1px solid var(--hairline)", color: "var(--text)", fontWeight: 600 }}>{r.step}</td>
                    <td style={{ padding: "0.6rem 0.8rem", borderBottom: "1px solid var(--hairline)", color: "var(--green-bright)" }}>{r.clover}</td>
                    <td style={{ padding: "0.6rem 0.8rem", borderBottom: "1px solid var(--hairline)", color: "var(--teal-bright)" }}>{r.pay}</td>
                    <td style={{ padding: "0.6rem 0.8rem", borderBottom: "1px solid var(--hairline)", color: "var(--text-dim)" }}>{r.core}</td>
                    <td style={{ padding: "0.6rem 0.8rem", borderBottom: "1px solid var(--hairline)", color: "oklch(82% 0.13 285)" }}>{r.rail}</td>
                    <td style={{ padding: "0.6rem 0.8rem", borderBottom: "1px solid var(--hairline)", color: "var(--text-dim)" }}>{r.agent}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </Reveal>
        <div style={{ marginTop: "2rem" }}>
          <Link className="btn primary" href="/demo">▶ Run the live agent checkout →</Link>
        </div>
      </section>
    </>
  );
}
