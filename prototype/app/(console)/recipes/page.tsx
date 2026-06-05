import Link from "next/link";
import { PageHead } from "@/components/UI";
import { Recipes } from "@/components/Recipes";

export default function RecipesPage() {
  return (
    <>
      <PageHead
        n="OPS"
        eyebrow="Ops Lab · Community Recipes"
        title={<>Browse, upvote, <span className="gradient-text">co-create.</span></>}
        lead="Browse upvoted payment flows, co-create new recipes with the copilot, and share knowledge with the Clover community. Every recipe is a Clover Gateway + Clover Payment checkout you can remix."
      />
      <section className="wrap section" style={{ paddingTop: "1rem" }}>
        <Recipes />
        <div style={{ marginTop: "2rem", display: "flex", gap: "0.8rem", flexWrap: "wrap" }}>
          <Link className="btn primary" href="/ab">A/B Autopilot →</Link>
          <Link className="btn" href="/foundry">← the Lab</Link>
        </div>
      </section>
    </>
  );
}
