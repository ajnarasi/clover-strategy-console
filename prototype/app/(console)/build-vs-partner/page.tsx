import Link from "next/link";
import { PageHead, Card, Eyebrow } from "@/components/UI";
import { Reveal } from "@/components/Reveal";
import { ScoringModel } from "@/components/ScoringModel";
import { POSTURE_SUMMARY } from "@/lib/scoring";

export default function BuildVsPartner() {
  return (
    <>
      <PageHead
        n="09"
        eyebrow="Build vs Partner"
        title={<>Build the <span className="gradient-text">layer</span>, not the rails.</>}
        lead="Five layers, three postures each. Partner the rails Fiserv already owns and co-governs, adopt the open standards, build only the thin Clover surface that makes the base agent-ready. Drag the weights — the recommendation holds."
      />
      <section className="wrap section" style={{ paddingTop: "1rem" }}>
        <ScoringModel />
      </section>
      <section className="wrap section" style={{ paddingTop: 0 }}>
        <Reveal>
          <Card className="pad-lg" style={{ borderRadius: "var(--radius-xl)" }}>
            <Eyebrow>The posture</Eyebrow>
            <p style={{ fontSize: "var(--text-h3)", fontFamily: "var(--font-display)", lineHeight: 1.35, margin: "1rem 0 0", letterSpacing: "-0.01em" }}>{POSTURE_SUMMARY}</p>
          </Card>
        </Reveal>
        <div style={{ marginTop: "2rem" }}>
          <Link className="btn primary" href="/roadmap">The roadmap &amp; the ask →</Link>
        </div>
      </section>
    </>
  );
}
