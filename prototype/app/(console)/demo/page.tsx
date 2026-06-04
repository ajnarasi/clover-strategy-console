import Link from "next/link";
import { PageHead } from "@/components/UI";
import { Simulator } from "@/components/Simulator";

export default function Demo() {
  return (
    <>
      <PageHead
        n="04"
        eyebrow="Live Agent Checkout"
        title={<>Watch an AI agent <span className="gradient-text">discover, pay and settle</span> with a Clover merchant.</>}
        lead="A consumer talks to an agent; the agent finds the Clover merchant via the feed, signs a scoped mandate, and Clover authorizes a card-not-present order on its own payment gateway — ending with the merchant dashboard lighting up. Pick a scenario and run it."
      />
      <section className="wrap section" style={{ paddingTop: "1rem" }}>
        <Simulator />
        <p className="faint mono" style={{ fontSize: "var(--text-micro)", marginTop: "1.4rem", letterSpacing: "0.06em" }}>
          SIMULATED FLOW · PROTOCOL SHAPES (ACP FEED · AP2 MANDATES · CLOVER PAYMENTS AUTH) ARE FAITHFUL; AMOUNTS &amp; CODES ARE ILLUSTRATIVE.
        </p>
        <div style={{ marginTop: "1.4rem", display: "flex", gap: "0.8rem", flexWrap: "wrap" }}>
          <Link className="btn" href="/agents">Meet the agents behind it →</Link>
          <Link className="btn" href="/merchant">See the merchant cockpit →</Link>
        </div>
      </section>
    </>
  );
}
