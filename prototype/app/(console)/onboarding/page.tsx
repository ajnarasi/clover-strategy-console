import Link from "next/link";
import { PageHead } from "@/components/UI";
import { OnboardingCopilot } from "@/components/OnboardingCopilot";

export default function Onboarding() {
  return (
    <>
      <PageHead
        n="12"
        eyebrow="Lab · Onboarding Copilot"
        title={<>Onboard a Clover merchant <span className="gradient-text">by chatting.</span></>}
        lead="No PDF forms. The copilot pulls the business registry, scans the storefront, runs KYC, drafts underwriting, provisions the Clover merchant + sub-merchant, and wires Clover Gateway + Clover Payment — narrated as a live automation trace. Edit the intake and run it."
      />
      <section className="wrap section" style={{ paddingTop: "1rem" }}>
        <OnboardingCopilot />
        <p className="faint mono" style={{ fontSize: "var(--text-micro)", marginTop: "1.4rem", letterSpacing: "0.06em", textTransform: "uppercase" }}>
          Simulated · the chat drives the automation panel · &lt;3s-feel verification · 0 dashboards.
        </p>
        <div style={{ marginTop: "1.4rem", display: "flex", gap: "0.8rem", flexWrap: "wrap" }}>
          <Link className="btn primary" href="/gen-checkout">Generate a checkout →</Link>
          <Link className="btn" href="/foundry">← the Lab</Link>
        </div>
      </section>
    </>
  );
}
