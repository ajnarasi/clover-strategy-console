import Link from "next/link";
import { PageHead } from "@/components/UI";
import { Sandbox } from "@/components/Sandbox";

export default function SandboxPage() {
  return (
    <>
      <PageHead
        n="OPS"
        eyebrow="Ops Lab · AI Sandbox"
        title={<>Optimize the <span className="gradient-text">routing mix.</span></>}
        lead="Simulate Clover routing strategies across auth rate, fee and region — drag the traffic mix or let the copilot suggest one, and watch projected auth, fees and net conversion update. Safe, before going live."
      />
      <section className="wrap section" style={{ paddingTop: "1rem" }}>
        <Sandbox />
        <div style={{ marginTop: "2rem", display: "flex", gap: "0.8rem", flexWrap: "wrap" }}>
          <Link className="btn primary" href="/recipes">Community Recipes →</Link>
          <Link className="btn" href="/foundry">← the Lab</Link>
        </div>
      </section>
    </>
  );
}
