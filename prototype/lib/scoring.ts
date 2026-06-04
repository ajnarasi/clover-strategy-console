/* ============================================================================
   Build vs Partner — a live weighted-decision model over the five layers of
   the agentic stack. For each layer we score three postures (build / adopt a
   standard / partner) against weighted criteria; the weights are draggable so
   the room can re-rank the recommended posture in real time.
   ============================================================================ */

export interface Criterion {
  id: string;
  name: string;
  weight: number; // 1–5, editable
  hint: string;
}

export type Posture = "build" | "adopt" | "partner";

export interface Layer {
  id: string;
  name: string;
  detail: string;
  rail: string; // the real-world rail/standard this maps to
  scores: Record<Posture, Record<string, number>>; // criterion id → 1–5
  recommended: Posture;
  rationale: string;
}

export const CRITERIA: Criterion[] = [
  { id: "speed", name: "Speed to market", weight: 5, hint: "How fast can we ship the MVP?" },
  { id: "optionality", name: "Optionality / antifragility", weight: 4, hint: "Survives the protocol stack shaking out differently." },
  { id: "moat", name: "Defensibility", weight: 3, hint: "Builds a durable, hard-to-copy advantage." },
  { id: "cost", name: "Cost / effort", weight: 3, hint: "Lower build + run cost scores higher." },
  { id: "control", name: "Control of experience", weight: 2, hint: "Owns the merchant-facing surface and data." },
];

export const POSTURE_LABEL: Record<Posture, string> = {
  build: "Build internally",
  adopt: "Adopt a standard",
  partner: "Partner the rail",
};

export const LAYERS: Layer[] = [
  {
    id: "feed",
    name: "Product feed",
    detail: "Project Clover catalogs into an agent-readable feed.",
    rail: "ACP / Merchant feed schema (adopt) — Clover owns the projection (build)",
    scores: {
      build: { speed: 3, optionality: 4, moat: 5, cost: 2, control: 5 },
      adopt: { speed: 5, optionality: 5, moat: 4, cost: 4, control: 4 },
      partner: { speed: 4, optionality: 2, moat: 2, cost: 4, control: 2 },
    },
    recommended: "adopt",
    rationale: "Adopt the open feed schema (ACP), build the projection from Clover's catalog. The catalog is the moat; the schema is commodity.",
  },
  {
    id: "mandate",
    name: "Mandate / credential",
    detail: "Scoped, signed delegated-payment authority.",
    rail: "Google AP2 mandates + Visa/MC agentic tokens",
    scores: {
      build: { speed: 1, optionality: 1, moat: 2, cost: 1, control: 4 },
      adopt: { speed: 5, optionality: 5, moat: 3, cost: 5, control: 3 },
      partner: { speed: 5, optionality: 4, moat: 3, cost: 4, control: 2 },
    },
    recommended: "adopt",
    rationale: "Adopt AP2 verifiable-credential mandates. Building a competing authorization model would be slow and fragile (Taleb's point).",
  },
  {
    id: "checkout",
    name: "Agent-checkout endpoint",
    detail: "Ingest cart + mandate on Clover's acceptance stack.",
    rail: "Clover Ecommerce API + /v1/charges (extend)",
    scores: {
      build: { speed: 4, optionality: 4, moat: 5, cost: 3, control: 5 },
      adopt: { speed: 4, optionality: 4, moat: 3, cost: 4, control: 3 },
      partner: { speed: 3, optionality: 2, moat: 1, cost: 3, control: 1 },
    },
    recommended: "build",
    rationale: "Build — but as a thin front door on the EXISTING Clover CNP rail. This is the surface that makes the base agent-ready; we must own it.",
  },
  {
    id: "fraud",
    name: "Fraud / trust",
    detail: "Agent-specific risk + verification.",
    rail: "Clover Payments fraud + Visa TAP agent identity",
    scores: {
      build: { speed: 3, optionality: 3, moat: 4, cost: 2, control: 5 },
      adopt: { speed: 4, optionality: 4, moat: 3, cost: 4, control: 4 },
      partner: { speed: 5, optionality: 4, moat: 4, cost: 5, control: 3 },
    },
    recommended: "partner",
    rationale: "Extend Clover's own payment-fraud tooling and ride Visa Trusted Agent Protocol for agent-vs-bot identity. Clover owns its fraud stack; TAP is the network layer.",
  },
  {
    id: "settle",
    name: "Auth & settlement",
    detail: "Authorize, capture, fund the merchant.",
    rail: "Clover Payments gateway + Clover Rapid Deposit (existing)",
    scores: {
      build: { speed: 1, optionality: 2, moat: 2, cost: 1, control: 3 },
      adopt: { speed: 3, optionality: 3, moat: 2, cost: 3, control: 2 },
      partner: { speed: 5, optionality: 4, moat: 5, cost: 5, control: 4 },
    },
    recommended: "partner",
    rationale: "Reuse — this is Clover's own proven payment gateway and Rapid Deposit. Never rebuild auth/settlement; route the new channel through Clover's existing rail.",
  },
];

export function bestPosture(layer: Layer, criteria: Criterion[]): { posture: Posture; pct: number }[] {
  const maxW = criteria.reduce((a, c) => a + c.weight * 5, 0);
  const result = (Object.keys(layer.scores) as Posture[]).map((posture) => {
    const raw = criteria.reduce((a, c) => a + c.weight * (layer.scores[posture][c.id] ?? 0), 0);
    return { posture, pct: Math.round((raw / maxW) * 100) };
  });
  return result.sort((a, b) => b.pct - a.pct);
}

export const POSTURE_SUMMARY =
  "Across the five layers the recommended posture is consistent: reuse the rails Clover already owns (its own payment gateway, fraud, settlement, Rapid Deposit), partner the network rails Fiserv co-governs (Visa/MC agentic credentials), adopt the open standards (ACP feed, AP2 mandates), and build only the thin Clover surface that makes the base agent-ready — the feed projection and the agent-checkout endpoint. Build the layer, not the rails. (Clover runs on its own stack — independent of CommerceHub.)";
