/* ============================================================================
   Competitive landscape — plotted on reach (x) × agent-readiness (y), 0–100.
   Honest read: Clover's edge is assembly + a boarded base + a settlement rail,
   not protocol invention. Shopify is the real threat; Square's ops-AI focus is
   Clover's opening.
   ============================================================================ */

export type Camp = "discovery" | "acceptance" | "rails" | "platform";

export interface Player {
  id: string;
  name: string;
  reach: number; // SMB / merchant reach, 0–100
  readiness: number; // agentic-commerce readiness, 0–100
  camp: Camp;
  tone: string;
  shipping: string;
  vsClover: string;
}

export const CAMPS: Record<Camp, { label: string; tone: string }> = {
  discovery: { label: "Merchant discovery / feeds", tone: "var(--green-bright)" },
  acceptance: { label: "Acceptance optimization", tone: "var(--teal-bright)" },
  rails: { label: "Agentic rails / networks", tone: "oklch(82% 0.13 285)" },
  platform: { label: "SMB commerce platform", tone: "var(--amber)" },
};

export const PLAYERS: Player[] = [
  {
    id: "shopify",
    name: "Shopify",
    reach: 80,
    readiness: 95,
    camp: "discovery",
    tone: "var(--green-bright)",
    shipping: "Agentic Storefronts ON by default for US merchants (Mar 2026); UCP with Google; syndicates to ChatGPT/Copilot/Gemini. AI orders ~11× YoY.",
    vsClover: "The real threat. Already did the 'on-by-default' move — but serves online-first DTC, not Clover's offline-first SMB base.",
  },
  {
    id: "stripe",
    name: "Stripe + OpenAI",
    reach: 78,
    readiness: 92,
    camp: "acceptance",
    tone: "var(--teal-bright)",
    shipping: "Agentic Commerce Protocol (open), Shared Payment Tokens, Instant Checkout in ChatGPT, Authorization Boost (+3.8%).",
    vsClover: "Owns the protocol + a rail. But ACP is PSP-agnostic — Clover/Fiserv can be a compatible processor rather than a competitor.",
  },
  {
    id: "square",
    name: "Block / Square",
    reach: 72,
    readiness: 38,
    camp: "platform",
    tone: "var(--amber)",
    shipping: "Managerbot (seller-ops AI) and Cash App Moneybot. Open-sourced goose.",
    vsClover: "Closest direct SMB rival — but pointing AI at seller ops, NOT consumer agentic checkout. This is Clover's opening.",
  },
  {
    id: "adyen",
    name: "Adyen",
    reach: 55,
    readiness: 70,
    camp: "acceptance",
    tone: "var(--teal-bright)",
    shipping: "Merchant-control framework + cryptographic mandate handling; partners on AP2 and UCP.",
    vsClover: "Enterprise-first; not an SMB POS base. Strong on mandates, weak on Clover's installed-base reach.",
  },
  {
    id: "checkout",
    name: "Checkout.com",
    reach: 40,
    readiness: 62,
    camp: "acceptance",
    tone: "var(--teal-bright)",
    shipping: "Intelligent Acceptance (AI acceptance optimization); doubling down on agentic + US.",
    vsClover: "Acceptance-optimization play; no SMB merchant surface to compete for discovery.",
  },
  {
    id: "visa-mc",
    name: "Visa · Mastercard",
    reach: 98,
    readiness: 85,
    camp: "rails",
    tone: "oklch(82% 0.13 285)",
    shipping: "Visa Intelligent Commerce + Trusted Agent Protocol; Mastercard Agent Pay + Agentic Tokens.",
    vsClover: "Not a competitor — a rail Fiserv already partners on (Dec 2025). Clover rides these from strength.",
  },
  {
    id: "clover",
    name: "Clover (today)",
    reach: 88,
    readiness: 14,
    camp: "platform",
    tone: "var(--green-bright)",
    shipping: "~910K merchants, ~$300B GPV, full CNP stack — but NO agent-facing feed. A no-show in the agent channel.",
    vsClover: "The starting point. Huge reach, near-zero agentic readiness. CloverAgent moves the dot up and to the right.",
  },
  {
    id: "cloveragent",
    name: "Clover + CloverAgent",
    reach: 90,
    readiness: 82,
    camp: "discovery",
    tone: "var(--green)",
    shipping: "Base-wide agent feed (opt-out), agent-checkout on the existing rail, Visa/MC agentic credentials, a merchant agent suite.",
    vsClover: "Where this pitch takes Clover: the boarded base made agent-ready by default — the one position rivals can't cheaply assemble.",
  },
];

export const HONEST_MOAT =
  "The honest read: Clover does not out-invent Stripe or Shopify on protocols. The moat is assembly — a boarded base of ~910K merchants, a catalog Clover already stores, a settlement relationship, and Fiserv's signed Visa/Mastercard agentic rails. A competitor could replicate the feed in 12–18 months; none can replicate the installed base. Speed and default-on are the advantage.";
