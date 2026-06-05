import Link from "next/link";
import { PageHead } from "@/components/UI";
import { CheckoutCopilot } from "@/components/CheckoutCopilot";

export default function CheckoutChat() {
  return (
    <>
      <PageHead
        n="14"
        eyebrow="Lab · Checkout Copilot"
        title={<>Wire the checkout <span className="gradient-text">by chatting.</span></>}
        lead="The copilot reads the merchant's site, drafts the Clover checkout, then co-designs the backend — auth (3DS) vs wallet callbacks, webhooks, settlement exports, and device-aware A/B — stage by stage. Each stage unlocks as the conversation reaches it."
      />
      <section className="wrap section" style={{ paddingTop: "1rem" }}>
        <CheckoutCopilot />
        <p className="faint mono" style={{ fontSize: "var(--text-micro)", marginTop: "1.4rem", letterSpacing: "0.06em", textTransform: "uppercase" }}>
          Simulated · conversation-gated backend pipeline · Clover Gateway + Clover Payment · /v1/charges callbacks.
        </p>
        <div style={{ marginTop: "1.4rem", display: "flex", gap: "0.8rem", flexWrap: "wrap" }}>
          <Link className="btn primary" href="/onboarding">Start with onboarding →</Link>
          <Link className="btn" href="/foundry">← the Lab</Link>
        </div>
      </section>
    </>
  );
}
