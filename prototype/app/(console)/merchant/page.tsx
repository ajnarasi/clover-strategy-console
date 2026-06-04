import Link from "next/link";
import { PageHead } from "@/components/UI";
import { MerchantCockpit } from "@/components/MerchantCockpit";

export default function Merchant() {
  return (
    <>
      <PageHead
        n="06"
        eyebrow="Merchant Cockpit"
        title={<>From agent-ready to <span className="gradient-text">agent-operated</span>.</>}
        lead="The merchant-side suite runs the store: Concierge answers agents, Reorder proposes replenishment, Growth merchandises. The merchant sees a new Agent channel filling with card-not-present orders they did nothing to create."
      />
      <section className="wrap section" style={{ paddingTop: "1rem" }}>
        <MerchantCockpit />
        <div style={{ marginTop: "2rem", display: "flex", gap: "0.8rem", flexWrap: "wrap" }}>
          <Link className="btn primary" href="/cnp-model">What this is worth →</Link>
          <Link className="btn" href="/agents">The full agent suite →</Link>
        </div>
      </section>
    </>
  );
}
