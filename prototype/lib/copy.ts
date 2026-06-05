/* ============================================================================
   Narrative content for the CloverAgent console.
   Kept in one place so the talk-track and the UI never drift.
   Figures tagged ILLUSTRATIVE are directional, not a forecast; FLAG items must
   be confirmed against Clover internal data before the room (see RESEARCH-BRIEF).
   ============================================================================ */

export const HEADLINE =
  "In the agent channel, Clover is a no-show.";

export const SUBHEAD =
  "We make Clover the acceptance layer underneath agentic commerce — the entire merchant base transactable by any AI agent, with zero merchant work — and give every merchant its own commerce agents. Every agent order is card-not-present.";

/** The crux of the ask: Fiserv already signed the rails — the merchant surface is missing. */
export const THE_GAP =
  "Fiserv already signed the rails — Visa Trusted Agent Protocol and Mastercard Agent Pay, both December 2025, and the Visa release names Clover merchants. What doesn't exist yet is the Clover merchant surface those rails plug into: the agent-facing product feed, the agent-checkout endpoint, the merchant agent suite. CloverAgent is that surface. We are not waiting on the industry — we are finishing what Fiserv started.";

/** Why now — the channel is real and a direct competitor already moved. */
export const URGENCY =
  "This is not a 2028 bet. Shopify turned Agentic Storefronts on by default for US merchants in March 2026 and reports AI-attributed orders up ~11× year-over-year. The agent channel is live, and the merchant who is discoverable wins the reorder. Every month Clover is a no-show, that demand routes to a merchant who isn't.";

export const PILLARS = [
  {
    n: "01",
    title: "The catalog already exists",
    body:
      "The agent-readable feed is a projection of inventory Clover already stores — published to the emerging feed standards (OpenAI/ACP product feed, Google-AP2-discoverable). Merchant work is zero. Opt-out, not opt-in. Every rival has to convince merchants to do work; Clover flips a switch.",
    tone: "green" as const,
  },
  {
    n: "02",
    title: "Delegated payment is a credential we already issue",
    body:
      "An agent-scoped, mandate-bound token rides the network agentic rails (Visa Intelligent Commerce, Mastercard Agent Pay, Amex) and/or shared-payment-token schemes (Stripe ACP / OpenAI Instant Checkout). The mandate chain is validated before money moves. Clover binds the credential — it does not invent one.",
    tone: "teal" as const,
  },
  {
    n: "03",
    title: "The agent endpoint extends Clover's existing CNP rail",
    body:
      "Clover already runs clover.js tokenization, the charges API, hosted/iframe checkout, OAuth 2.0 + PKCE, webhooks and Online Ordering. The agent-checkout endpoint is a new front door on Clover's own acceptance stack — Clover's payment gateway handles auth, fraud and settlement. (Clover is its own platform; it does not route through CommerceHub.) Extend, don't greenfield.",
    tone: "green" as const,
  },
  {
    n: "04",
    title: "A merchant-side agent suite makes the merchant the customer",
    body:
      "Beyond being discoverable, each merchant gets agents — Concierge, Reorder, Growth — that answer agent questions, drive replenishment and merchandise. 'Agent-ready' becomes 'agent-operated.' That is the stickiness and NRR layer, not just the acceptance layer.",
    tone: "violet" as const,
  },
];

/** The three auditable ways this grows CNP volume — modeled separately. */
export const MECHANISMS = [
  {
    key: "net-new",
    label: "Net-new agent demand",
    tone: "green" as const,
    body:
      "Discovery orders that do not exist today — 'tacos near me', 'best-rated roaster that ships'. Pure incremental card-not-present GMV that today routes to an agent-ready competitor or simply never reaches the merchant.",
  },
  {
    key: "shift",
    label: "Channel-shift to agent CNP",
    tone: "amber" as const,
    body:
      "Phone orders and walk-ins re-routed through an agent. This converts card-present or non-Clover CNP into Clover CNP. We model it at the CNP-vs-CP economic delta, never at full value — this is the honest answer to the cannibalization question.",
  },
  {
    key: "reorder",
    label: "Reorder & replenishment",
    tone: "teal" as const,
    body:
      "'Reorder my usual.' The highest-frequency, stickiest agent behavior — recurring agent-initiated CNP under a standing mandate. This is where attach compounds across the three-year ramp.",
  },
];

/** Who wins, per party — always answer every incentive (the Microsoft-pack rule). */
export const INCENTIVES = [
  {
    party: "The merchant",
    tone: "green" as const,
    win: "Becomes reachable by every AI agent and earns net-new CNP orders — with zero setup, zero integration, zero new dashboard. Plus an agent suite that answers and reorders on their behalf.",
  },
  {
    party: "Clover",
    tone: "teal" as const,
    win: "Closes the named 'no-show' liability, grows the exact line leadership mandated growing (CNP / software-attach), and deepens lock-in with an agent-operated store the merchant won't leave.",
  },
  {
    party: "Fiserv",
    tone: "violet" as const,
    win: "Grows a new, structurally-CNP channel on Clover's own payment rails (a Fiserv platform), and sets up the Phase-2 agentic VAS take-rate on the network rails Fiserv already co-governs.",
  },
];

/** RACI across the agent-checkout flow. ("pay" = Clover Payments, Clover's own gateway.) */
export const RACI: { step: string; clover: string; pay: string; core: string; rail: string; agent: string }[] = [
  { step: "Catalog → agent feed", clover: "Owns (project inventory)", pay: "—", core: "—", rail: "Feed schema", agent: "Consumes" },
  { step: "Delegated credential", clover: "Binds token to merchant", pay: "Tokenization (clover.js)", core: "Issuing (opt.)", rail: "Agentic credential", agent: "Presents mandate" },
  { step: "Agent-checkout intake", clover: "Owns endpoint", pay: "—", core: "—", rail: "Mandate format", agent: "Submits cart + mandate" },
  { step: "Trust / fraud", clover: "Policy", pay: "Owns scoring", core: "—", rail: "Agent attestation", agent: "Supplies signature" },
  { step: "Authorize (CNP)", clover: "Initiates", pay: "Owns auth + boost", core: "—", rail: "Network auth", agent: "—" },
  { step: "Capture / settle", clover: "Initiates", pay: "Owns", core: "Funding / settlement", rail: "Network clearing", agent: "—" },
  { step: "Confirm → merchant", clover: "Owns dashboard", pay: "Webhook", core: "—", rail: "—", agent: "Receives receipt" },
];

export const ROADMAP = [
  {
    phase: "Phase 1",
    title: "Feed + discovery",
    window: "Q1 — pilot cohort",
    tone: "green" as const,
    scope:
      "Project a pilot cohort's catalogs to the agent-feed standards; make ~50 high-frequency QSR / coffee merchants discoverable in agent surfaces. Read-only. No money movement yet.",
    owner: "Clover Platform + Clover Ecommerce",
    metric: "Merchants live & discoverable; agent impressions",
    gate: false,
  },
  {
    phase: "Phase 2",
    title: "Mandates + agent checkout",
    window: "Q2–Q3 — kill/scale gate",
    tone: "teal" as const,
    scope:
      "Scoped AP2 mandates + the agent-checkout endpoint on Clover's own payment gateway (auth + fraud + settlement). Real CNP transactions. Gated on Phase-1 hitting a real agent-order threshold — not the calendar.",
    owner: "Clover Ecommerce + Clover Payments + Risk",
    metric: "Authorized agent CNP orders; fraud rate within band",
    gate: true,
  },
  {
    phase: "Phase 3",
    title: "Reorder + broad rollout + monetize",
    window: "Q4+ — scale",
    tone: "violet" as const,
    scope:
      "Proactive reorder/replenishment + the merchant agent suite; roll opt-out enablement across the orderable base. Turn on the Phase-2 agentic VAS take-rate (AGENTICMON) once volume is proven.",
    owner: "Clover + Fiserv VAS",
    metric: "Attach %, agent CNP GMV, NRR lift, take-rate revenue",
    gate: false,
  },
];

export const OBJECTIONS = [
  {
    q: "This just cannibalizes higher-economics card-present interchange.",
    a: "The model splits net-new from channel-shift and prices shifted volume at the CNP-vs-CP delta only. The bulk of the prize is net-new and reorder demand that doesn't exist today. For the shifted slice, a CNP order Clover keeps beats a card-present order Clover loses to an agent-ready rival. It also aligns with leadership's own 'invest in CNP, defend card-present' mandate.",
  },
  {
    q: "Who eats the loss when an agent places a fraudulent or wrong order?",
    a: "Agent transactions ride the network agentic rails purpose-built for cryptographic agent-vs-bot verification and signed, scoped consumer mandates (Visa Intelligent Commerce, Mastercard Agent Pay, Google AP2). The mandate is validated before money moves. Clover's own payment fraud tooling extends to the channel, and merchants keep an opt-out plus per-merchant controls.",
  },
  {
    q: "If ChatGPT and Gemini own the consumer, isn't Clover reduced to a dumb pipe?",
    a: "The merchant is our customer, not the consumer. We don't need to own consumer discovery to win — we own merchant reachability, the catalog, the credential binding and the settlement. That's the supply-side layer where Shopify sat a decade ago. Being the indispensable rail is the durable position.",
  },
  {
    q: "Why build this instead of letting Stripe ACP or Visa do it?",
    a: "Partner the rails, build the layer. A competing protocol would be slow and fragile; we win by being protocol-agnostic on top and leveraging the one thing partners can't replicate — Clover's boarded base and existing catalog. Fiserv is already inside these ecosystems, so we partner from strength.",
  },
  {
    q: "What about regulatory exposure on agent-initiated money movement?",
    a: "Agent transactions are anchored by signed, scoped, revocable consumer mandates (AP2 / network agentic credentials) — explicit consent is the regulatory point of the protocols. Credentials are tokenized and agent-scoped, never raw PANs. We align to the networks' agentic rules rather than inventing an authorization model. No stablecoin needed for the MVP.",
  },
  {
    q: "Publishing 900K merchants' catalogs by default — data quality and consent?",
    a: "Opt-out with merchant-visible controls and a quality gate: only sufficiently-structured catalogs auto-publish. The opt-out and the fraud-liability posture are engineered as the governing controls of the flywheel, not afterthoughts.",
  },
];
