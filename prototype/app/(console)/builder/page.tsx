import Link from "next/link";
import { PageHead, Card, Eyebrow } from "@/components/UI";
import { Reveal } from "@/components/Reveal";
import { StoreBuilder } from "@/components/StoreBuilder";

export default function Builder() {
  return (
    <>
      <PageHead
        n="12"
        eyebrow="Version 2 · Clover Store Builder"
        title={<>Build a complete store <span className="gradient-text">on Clover.</span> No Shopify, no code.</>}
        lead="For merchants with no online store yet. Enter a name, pick a vertical and a theme, and publish a full website that runs entirely on Clover — storefront, Clover Gateway, Clover Payment, inventory and agents. The live preview updates as you go."
      />
      <section className="wrap section" style={{ paddingTop: "1rem" }}>
        <StoreBuilder />
        <p className="faint mono" style={{ fontSize: "var(--text-micro)", marginTop: "1.4rem", letterSpacing: "0.06em", textTransform: "uppercase" }}>
          Simulated · completely Clover-native — storefront + Clover Gateway + Clover Payment + inventory + agents.
        </p>
      </section>
      <section className="wrap section" style={{ paddingTop: 0 }}>
        <Reveal>
          <Card className="pad-lg frame">
            <Eyebrow>Two ways to launch</Eyebrow>
            <p style={{ fontSize: "var(--text-h3)", fontFamily: "var(--font-display)", lineHeight: 1.3, margin: "1rem 0 0", letterSpacing: "-0.01em" }}>
              This is the <strong className="gradient-text">build-on-Clover</strong> path — a complete website, completely on Clover. If a merchant is already on Shopify, the <Link href="/connect">Shopify connector</Link> keeps their storefront and just moves checkout to Clover Gateway + Clover Payment.
            </p>
          </Card>
        </Reveal>
        <div style={{ marginTop: "2rem", display: "flex", gap: "0.8rem", flexWrap: "wrap" }}>
          <Link className="btn primary" href="/connect">Connect Shopify instead →</Link>
          <Link className="btn" href="/launch">Or use the CLI builder →</Link>
        </div>
      </section>
    </>
  );
}
