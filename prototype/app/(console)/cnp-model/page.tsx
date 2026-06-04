import Link from "next/link";
import { PageHead } from "@/components/UI";
import { CnpModel } from "@/components/CnpModel";

export default function CnpModelPage() {
  return (
    <>
      <PageHead
        n="07"
        eyebrow="CNP Growth Model"
        title={<>Size the prize — and the <span className="gradient-text">sensitivities</span>.</>}
        lead="Incremental CNP GMV = orderable merchants × attach × orders/merchant/mo × AOV × 12. Every input is a slider; the figures are directional, not a forecast. Replace the flagged inputs with Clover internals before the room."
      />
      <section className="wrap section" style={{ paddingTop: "1rem" }}>
        <CnpModel />
        <div style={{ marginTop: "2rem", display: "flex", gap: "0.8rem", flexWrap: "wrap" }}>
          <Link className="btn primary" href="/build-vs-partner">Build vs partner →</Link>
          <Link className="btn" href="/landscape">Competitive landscape →</Link>
        </div>
      </section>
    </>
  );
}
