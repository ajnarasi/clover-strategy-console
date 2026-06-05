import Link from "next/link";
import { PageHead } from "@/components/UI";
import { ABTest } from "@/components/ABTest";

export default function ABPage() {
  return (
    <>
      <PageHead
        n="OPS"
        eyebrow="Ops Lab · A/B Autopilot"
        title={<>Generate variants, simulate, <span className="gradient-text">auto-pick the winner.</span></>}
        lead="The autopilot seeds Clover checkout variants, simulates conversion against issuer + device traffic, applies the winner to the live checkout, and monitors guardrails — no manual decision, no dashboard."
      />
      <section className="wrap section" style={{ paddingTop: "1rem" }}>
        <ABTest />
        <div style={{ marginTop: "2rem", display: "flex", gap: "0.8rem", flexWrap: "wrap" }}>
          <Link className="btn primary" href="/sandbox">AI Sandbox →</Link>
          <Link className="btn" href="/foundry">← the Lab</Link>
        </div>
      </section>
    </>
  );
}
