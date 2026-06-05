/* ============================================================================
   Ops Lab — ripper.dev's autonomous-payment-ops demos, Clover-flavored.
   A/B Autopilot, AI Sandbox (routing optimizer), Community Recipes.
   All deterministic (no live keys); all on Clover Gateway + Clover Payment.
   ============================================================================ */

/* ---------------- A/B Autopilot ---------------- */

export interface Variant {
  id: "A" | "B";
  name: string;
  detail: string;
  conv: number; // final conversion %, revealed after simulation
}

export const AB_VARIANTS: Variant[] = [
  { id: "A", name: "Single-column · Apple Pay first", detail: "clover.js hosted fields · wallet on top", conv: 3.9 },
  { id: "B", name: "Two-column · express wallets", detail: "Apple/Google Pay express + card · summary left", conv: 4.6 },
];

export const AB_WINNER = "B";
export const AB_LIFT = "+18%"; // B over A

/* ---------------- AI Sandbox (routing optimizer) ---------------- */

export interface Route {
  id: string;
  name: string;
  auth: number; // %
  fee: number;  // %
  defaultTraffic: number; // %
}

export const SANDBOX_ROUTES: Route[] = [
  { id: "direct", name: "Clover direct", auth: 91.0, fee: 2.3, defaultTraffic: 40 },
  { id: "token", name: "Clover + network token", auth: 93.0, fee: 2.5, defaultTraffic: 40 },
  { id: "leastcost", name: "Clover least-cost + 3DS", auth: 89.0, fee: 1.9, defaultTraffic: 20 },
];

export const SANDBOX_REGIONS = ["US", "EU", "BR"];
export const SANDBOX_TICKET_CENTS = 4900;
/** AI's recommended traffic split (id → %). */
export const SANDBOX_SUGGESTED: Record<string, number> = { direct: 25, token: 60, leastcost: 15 };

export interface Projection { auth: number; fee: number; net: number }

// regional deltas — EU carries SCA/PSD2 friction; BR has higher local fees.
const REGION_DELTA: Record<string, { auth: number; fee: number }> = {
  US: { auth: 0, fee: 0 },
  EU: { auth: -0.6, fee: 0.1 },
  BR: { auth: -0.3, fee: 0.3 },
};

export function projectMix(traffic: Record<string, number>, region = "US"): Projection {
  const total = Object.values(traffic).reduce((a, b) => a + b, 0) || 1;
  let auth = 0, fee = 0;
  for (const r of SANDBOX_ROUTES) {
    const w = (traffic[r.id] ?? 0) / total;
    auth += w * r.auth;
    fee += w * r.fee;
  }
  const d = REGION_DELTA[region] ?? REGION_DELTA.US;
  auth += d.auth; fee += d.fee;
  // net conversion = projected auth minus a fixed downstream friction (~2.1pts)
  const net = Math.max(0, auth - 2.1);
  return { auth: +auth.toFixed(2), fee: +fee.toFixed(2), net: +net.toFixed(2) };
}

/* ---------------- Community Recipes ---------------- */

export interface Recipe { name: string; blurb: string; tags: string[]; score: number }

export const RECIPES: Recipe[] = [
  { name: "BRL Pix + cards subscription", blurb: "Hybrid checkout with Pix fallback, tokenized cards, and SMS recovery.", tags: ["LATAM", "SUBSCRIPTION", "WALLETS"], score: 128 },
  { name: "EU marketplace split payouts", blurb: "Platform fees, PSD2-ready, self-healing declines, Rapid Deposit splits.", tags: ["EU", "MARKETPLACE", "SPLIT"], score: 94 },
  { name: "QSR reorder + tips upsell", blurb: "One-tap reorder, tip presets, Apple Pay first, anomaly alerts.", tags: ["RESTAURANT", "UPSELL", "WALLETS"], score: 81 },
  { name: "Salon deposit + no-show fee", blurb: "Card-on-file deposit at booking, auto no-show charge, reminders.", tags: ["SERVICES", "DEPOSIT"], score: 67 },
];

export interface Thread { title: string; replies: number; score: number }

export const THREADS: Thread[] = [
  { title: "Issuer routing heuristics for soft declines", replies: 18, score: 212 },
  { title: "Designing retry ladders for wallet fallbacks", replies: 12, score: 168 },
  { title: "Chargeback storytelling templates", replies: 9, score: 140 },
  { title: "Rapid Deposit split-payout patterns", replies: 7, score: 96 },
];

export const RECIPE_PROMPTS = [
  "dark vertical checkout for BR Pix + cards, Portuguese copy, auto-retry via Pix + SMS",
  "marketplace split payouts, EU, PSD2 + self-healing declines",
  "QSR reorder with tip presets and Apple Pay first",
];

/** Deterministic co-created recipe from a prompt. */
export function coCreate(prompt: string): Recipe {
  const t = prompt.toLowerCase();
  const tags: string[] = [];
  if (t.includes("br") || t.includes("pix") || t.includes("latam")) tags.push("LATAM");
  if (t.includes("eu") || t.includes("psd2")) tags.push("EU");
  if (t.includes("subscription") || t.includes("recurring")) tags.push("SUBSCRIPTION");
  if (t.includes("marketplace") || t.includes("split")) tags.push("MARKETPLACE");
  if (t.includes("wallet") || t.includes("apple") || t.includes("pix")) tags.push("WALLETS");
  if (t.includes("reorder") || t.includes("upsell") || t.includes("qsr")) tags.push("UPSELL");
  if (!tags.length) tags.push("CLOVER");
  return {
    name: prompt.length > 42 ? prompt.slice(0, 42) + "…" : prompt,
    blurb: "Drafted on Clover Gateway + Clover Payment with self-healing declines and a settlement webhook. Tweak, save, share.",
    tags: tags.slice(0, 3),
    score: 0,
  };
}
