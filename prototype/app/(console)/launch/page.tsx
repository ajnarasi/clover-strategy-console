import Link from "next/link";
import { PageHead } from "@/components/UI";
import { FoundryConsole } from "@/components/FoundryConsole";

export default function Launch() {
  return (
    <>
      <PageHead
        n="14"
        eyebrow="Launch · clover init"
        title={<>Describe your business. <span className="gradient-text">Get a working store.</span></>}
        lead="A merchant runs one command and states their vertical. Foundry's orchestrator plans a dynamic build DAG, the agent crew stands up the storefront, payments, inventory sync and the vertical modules Clover lacks — and can bridge an existing Shopify or WooCommerce store. Pick a vertical and run it."
      />
      <section className="wrap section" style={{ paddingTop: "1rem" }}>
        <FoundryConsole />
        <p className="faint mono" style={{ fontSize: "var(--text-micro)", marginTop: "1.4rem", letterSpacing: "0.06em", textTransform: "uppercase" }}>
          Simulated build · API shapes (Clover /v3 + /v1, clover.js, OAuth PKCE) are faithful; timings &amp; output are illustrative.
        </p>
        <div style={{ marginTop: "1.4rem", display: "flex", gap: "0.8rem", flexWrap: "wrap" }}>
          <Link className="btn" href="/foundry">← Foundry concept</Link>
          <Link className="btn" href="/demo">The agent-checkout demo →</Link>
        </div>
      </section>
    </>
  );
}
