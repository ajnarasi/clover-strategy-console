import Link from "next/link";
import { PageHead } from "@/components/UI";
import { GenCheckout } from "@/components/GenCheckout";

export default function GenCheckoutPage() {
  return (
    <>
      <PageHead
        n="13"
        eyebrow="Lab · Generative Checkout"
        title={<>Prompt the <span className="gradient-text">payments canvas.</span></>}
        lead="Describe a checkout in a sentence — theme, layout, currency, methods, subscription — and Clover generates a live, production-ready checkout plus an embed snippet. Natural language in; a Clover Gateway + Clover Payment checkout out."
      />
      <section className="wrap section" style={{ paddingTop: "1rem" }}>
        <GenCheckout />
        <p className="faint mono" style={{ fontSize: "var(--text-micro)", marginTop: "1.4rem", letterSpacing: "0.06em", textTransform: "uppercase" }}>
          Simulated · deterministic prompt parser → themed Clover checkout + copy-paste embed.
        </p>
        <div style={{ marginTop: "1.4rem", display: "flex", gap: "0.8rem", flexWrap: "wrap" }}>
          <Link className="btn primary" href="/checkout-chat">Wire the backend with the copilot →</Link>
          <Link className="btn" href="/foundry">← the Lab</Link>
        </div>
      </section>
    </>
  );
}
