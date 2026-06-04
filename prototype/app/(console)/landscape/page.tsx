import Link from "next/link";
import { PageHead, Card, Eyebrow } from "@/components/UI";
import { Reveal } from "@/components/Reveal";
import { Landscape } from "@/components/Landscape";
import { HONEST_MOAT } from "@/lib/landscape";

export default function LandscapePage() {
  return (
    <>
      <PageHead
        n="08"
        eyebrow="Competitive Landscape"
        title={<>Two camps — and the one position rivals <span className="gradient-text">can't cheaply assemble</span>.</>}
        lead="Merchant-discovery/feed plays (Shopify leads) vs. acceptance-optimization plays (Stripe, Checkout.com). Square is the closest direct SMB rival but is pointing AI at seller ops — leaving the consumer agentic lane open."
      />
      <section className="wrap section" style={{ paddingTop: "1rem" }}>
        <Landscape />
      </section>
      <section className="wrap section" style={{ paddingTop: 0 }}>
        <Reveal>
          <Card className="pad-lg" style={{ borderRadius: "var(--radius-xl)" }}>
            <Eyebrow>The honest moat</Eyebrow>
            <p style={{ fontSize: "var(--text-h3)", fontFamily: "var(--font-display)", lineHeight: 1.35, margin: "1rem 0 0", letterSpacing: "-0.01em" }}>{HONEST_MOAT}</p>
          </Card>
        </Reveal>
        <div style={{ marginTop: "2rem", display: "flex", gap: "0.8rem", flexWrap: "wrap" }}>
          <Link className="btn primary" href="/build-vs-partner">Build vs partner →</Link>
          <Link className="btn" href="/roadmap">The roadmap &amp; ask →</Link>
        </div>
      </section>
    </>
  );
}
