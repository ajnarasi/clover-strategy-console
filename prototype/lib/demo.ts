/* ============================================================================
   Live agent-checkout simulator — data + deterministic step builder.
   No network, no API keys. The /demo component is a pure timing engine over
   these steps, so the run is identical every time (live-room safe).
   ============================================================================ */

export type Actor = "CONSUMER" | "AGENT" | "CLOVER" | "TRUST" | "PAY" | "MERCHANT" | "CONCIERGE";

export const ACTOR_META: Record<Actor, { label: string; tone: string }> = {
  CONSUMER: { label: "Consumer", tone: "var(--text-dim)" },
  AGENT: { label: "AI Agent", tone: "oklch(82% 0.13 285)" },
  CLOVER: { label: "Clover", tone: "var(--green-bright)" },
  TRUST: { label: "Trust / Risk", tone: "oklch(78% 0.16 25)" },
  PAY: { label: "Clover Payments", tone: "var(--teal-bright)" },
  MERCHANT: { label: "Merchant", tone: "var(--amber)" },
  CONCIERGE: { label: "Concierge", tone: "oklch(82% 0.13 285)" },
};

export type DashState = "idle" | "pending" | "authorized" | "captured" | "complete";

export interface DemoStep {
  actor: Actor;
  title: string;
  detail: string;
  ms: number; // simulated latency shown on the clock
  feeCents?: number;
  http?: string[]; // transcript lines
  holds: string; // value-location ledger line after this step
  dash?: DashState; // merchant dashboard row state, if it changes
  cnpTick?: number; // increment the agent-channel CNP counter (cents)
}

export interface Scenario {
  key: string;
  label: string;
  prompt: string;
  merchant: string;
  totalCents: number;
  note: string;
}

export const SCENARIOS: Scenario[] = [
  {
    key: "reorder",
    label: "Reorder my usual",
    prompt: "Reorder my usual from Casa Rosa Taqueria",
    merchant: "Casa Rosa Taqueria · Austin, TX",
    totalCents: 1245,
    note: "Everyday reorder — the highest-frequency, stickiest agent behavior.",
  },
  {
    key: "discover",
    label: "Cold discovery",
    prompt: "Find a taco place near me open now and order 2 al pastor",
    merchant: "Casa Rosa Taqueria · Austin, TX",
    totalCents: 850,
    note: "Net-new demand — the merchant was invisible to the agent until now.",
  },
  {
    key: "subscribe",
    label: "Standing subscription",
    prompt: "Set up a weekly coffee-bean delivery from Ridgeline Roasters",
    merchant: "Ridgeline Roasters · Denver, CO",
    totalCents: 3600,
    note: "Recurring mandate — replenishment CNP under a standing credential.",
  },
  {
    key: "substitute",
    label: "Substitution mid-flow",
    prompt: "Order guacamole from Casa Rosa; if it's out, get the queso",
    merchant: "Casa Rosa Taqueria · Austin, TX",
    totalCents: 1190,
    note: "The Concierge agent answers an availability question on the merchant's behalf.",
  },
];

export const AGENT_LABELS = ["ChatGPT", "Gemini", "Copilot"];

const usd = (c: number) => `$${(c / 100).toFixed(2)}`;

/** Build the deterministic step list for a scenario + cosmetic agent label. */
export function buildSteps(scenarioKey: string, agentLabel: string): DemoStep[] {
  const s = SCENARIOS.find((x) => x.key === scenarioKey) ?? SCENARIOS[0];
  const recurring = s.key === "subscribe";
  const steps: DemoStep[] = [];

  steps.push({
    actor: "CONSUMER",
    title: "Consumer states intent",
    detail: `"${s.prompt}"`,
    ms: 0,
    holds: "Intent stated to the agent",
    http: [`${agentLabel} ◂ "${s.prompt}"`],
  });

  steps.push({
    actor: "AGENT",
    title: "Discover via Clover Agent Feed",
    detail: `${agentLabel} queries the agent-feed for ${s.merchant.split(" · ")[0]} — catalog, hours, live availability.`,
    ms: 180,
    holds: "Merchant + catalog discovered",
    http: [
      `GET /agent-feed/v1/merchants?q=${encodeURIComponent(s.merchant.split(" · ")[0])}&open=now`,
      `200 OK · feed_version=v2026.06.04-1187 · ${recurring ? "1 subscribable SKU" : "items[] returned"}`,
    ],
  });

  if (s.key === "substitute") {
    steps.push({
      actor: "CONCIERGE",
      title: "Concierge answers availability",
      detail: "Agent asks: is guacamole available? Concierge (real, feed-grounded): out of stock → offers queso per policy.",
      ms: 240,
      holds: "Substitution resolved before payment",
      http: [
        `POST /concierge/v1/ask  { "q": "is guacamole available?" }`,
        `200 OK · { available:false, substitute:"Queso (side)", confidence:0.96 }`,
      ],
    });
  }

  steps.push({
    actor: "AGENT",
    title: recurring ? "Sign AP2 Intent Mandate (recurring)" : "Sign AP2 Intent Mandate",
    detail: recurring
      ? "Agent signs a standing Intent Mandate: cadence=weekly, max_per_period set, on_behalf_of the real consumer."
      : "Agent signs an Intent Mandate: scope, max_amount, on_behalf_of the real consumer — a verifiable credential.",
    ms: 120,
    holds: "User authority delegated to the agent (scoped)",
    http: [
      `intent_mandate.vc { on_behalf_of:"usr_h83…", max_amount:${usd(s.totalCents + 300)}${recurring ? ', cadence:"weekly", max_per_period:' + usd(s.totalCents + 300) : ""} }`,
    ],
  });

  steps.push({
    actor: "AGENT",
    title: "Build cart + Cart Mandate",
    detail: "Agent assembles the cart from the feed and signs a Cart Mandate bound to the Intent.",
    ms: 90,
    holds: "Signed cart in flight",
    http: [`cart_mandate.vc { total:${usd(s.totalCents)}, within_intent:true, sig:✓ }`],
  });

  steps.push({
    actor: "CLOVER",
    title: "Clover agent-checkout endpoint",
    detail: "POST /agent-checkout — Clover ingests the mandate chain + payment intent on its existing acceptance stack.",
    ms: 110,
    holds: "Order received at the Clover rail",
    dash: "pending",
    http: [
      `POST /ecomm/v1/agent-checkout`,
      `  { merchant_id, cart, mandate_chain[2], credential_ref }`,
      `202 Accepted · order=ord_4471 · status=pending_risk`,
    ],
  });

  steps.push({
    actor: "TRUST",
    title: "Trust / Risk check (real agent)",
    detail: "Agent-vs-bot signature verified, order checked inside mandate scope, velocity nominal → PASS.",
    ms: 160,
    holds: "Agent verified, order within mandate",
    http: [
      `POST /risk/v1/agent-decision`,
      `200 OK · { decision:"pass", risk_score:12, reasons:["sig verified","within scope","velocity 2/24h"] }`,
    ],
  });

  steps.push({
    actor: "PAY",
    title: "Clover Payments authorize (CNP + auth-boost)",
    detail: "Delegated credential authorized on Clover's own payment gateway with network tokenization + auth-boost. This is the card-not-present authorization — Clover's stack, not a shared gateway.",
    ms: 220,
    feeCents: 0,
    holds: "Authorized (card-not-present) — funds held",
    dash: "authorized",
    http: [
      `POST /v1/charges  { capture:false, channel:"ecommerce", source:tok_…, amount:${s.totalCents} }`,
      `200 OK · approved · auth_code=CLV-A8842 · fraud_score=low`,
    ],
  });

  steps.push({
    actor: "PAY",
    title: "Capture & settle",
    detail: "Capture equals the cart total exactly; Clover Rapid-Deposit-eligible settlement.",
    ms: 140,
    feeCents: 40,
    holds: "Captured — pending settlement (T+1)",
    dash: "captured",
    cnpTick: s.totalCents,
    http: [
      `POST /v1/charges/ch_4471/capture  { amount:${s.totalCents} }`,
      `200 OK · captured=${usd(s.totalCents)} · fee=${usd(40)} · settle=T+1 (Rapid Deposit)`,
    ],
  });

  steps.push({
    actor: "MERCHANT",
    title: "Order lands in the merchant dashboard",
    detail: recurring
      ? "Ticket prints; a new Agent-channel order appears AND a weekly standing order is registered. Merchant did nothing."
      : "Ticket prints to the merchant; a new Agent-channel CNP order appears. The merchant did nothing to enable this.",
    ms: 80,
    holds: "Merchant funded T+1 · new CNP order on the books",
    dash: "complete",
    http: [`webhook → merchant: order.completed · channel="agent" · cnp=true`],
  });

  return steps;
}

/** Static comparison shown when a run completes. */
export const COMPARE_ROWS: { dim: string; before: string; after: string }[] = [
  { dim: "Discovery", before: "Merchant invisible to agents", after: "Discoverable via the agent feed" },
  { dim: "Checkout", before: "Human keys a card on a web form", after: "Signed, scoped mandate — no card keyed" },
  { dim: "Channel", before: "No agent channel exists", after: "New card-not-present channel" },
  { dim: "Fraud posture", before: "Generic CNP scoring", after: "Agent-attested + scoped mandate + velocity" },
  { dim: "Merchant effort", before: "Build an integration", after: "Zero — opt-out default" },
  { dim: "Money movement", before: "—", after: "Same proven Clover payment rail (auth / fraud / settle)" },
];
