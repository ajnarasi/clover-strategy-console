/* ============================================================================
   Verified facts with sources + confidence, surfaced in the console so the
   talk-track and the UI cite the same grounded claims. Confidence: HIGH =
   primary/official source; MED = credible secondary; FLAG = confirm internally.
   Full sourcing lives in RESEARCH-BRIEF.md.
   ============================================================================ */

export type Confidence = "HIGH" | "MED" | "FLAG";

export interface Fact {
  id: string;
  claim: string;
  confidence: Confidence;
  source: string;
}

export const FACTS: Fact[] = [
  {
    id: "fiserv-visa",
    claim:
      "On Dec 22, 2025 Fiserv announced a collaboration with Visa to enable Visa Intelligent Commerce and deploy the Trusted Agent Protocol across its agentic ecosystem — the release names Clover and Fiserv merchants, plus ISV/ISO partners, as beneficiaries.",
    confidence: "HIGH",
    source: "Fiserv Investor Relations, Dec 22 2025",
  },
  {
    id: "fiserv-mc",
    claim:
      "Also Dec 22, 2025, Fiserv and Mastercard partnered to make Fiserv one of the first major processors to leverage Mastercard's Agent Pay Acceptance Framework at scale, acting as a network token requestor via Secure Card on File.",
    confidence: "HIGH",
    source: "Fiserv IR / Mastercard, Dec 22 2025",
  },
  {
    id: "fiserv-x402",
    claim: "Fiserv Merchant Solutions is a named founding member of the x402 Foundation (machine-payments standard, under the Linux Foundation).",
    confidence: "HIGH",
    source: "x402 Foundation, 2026",
  },
  {
    id: "shopify-default",
    claim:
      "Shopify turned Agentic Storefronts ON BY DEFAULT for eligible US merchants on Mar 11, 2026, syndicating catalogs to ChatGPT, Copilot, Google AI Mode and Gemini — and reports AI-attributed orders grew ~11× year-over-year.",
    confidence: "HIGH",
    source: "Shopify, Mar 2026",
  },
  {
    id: "acp",
    claim:
      "The Agentic Commerce Protocol (ACP) is an open, Apache-2.0 standard from OpenAI and Stripe: a product feed + agentic checkout API + delegated payment via single-use Shared Payment Tokens. It is PSP-agnostic — any compatible processor can participate.",
    confidence: "HIGH",
    source: "Stripe / OpenAI, agenticcommerce.dev",
  },
  {
    id: "instant-checkout",
    claim:
      "OpenAI Instant Checkout is live in ChatGPT (US). A non-Shopify/Etsy merchant must implement three ACP pieces: an agent-facing product feed, a checkout API, and a Shared Payment Token integration.",
    confidence: "HIGH",
    source: "OpenAI, Sept 2025+",
  },
  {
    id: "ap2",
    claim:
      "Google's Agent Payments Protocol (AP2) anchors agent payments in cryptographically-signed Mandates carried as W3C Verifiable Credentials — Intent, Cart and Payment mandates — with 60+ launch partners including Mastercard, Amex, Adyen, PayPal and Coinbase.",
    confidence: "HIGH",
    source: "Google Cloud, Sept 2025",
  },
  {
    id: "clover-scale",
    claim: "Clover reached ~910K merchants with GPV approaching ~$300B annualized in 2025.",
    confidence: "FLAG",
    source: "Secondary aggregator citing Fiserv — re-pull from latest Fiserv earnings",
  },
  {
    id: "clover-stack",
    claim:
      "Clover already runs the CNP plumbing: clover.js tokenization, the /v1/charges endpoint, hosted/iframe checkout, OAuth 2.0 v2 + PKCE, webhooks, Online Ordering and the App Market. It has NO announced agent-facing product feed — the one missing primitive.",
    confidence: "HIGH",
    source: "Clover developer docs",
  },
  {
    id: "authboost",
    claim: "Stripe's Authorization Boost reports a +3.8% average acceptance-rate uplift (up to ~+7%). No agentic-specific auth uplift datapoint exists publicly.",
    confidence: "MED",
    source: "Stripe — agentic uplift is FLAG / internal-estimate only",
  },
  {
    id: "tam",
    claim: "Analyst forecasts for agentic commerce by 2030 span widely: McKinsey ~$1T US / $3–5T global; Morgan Stanley a ~$385B US floor. Definitions differ (agent-influenced vs agent-executed).",
    confidence: "MED",
    source: "McKinsey, Morgan Stanley, Juniper, Bain",
  },
  {
    id: "square",
    claim:
      "Block/Square is pointing AI at seller operations (Managerbot) and consumer finance (Cash App Moneybot), not a consumer agentic-checkout product feed — leaving the SMB agentic-discovery lane open.",
    confidence: "MED",
    source: "Block, 2025–26",
  },
  {
    id: "replit",
    claim:
      "Replit's 2026 Razorpay partnership embeds payments at the platform level — Indian users pay in INR/UPI from day one with Razorpay handling compliance, FX and settlement, so Replit monetizes without a local entity. (Described as Razorpay's International Payments Suite, not explicitly a PayFac sub-merchant model.)",
    confidence: "MED",
    source: "Razorpay, Feb 2026",
  },
];

export const factById = (id: string) => FACTS.find((f) => f.id === id);
