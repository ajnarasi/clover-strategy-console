import Link from "next/link";
import { PageHead, Eyebrow, Card } from "@/components/UI";
import { Reveal } from "@/components/Reveal";
import { AgentCard } from "@/components/AgentCard";
import { AGENTS } from "@/lib/agents";

export default function Agents() {
  const rails = AGENTS.filter((a) => a.side === "rails");
  const merchant = AGENTS.filter((a) => a.side === "merchant");

  return (
    <>
      <PageHead
        n="05"
        eyebrow="The Agent Suite"
        title={<>Seven agents — built on a single <span className="gradient-text">enforced contract</span>.</>}
        lead="Each agent has a versioned charter, typed inputs and outputs, hard rules and an audit trail. Two are genuinely Claude-backed — open their card and run them. The other five are deterministic and contract-shaped."
      />

      <section className="wrap section" style={{ paddingTop: "1rem" }}>
        <Card style={{ display: "flex", gap: "2rem", flexWrap: "wrap", padding: "1.1rem 1.4rem", alignItems: "center" }}>
          <span className="mono" style={{ fontSize: "var(--text-sm)" }}>
            <strong style={{ color: "var(--green-bright)" }}>2 real</strong> <span className="faint">· Trust/Risk + Concierge call Claude with Zod-validated I/O</span>
          </span>
          <span className="mono" style={{ fontSize: "var(--text-sm)" }}>
            <strong style={{ color: "var(--text)" }}>5 simulated</strong> <span className="faint">· deterministic, same contract shape, golden output</span>
          </span>
          <span className="mono faint" style={{ fontSize: "var(--text-sm)", marginLeft: "auto" }}>fallback: golden fixture when no API key — never breaks live</span>
        </Card>
      </section>

      <section className="wrap section" style={{ paddingTop: 0 }}>
        <Eyebrow>Rails-side — making the base agent-ready</Eyebrow>
        <div className="grid grid-2" style={{ marginTop: "1.4rem" }}>
          {rails.map((a, i) => <Reveal key={a.id} delay={i * 60}><AgentCard a={a} /></Reveal>)}
        </div>
      </section>

      <section className="wrap section" style={{ paddingTop: 0 }}>
        <Eyebrow>Merchant suite — making the store agent-operated</Eyebrow>
        <div className="grid grid-3" style={{ marginTop: "1.4rem" }}>
          {merchant.map((a, i) => <Reveal key={a.id} delay={i * 60}><AgentCard a={a} /></Reveal>)}
        </div>
        <div style={{ marginTop: "2rem", display: "flex", gap: "0.8rem", flexWrap: "wrap" }}>
          <Link className="btn primary" href="/merchant">See the merchant cockpit →</Link>
          <Link className="btn" href="/cnp-model">Run the CNP model →</Link>
        </div>
      </section>
    </>
  );
}
