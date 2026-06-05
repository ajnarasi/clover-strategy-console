import Link from "next/link";
import { PageHead, Card, Eyebrow } from "@/components/UI";
import { Reveal } from "@/components/Reveal";
import { ConnectorSync } from "@/components/ConnectorSync";

export default function Connect() {
  return (
    <>
      <PageHead
        n="13"
        eyebrow="Version 1 · Shopify Connector"
        title={<>Keep Shopify. <span className="gradient-text">Pay with Clover.</span></>}
        lead="For merchants already on Shopify: the connector bridges the Shopify catalog, inventory and orders to Clover, then installs Clover Gateway + Clover Payment on checkout. Same storefront — Clover-powered card-not-present payments. Pick a store and connect it."
      />
      <section className="wrap section" style={{ paddingTop: "1rem" }}>
        <ConnectorSync />
        <p className="faint mono" style={{ fontSize: "var(--text-micro)", marginTop: "1.4rem", letterSpacing: "0.06em", textTransform: "uppercase" }}>
          Simulated · the real connector (live Shopify Admin + Clover sandbox APIs) is in integrations/shopify-clover.
        </p>
      </section>
      <section className="wrap section" style={{ paddingTop: 0 }}>
        <Reveal>
          <Card className="pad-lg frame">
            <Eyebrow>Two ways to launch</Eyebrow>
            <p style={{ fontSize: "var(--text-h3)", fontFamily: "var(--font-display)", lineHeight: 1.3, margin: "1rem 0 0", letterSpacing: "-0.01em" }}>
              This is the <strong className="gradient-text">Shopify connector</strong> path — for merchants who already sell on Shopify. If a merchant has no store yet, the <Link href="/builder">Clover store builder</Link> stands up a complete website on Clover from scratch — both end in the same place: a Clover-powered, card-not-present, agent-ready store.
            </p>
          </Card>
        </Reveal>
        <div style={{ marginTop: "2rem", display: "flex", gap: "0.8rem", flexWrap: "wrap" }}>
          <Link className="btn primary" href="/builder">Build on Clover instead →</Link>
          <Link className="btn" href="/foundry">The Foundry concept →</Link>
        </div>
      </section>
    </>
  );
}
