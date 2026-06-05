/* ============================================================================
   Clover Payments Lab — the Foundry reimagined in ripper.dev's mold.
   Ripper: "AI payments that run themselves." Autonomous onboarding, checkout,
   declines, disputes; an embedded payments layer UNDERNEATH AI dev-tools. Port:
   Ripper sits under the vibe-coders; Clover plays that role for ~900K SMBs (it's
   the platform on Fiserv's rails, not a PayFac). The Lab turns
   Clover's stack into an AI-native surface — merchants onboard by chatting,
   generate a checkout from a prompt, and let copilots wire + run payments. All
   on Clover Gateway + Clover Payment. Same agenda as Foundry (stand up Clover
   e-commerce, grow card-not-present); the workflow is conversational + autonomous.

   Faithful to ripper's three signature flows: (1) onboarding chat → live
   automation timeline, (2) prompt → checkout + embed, (3) conversation-gated
   backend-wiring copilot. Plus a persistent Payments Copilot and the Ops Lab.
   ============================================================================ */

export type Tone = "green" | "teal" | "amber" | "red" | "violet";

export const LAB = {
  headline: "clover payments that run themselves.",
  sub: "onboarding, checkout, declines and disputes — handled by clover copilots while the merchant ships product. describe it, clover builds it, clover runs it.",
  funnel:
    "Foundry is the acquisition funnel — not a second bet. Every store it stands up is born card-not-present and agent-ready, a brand-new merchant that flows straight into the demand network. It's additive to the demand engine, on the same Clover acceptance layer — the on-ramp that mints the merchants the agent channel then transacts.",
  thesis:
    "Ripper put an embedded payments layer underneath the AI dev-tools so a developer never touches a merchant account. Clover isn't a PayFac — it's the platform — but it already plays that role for ~910K boarded SMBs: the acceptance layer they never have to think about. The Lab makes Clover AI-native: a merchant onboards by chatting, generates a Clover checkout from a sentence, and lets copilots wire the backend and run declines, disputes and settlement — never a dashboard.",
};

export const HERO_STATS = [
  { n: "0", l: "dashboards · ever" },
  { n: "100%", l: "autonomous ops" },
  { n: "<3s", l: "merchant verified" },
  { n: "24/7", l: "dispute coverage" },
];

/* ---------------- flow tiles ---------------- */

export interface FlowTile { id: string; href: string; label: string; blurb: string; glyph: string; tone: Tone; track: "onboarding" | "alt" }

export const FLOWS: FlowTile[] = [
  { id: "onboarding", href: "/onboarding", label: "Onboarding Copilot", blurb: "Spin up a full Clover payment + store stack by chatting with an AI guide. Registry pull, storefront scan, KYC, underwriting — a live automation trace, no PDF forms.", glyph: "◇", tone: "green", track: "onboarding" },
  { id: "gen-checkout", href: "/gen-checkout", label: "Generative Checkout", blurb: "Describe a checkout — “neon checkout for EU”, “subscription Pro” — and Clover generates it, live, with an embed snippet. Clover Gateway + Payment, issuer-aware.", glyph: "▧", tone: "teal", track: "onboarding" },
  { id: "checkout-chat", href: "/checkout-chat", label: "Checkout Copilot", blurb: "Chat to wire the backend: the copilot reads the site, drafts the checkout, then co-designs callbacks, webhooks, settlement and A/B — stage by stage.", glyph: "◈", tone: "violet", track: "onboarding" },
  { id: "builder", href: "/builder", label: "Visual Builder", blurb: "Prefer point-and-click? The visual store builder publishes a complete site on Clover.", glyph: "▢", tone: "green", track: "alt" },
  { id: "connect", href: "/connect", label: "Shopify Connector", blurb: "Already on Shopify? Keep the storefront, move checkout to Clover Gateway + Payment.", glyph: "⇄", tone: "amber", track: "alt" },
  { id: "launch", href: "/launch", label: "CLI Launch", blurb: "Terminal-first? `clover init` spins up the store via the dynamic agent DAG.", glyph: "▸", tone: "teal", track: "alt" },
];

/* ---------------- Ops Lab ---------------- */

export interface OpsTile { label: string; blurb: string; glyph: string; tone: Tone; stat?: string; href?: string }

export const OPS: OpsTile[] = [
  { label: "A/B Autopilot", blurb: "Seeds variants, runs the simulation and auto-picks the winning checkout recipe.", glyph: "⊞", tone: "teal", href: "/ab" },
  { label: "AI Sandbox", blurb: "Routing optimizer across Clover routes — auth rates, fees, region mix. “Suggest mix” projects net conversion.", glyph: "◑", tone: "teal", href: "/sandbox" },
  { label: "Community Recipes", blurb: "Browse, upvote and co-create payment flows — “BRL Pix + cards subscription”, “marketplace split payouts”.", glyph: "✦", tone: "violet", href: "/recipes" },
  { label: "Explainable Declines", blurb: "Decline codes translated into merchant + shopper narratives with recommended fixes and one-click retry routing.", glyph: "⚠", tone: "amber", stat: "8.1% recovery uplift" },
  { label: "Self-Healing Retries", blurb: "Dynamic retries, wallet fallbacks and guided shopper messaging recover failed payments automatically.", glyph: "↻", tone: "green" },
  { label: "Dispute Autopilot", blurb: "The copilot gathers evidence, builds the case and submits representments — chargebacks won while you sleep.", glyph: "⚖", tone: "violet" },
];

/* ---------------- shared: a chat beat that can reveal a side-panel item ---------------- */

export interface ChatBeat { from: "copilot" | "merchant"; text: string; reveal?: string; ms?: number }

/* ---------------- 1 · onboarding copilot (chat → automation timeline) ---------------- */

export const BUSINESS_TYPES = ["Restaurant", "Retail", "Salon / spa", "Coffee / subscription", "Services"];

export interface TraceStep { id: string; at: string; label: string; detail: string; tone: Tone }

export const ONBOARDING_TRACE: TraceStep[] = [
  { id: "registry", at: "00:11", label: "Business registry sync", detail: "Directors + ownership ingested automatically · good standing", tone: "green" },
  { id: "crawl", at: "00:46", label: "Storefront crawl", detail: "Catalog + policy scrape · brand risk 2.1 / 10 (low)", tone: "teal" },
  { id: "kyc", at: "01:18", label: "KYC capture", detail: "Beneficial-owner OCR + liveness + sanctions sweep · cleared", tone: "violet" },
  { id: "merchant", at: "01:40", label: "Clover merchant provisioned", detail: "Boarded merchant + sub-merchant ID · MID clv_mer_7741", tone: "green" },
  { id: "gateway", at: "02:00", label: "Clover Gateway + Payment", detail: "clover.js keys (PAKMS) · /v1/charges live · Card · Apple/Google Pay · ACH", tone: "teal" },
  { id: "payout", at: "02:14", label: "Payout ledger + penny test", detail: "Rapid Deposit scheduled · $0.10 settlement test queued · awaits e-sign", tone: "green" },
];

export function onboardingBeats(name: string, type: string): ChatBeat[] {
  const n = name || "your business";
  return [
    { from: "copilot", text: `welcome to the clover onboarding copilot. i can prefill compliance from public records — what’s the business name?` },
    { from: "merchant", text: name || "Casa Rosa Taqueria" },
    { from: "copilot", text: `parsing the business registry for “${n}”…`, reveal: "registry" },
    { from: "copilot", text: `got it — autopopulated directors, ownership and good-standing. send your storefront URL and i’ll scan it.` },
    { from: "merchant", text: `${n.toLowerCase().replace(/[^a-z0-9]+/g, "")}.com` },
    { from: "copilot", text: `scanning storefront + compliance signals…`, reveal: "crawl" },
    { from: "copilot", text: `nice — scraped your ${type.toLowerCase()} catalog, matched support email, pulled privacy + terms. brand risk is low.` },
    { from: "copilot", text: `now KYC — beneficial owner ID. drop it on the right or type it; i’ll OCR + liveness it.`, reveal: "kyc" },
    { from: "merchant", text: "uploaded passport + bank letter" },
    { from: "copilot", text: `clean — OCR matched the owner at 98% confidence, sanctions sweep clear.` },
    { from: "copilot", text: `provisioning your clover merchant account + sub-merchant ID…`, reveal: "merchant" },
    { from: "copilot", text: `wiring clover gateway + clover payment — clover.js tokenization and /v1/charges, with apple pay, google pay and ach.`, reveal: "gateway" },
    { from: "copilot", text: `scheduling payouts (rapid deposit) and a $0.10 penny test. agreements queued for e-sign.`, reveal: "payout" },
    { from: "copilot", text: `✓ your payment stack is live. ${type} storefront published and registered to the agent feed — you can take card-not-present orders now.` },
  ];
}

export function onboardingResult(name: string, type: string) {
  const slug = (name || "casarosa").toLowerCase().replace(/[^a-z0-9]+/g, "");
  return {
    merchantId: "clv_mer_7741",
    subMerchant: "clv_sub_7741a",
    storeUrl: `${slug}.clover.store`,
    gateway: "Clover Gateway · clover.js",
    payment: "Clover Payment · Card · Apple/Google Pay · ACH",
    payout: "Rapid Deposit (T+1)",
    type,
  };
}

/* ---------------- 2 · generative checkout (prompt → preview + embed) ---------------- */

export interface GenConfig {
  theme: "dark" | "light" | "neon" | "holiday";
  accent: string;
  layout: "single" | "two-column" | "wizard";
  currency: string;
  methods: string[];
  headline: string;
  cta: string;
  recurring: string | null;
}

export const GEN_PROMPTS = [
  "neon checkout for a QSR in the EU",
  "subscription — monthly ‘Pro’ plan, $29",
  "two-column dark checkout with wallets",
  "light holiday gift checkout, BRL",
  "single-page donation, cover-the-fee",
  "multi-step wizard checkout, Apple Pay + ACH",
];

export function parsePrompt(p: string): GenConfig {
  const t = p.toLowerCase();
  const theme: GenConfig["theme"] = t.includes("neon") ? "neon" : t.includes("holiday") || t.includes("christmas") || t.includes("gift") ? "holiday" : t.includes("light") ? "light" : "dark";
  const layout: GenConfig["layout"] = t.includes("two-column") || t.includes("two column") ? "two-column" : t.includes("wizard") || t.includes("multi-step") ? "wizard" : "single";
  const currency = t.includes("eu") || t.includes("eur") ? "EUR" : t.includes("brl") || t.includes("brazil") ? "BRL" : t.includes("gbp") || t.includes("uk") ? "GBP" : "USD";
  const recurring = t.includes("subscription") || t.includes("monthly") || t.includes("recurring") ? "recurring" : null;
  const methods = ["Card"];
  if (t.includes("apple")) methods.push("Apple Pay");
  if (t.includes("google")) methods.push("Google Pay");
  if (t.includes("wallet")) { if (!methods.includes("Apple Pay")) methods.push("Apple Pay"); if (!methods.includes("Google Pay")) methods.push("Google Pay"); }
  if (t.includes("ach") || t.includes("bank")) methods.push("ACH");
  if (methods.length === 1) methods.push("Apple Pay", "Google Pay");
  const accent = theme === "neon" ? "oklch(80% 0.18 320)" : theme === "holiday" ? "oklch(72% 0.18 25)" : theme === "light" ? "oklch(80% 0.13 285)" : "var(--green-bright)";
  const cta = recurring ? "Start subscription" : currency === "EUR" ? "Pay €" : currency === "BRL" ? "Pagar" : "Pay now";
  return { theme, accent, layout, currency, methods, headline: recurring ? "Subscribe" : "Secure checkout", cta, recurring };
}

export function embedSnippet(cfg: GenConfig): string {
  const id = "clover-checkout-" + Math.abs(hash(JSON.stringify(cfg))).toString(36).slice(0, 6);
  return `<div id="${id}"></div>
<script async src="https://clover.dev/embed/checkout.js"
  data-theme="${cfg.theme}" data-layout="${cfg.layout}"
  data-currency="${cfg.currency}" data-methods="${cfg.methods.join(",")}"${cfg.recurring ? `
  data-recurring="true"` : ""}>
</script>
<!-- powered by Clover Gateway + Clover Payment -->`;
}
function hash(s: string): number { let h = 0; for (let i = 0; i < s.length; i++) { h = (h << 5) - h + s.charCodeAt(i); h |= 0; } return h; }

/* ---------------- 3 · checkout copilot (chat → conversation-gated stages) ---------------- */

export interface CopilotStage { id: string; title: string; sub: string; reveals: string[] }

export const COPILOT_STAGES: CopilotStage[] = [
  { id: "brand", title: "Brand + stack", sub: "scan the live site", reveals: ["Detected React + .NET API", "Brand tokens: ink #0F1C13, accent #43D17A", "Catalog: 24 items, USD"] },
  { id: "recipe", title: "Checkout recipe", sub: "draft the Clover checkout", reveals: ["Single-column · Clover Gateway", "Card · Apple Pay · Google Pay · ACH", "clover.js hosted fields"] },
  { id: "callbacks", title: "Callback plan", sub: "auth (3DS) vs wallet", reveals: ["POST /api/clover/callback · type=auth (+3DS token)", "POST /api/clover/callback · type=non_auth (wallets)", "Webhook /api/webhooks/clover · x-clover-signature"] },
  { id: "settlement", title: "Settlement outputs", sub: "reporting + payouts", reveals: ["Daily revenue email → finance@ at 08:00", "Nightly settlement webhook · JSON by card type", "Rapid Deposit payout ledger"] },
  { id: "ab", title: "Optimization & A/B", sub: "device-aware", reveals: ["A/B field-order × device type", "Connection-aware asset throttling", "Auto-pick single vs two-column"] },
];

export const COPILOT_BEATS: ChatBeat[] = [
  { from: "copilot", text: "👋 checkout copilot here. i grabbed your site URL from the session — want me to scan it and build a clover checkout from the branding?" },
  { from: "merchant", text: "yes, read the branding and draft a payment page" },
  { from: "copilot", text: "crawling the storefront and palette…", reveal: "brand" },
  { from: "copilot", text: "drafted the clover checkout inline — single-column, clover gateway hosted fields, card + wallets + ach.", reveal: "recipe" },
  { from: "copilot", text: "tech stack looks like react + a .NET API. want auth (3DS) and wallet callbacks to hit one endpoint?" },
  { from: "merchant", text: "yes, use /api/clover/callback" },
  { from: "copilot", text: "done — i’ll POST auth and non_auth events to /api/clover/callback with a type flag; return 2xx in 2s, offload risk/CRM to a queue.", reveal: "callbacks" },
  { from: "copilot", text: "reporting? i can send a daily revenue email and a nightly settlement webhook split by card type, plus rapid-deposit payouts." },
  { from: "merchant", text: "daily email to finance@ and a nightly settlement webhook in JSON" },
  { from: "copilot", text: "queued — daily revenue email at 08:00 and a nightly settlement webhook with a card-type breakdown.", reveal: "settlement" },
  { from: "copilot", text: "last thing — continuous optimization + A/B by device and connection speed?" },
  { from: "merchant", text: "yes, optimize by device and auto-test layout" },
  { from: "copilot", text: "enabled. i’ll A/B field order by device, throttle assets on slow connections, and auto-pick single vs two-column. your clover checkout is wired and running.", reveal: "ab" },
];
