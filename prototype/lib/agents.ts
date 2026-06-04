/* ============================================================================
   The CloverAgent agent suite — 7 agents across two sides.
   Each mirrors the BrainAgent contract: name, version, policy version, a
   versioned charter, typed inputs/outputs, enforced hard rules, cross-agent
   handoff and an audit trail. Two are REAL (Claude-backed); the rest are
   deterministic, contract-shaped simulations.
   ============================================================================ */

export type AgentSide = "rails" | "merchant";
export type Tone = "green" | "teal" | "amber" | "red" | "violet";

export interface AgentField {
  name: string;
  type: string;
  note?: string;
}

export interface AgentDef {
  id: string;
  name: string;
  side: AgentSide;
  tone: Tone;
  version: string;
  policyVersion: string;
  real: boolean;
  oneLiner: string;
  charter: string;
  inputs: AgentField[];
  outputs: AgentField[];
  hardRules: string[];
  handoff: string;
  /** A golden example output, shown on the card and used as the API fallback. */
  golden: Record<string, unknown>;
}

export const AGENTS: AgentDef[] = [
  {
    id: "catalog-feed",
    name: "Catalog / Feed Agent",
    side: "rails",
    tone: "green",
    version: "0.3.0",
    policyVersion: "policy-2026.06.01",
    real: false,
    oneLiner: "Projects each merchant's Clover inventory into an agent-readable product feed.",
    charter:
      "Reads the merchant's Clover catalog, hours and live availability and emits a normalized agent-feed document conformant to the emerging product-feed standards (ACP / Merchant feed). Stamps freshness, increments feed_version on any change, and never leaks PII.",
    inputs: [
      { name: "merchant_id", type: "string" },
      { name: "catalog_snapshot", type: "CloverCatalog", note: "items, modifiers, prices" },
      { name: "hours", type: "BusinessHours" },
      { name: "availability", type: "AvailabilityMap", note: "real-time in/out of stock" },
    ],
    outputs: [
      { name: "feed", type: "AgentFeedDoc", note: "items, prices, availability, fulfillment, hours" },
      { name: "feed_version", type: "string" },
      { name: "fresh_at", type: "iso8601" },
    ],
    hardRules: [
      "Never expose items flagged unavailable or age-restricted to an unverified agent.",
      "Every price + availability field carries a freshness timestamp.",
      "No PII in the feed.",
      "feed_version increments on any catalog change.",
    ],
    handoff: "→ Mandate Agent (catalog reference for cart construction)",
    golden: {
      merchant_id: "clv_casa_rosa_atx",
      feed_version: "v2026.06.04-1187",
      fresh_at: "2026-06-04T17:42:09Z",
      items: [
        { sku: "TACO-ALPASTOR", name: "Al Pastor Taco", price_cents: 425, available: true },
        { sku: "GUAC-SIDE", name: "Guacamole (side)", price_cents: 350, available: false },
        { sku: "QUESO-SIDE", name: "Queso (side)", price_cents: 395, available: true },
      ],
      hours: { mon_fri: "10:00–22:00", sat_sun: "09:00–23:00" },
    },
  },
  {
    id: "mandate",
    name: "Mandate Agent",
    side: "rails",
    tone: "teal",
    version: "0.4.1",
    policyVersion: "policy-2026.06.01",
    real: false,
    oneLiner: "Issues and validates AP2-style scoped delegated-payment mandates.",
    charter:
      "Turns a consumer delegation into signed Intent and Cart mandates (verifiable-credential shape). Enforces that the cart never exceeds the intent's max_amount, that recurring mandates carry an explicit cadence and per-period cap, and that every mandate is independently verifiable and revocable.",
    inputs: [
      { name: "delegation_request", type: "ConsumerDelegation" },
      { name: "agent_identity", type: "AgentAttestation" },
      { name: "scope", type: "MandateScope", note: "sku/category, max_amount, cadence, expiry" },
    ],
    outputs: [
      { name: "intent_mandate", type: "VerifiableCredential" },
      { name: "cart_mandate", type: "VerifiableCredential" },
      { name: "mandate_id", type: "string" },
      { name: "revocation_handle", type: "string" },
    ],
    hardRules: [
      "Cart total MUST be ≤ Intent max_amount — hard reject otherwise.",
      "Recurring requires explicit cadence + max_per_period.",
      "Expired or revoked mandate → hard reject.",
      "Every mandate carries on_behalf_of (a real human) and is independently verifiable.",
    ],
    handoff: "→ Checkout Agent (validated mandate chain)",
    golden: {
      mandate_id: "mnd_9f2c71",
      type: "cart_mandate",
      on_behalf_of: "usr_h83…(tokenized)",
      max_amount_cents: 2000,
      cart_total_cents: 1245,
      within_intent: true,
      cadence: null,
      expires_at: "2026-06-04T18:12:00Z",
    },
  },
  {
    id: "checkout",
    name: "Checkout Agent",
    side: "rails",
    tone: "green",
    version: "0.4.0",
    policyVersion: "policy-2026.06.01",
    real: false,
    oneLiner: "Turns an agent order + valid mandate into a Clover Payments auth → capture → settlement.",
    charter:
      "Accepts a validated mandate chain and cart, authorizes against the delegated credential on Clover's own payment gateway (with auth-boost + fraud), captures exactly the cart total, tags the transaction card-not-present, and emits the settlement timing and order record. Clover's stack — not CommerceHub.",
    inputs: [
      { name: "mandate_chain", type: "VerifiableCredential[]" },
      { name: "cart", type: "Cart" },
      { name: "merchant_id", type: "string" },
      { name: "credential_ref", type: "TokenRef" },
    ],
    outputs: [
      { name: "auth_result", type: "CloverAuthResult", note: "approved/declined + auth_code" },
      { name: "fee_breakdown", type: "FeeBreakdown" },
      { name: "settlement", type: "SettlementSpec", note: "T+1 / Rapid Deposit" },
      { name: "order_record", type: "Order", note: "CNP-tagged" },
    ],
    hardRules: [
      "No authorization without a Trust/Risk PASS AND a valid mandate (two-key rule).",
      "Amount captured equals the cart total exactly.",
      "Every transaction is tagged card-not-present.",
      "Emits a settlement-monitoring spec on capture.",
    ],
    handoff: "→ Trust/Risk Agent (must PASS first); → merchant dashboard on settle",
    golden: {
      auth: "approved",
      auth_code: "CLV-A8842",
      channel: "card-not-present",
      captured_cents: 1245,
      fee: { interchange_cents: 31, cnp_assessment_cents: 9 },
      settlement: "T+1 (Rapid Deposit eligible)",
    },
  },
  {
    id: "trust-risk",
    name: "Trust / Risk Agent",
    side: "rails",
    tone: "red",
    version: "0.5.0",
    policyVersion: "policy-2026.06.01",
    real: true,
    oneLiner: "Agent-specific fraud: is this a real agent for a real human, within mandate, at sane velocity?",
    charter:
      "Verifies the agent's attestation/signature against the network/agent public key, checks the order is inside the mandate scope, evaluates velocity, and returns pass / step-up / block with explicit reasons. Every decision is logged and auditable.",
    inputs: [
      { name: "agent_attestation", type: "AgentAttestation" },
      { name: "mandate_scope", type: "MandateScope" },
      { name: "order", type: "Cart" },
      { name: "velocity", type: "VelocityCounters" },
      { name: "consumer_history", type: "HistorySummary" },
    ],
    outputs: [
      { name: "decision", type: "'pass' | 'step_up' | 'block'" },
      { name: "risk_score", type: "number", note: "0–100" },
      { name: "reasons", type: "string[]" },
      { name: "velocity_verdict", type: "string" },
    ],
    hardRules: [
      "Agent signature must verify against the network/agent public key.",
      "Order outside mandate scope → block.",
      "Velocity over threshold → step-up or block.",
      "Decision logged with reasons (auditable).",
    ],
    handoff: "→ Checkout Agent (PASS unlocks one of the two keys)",
    golden: {
      decision: "pass",
      risk_score: 12,
      reasons: ["agent signature verified", "order within mandate scope", "velocity nominal (2/24h)"],
      velocity_verdict: "nominal",
    },
  },
  {
    id: "concierge",
    name: "Merchant Concierge Agent",
    side: "merchant",
    tone: "violet",
    version: "0.5.0",
    policyVersion: "policy-2026.06.01",
    real: true,
    oneLiner: "Answers an external agent's questions on the merchant's behalf — strictly from the live feed.",
    charter:
      "Fields questions from an external shopping agent about hours, availability, prep time and substitutions, answering only from the live feed and the merchant's substitution policy. Never invents availability; offers only policy-allowed substitutions; makes no commitments the merchant hasn't enabled.",
    inputs: [
      { name: "agent_question", type: "string" },
      { name: "feed", type: "AgentFeedDoc" },
      { name: "substitution_policy", type: "SubPolicy" },
    ],
    outputs: [
      { name: "answer", type: "ConciergeAnswer", note: "available? / substitute / ETA / hours" },
      { name: "confidence", type: "number" },
      { name: "source_fields", type: "string[]" },
    ],
    hardRules: [
      "Answer only from the live feed — never invent availability.",
      "Out-of-stock → offer only policy-allowed substitutions.",
      "No commitments the merchant hasn't enabled.",
    ],
    handoff: "→ Reorder Agent (if the question becomes a standing order)",
    golden: {
      answer: { available: false, item: "Guacamole", substitute: "Queso (side)", eta_min: 14 },
      confidence: 0.96,
      source_fields: ["availability.GUAC-SIDE", "substitution_policy.sides"],
    },
  },
  {
    id: "reorder",
    name: "Reorder / Replenishment Agent",
    side: "merchant",
    tone: "teal",
    version: "0.3.2",
    policyVersion: "policy-2026.06.01",
    real: false,
    oneLiner: "Proposes reorders and subscriptions within a standing mandate.",
    charter:
      "Watches consumer order history against a standing mandate and proposes reorder carts on cadence. Acts only within the active mandate and per-period cap, requires explicit confirmation on the first run of any subscription, and pauses on availability gaps rather than silently substituting.",
    inputs: [
      { name: "order_history", type: "OrderHistory" },
      { name: "standing_mandate", type: "VerifiableCredential" },
      { name: "cadence", type: "Cadence" },
      { name: "availability", type: "AvailabilityMap" },
    ],
    outputs: [
      { name: "proposed_cart", type: "Cart" },
      { name: "schedule", type: "Schedule" },
      { name: "requires_confirmation", type: "boolean" },
    ],
    hardRules: [
      "Acts only within an active standing mandate + max_per_period.",
      "First run of any subscription requires explicit consumer confirmation.",
      "Pauses on availability gaps instead of substituting silently.",
    ],
    handoff: "→ Mandate Agent (recurring mandate) → Checkout Agent",
    golden: {
      proposed_cart: [{ sku: "BEAN-RIDGE-12OZ", qty: 2 }],
      schedule: "every 14 days",
      requires_confirmation: true,
    },
  },
  {
    id: "growth",
    name: "Growth / Merchandising Agent",
    side: "merchant",
    tone: "green",
    version: "0.2.1",
    policyVersion: "policy-2026.06.01",
    real: false,
    oneLiner: "Merchandises the agent feed and narrates performance in plain English.",
    charter:
      "Suggests feed-level merchandising (bundles, attach items, hours/price hygiene) to lift agent conversion, and renders a plain-English narrative of the merchant's agent-channel performance. Read-and-recommend only — never changes prices or catalog without merchant approval.",
    inputs: [
      { name: "agent_channel_metrics", type: "ChannelMetrics" },
      { name: "feed", type: "AgentFeedDoc" },
      { name: "peer_benchmarks", type: "Benchmarks", note: "anonymized cross-merchant" },
    ],
    outputs: [
      { name: "recommendations", type: "Recommendation[]" },
      { name: "narrative", type: "string", note: "plain-English summary" },
    ],
    hardRules: [
      "Read-and-recommend only — no price/catalog change without merchant approval.",
      "Benchmarks are anonymized; never expose another merchant's data.",
    ],
    handoff: "→ Catalog/Feed Agent (apply approved merchandising)",
    golden: {
      recommendations: [
        { kind: "attach", detail: "Bundle 'chips + queso' — peers see +18% attach in agent carts" },
        { kind: "hours", detail: "Extend feed hours to 23:00 Fri/Sat — 22% of agent demand arrives after 22:00" },
      ],
      narrative: "Agent-channel orders up 31% week-over-week; al pastor is your top agent SKU.",
    },
  },
];

export const REAL_AGENT_IDS = AGENTS.filter((a) => a.real).map((a) => a.id);
