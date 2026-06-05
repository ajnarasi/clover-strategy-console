/* ============================================================================
   Foundry — the Clover Integration Agent (the acquisition funnel that mints
   born-agentic CNP merchants — additive to the demand engine).
   A platform-agnostic, CLI-driven, vertical-aware agent that stands up a full
   e-commerce system on Clover. Grounded in the Clover API research:
   Clover gives payments + catalog + orders PRIMITIVES but no "store" — Foundry
   generates the missing layer and reconciles Clover's two API planes
   (/v3 business data ↔ /v1 money).

   v3: expanded from 4 to 13 SMB verticals, archetype-driven, each carrying the
   e-commerce store requirements + a sample catalog that renders a real demo
   storefront at /store/[vertical].
   ============================================================================ */

export type Tone = "green" | "teal" | "amber" | "red" | "violet";
export type Archetype = "menu" | "products" | "booking" | "subscription" | "tickets" | "donation";
export type ExistingPlatform = "none" | "shopify" | "woocommerce";

/* ---------------- the wedge (unchanged thesis) ---------------- */

export const FOUNDRY_HEADLINE = "Clover gives a merchant payments, catalog and orders — but no store.";

export const FOUNDRY_SUB =
  "Foundry is the missing layer: a CLI-driven, vertical-aware Integration Agent that stands up a complete online store on Clover in minutes — storefront, payments, inventory sync, the vertical modules Clover lacks, and a merchant agent suite — and can bridge to Shopify or WooCommerce. Describe your business, get a working Clover-powered store. Every new store is a new card-not-present merchant — born agent-ready and fed straight into the demand network. This is the acquisition funnel, additive to the demand engine.";

export const FOUNDRY_WEDGE = [
  { title: "Clover has the primitives, not the store", tone: "green" as const,
    body: "Clover's APIs give you catalog (/v3 items, variants, modifiers), orders, and payments (/v1 clover.js + charges). But there is no themed website builder, no custom domains, no native shipping or tax engine — Hosted Checkout doesn't even apply the merchant's inventory or default tax. Foundry generates exactly that missing layer." },
  { title: "Two API planes nobody reconciles", tone: "teal" as const,
    body: "Clover splits business data (/v3) from money (/v1); an online sale on /v1 doesn't auto-decrement /v3 stock. Reconciling them is the developer's job — and the single biggest source of 'clunky' Clover online setups. That reconciliation is Foundry's core value." },
  { title: "Neutralize Square's one advantage", tone: "amber" as const,
    body: "Square's killer edge over Clover is a free, bundled online store with auto catalog sync. Foundry hands Clover's huge in-person base an instant omnichannel store — without leaving Clover, and without a clunky third-party bridge." },
  { title: "Platform-agnostic by design", tone: "violet" as const,
    body: "Vibe-coding tools generate a pretty front-end with no commerce backend; Shopify Magic locks you to Shopify. Foundry is the only one that wires a real backend (Clover) AND can analyze and bridge an existing Shopify / WooCommerce store via schema mapping." },
];

/* ---------------- the 13 verticals ---------------- */

export interface StoreItem {
  name: string;
  priceCents?: number; // omit for "by request" / donation presets
  meta?: string;
  badge?: string;
}

export interface Vertical {
  id: string;
  label: string;
  glyph: string;
  tone: Tone;
  tier: 1 | 2 | 3; // 1 native fit · 2 booking bridge · 3 compliance/module
  archetype: Archetype;
  fit: string;
  fitNote: string;
  sample: { name: string; location: string; tagline: string };
  storeKind: string;
  catalogLabel: string;
  storePages: string[];
  fulfillment: string;
  payments: string[];
  modules: string[];
  cloverNative: string[];
  cloverGaps: string[];
  catalog: StoreItem[];
}

const TIER_FIT: Record<1 | 2 | 3, string> = {
  1: "Native fit",
  2: "Booking bridge",
  3: "Module required",
};

export const VERTICALS: Vertical[] = [
  // ---------- Tier 1 — native fit ----------
  {
    id: "restaurant", label: "Restaurant", glyph: "◍", tone: "green", tier: 1, archetype: "menu",
    fit: TIER_FIT[1], fitNote: "Clover's menu + modifier groups are native; Online Ordering + DoorDash too. Best fit — lead here.",
    sample: { name: "Casa Rosa Taqueria", location: "Austin, TX", tagline: "Tacos, bowls & horchata" },
    storeKind: "Online ordering site", catalogLabel: "Menu",
    storePages: ["Menu", "Item + modifiers", "Cart & tip", "Pickup / Delivery", "Order status"],
    fulfillment: "Pickup · delivery · dine-in", payments: ["Card", "Apple Pay", "Google Pay", "Tips", "Gift card"],
    modules: ["Menu & Modifier builder", "Prep-window / 86'ing", "Tip presets", "Delivery connector (DoorDash)"],
    cloverNative: ["Menu + modifier groups", "Orders", "Tips"], cloverGaps: ["Prep windows", "Delivery integration UX"],
    catalog: [
      { name: "Al Pastor Taco", priceCents: 425, meta: "3 modifiers", badge: "Popular" },
      { name: "Burrito Bowl", priceCents: 1150, meta: "Build-your-own" },
      { name: "Churros", priceCents: 450, meta: "Cinnamon sugar" },
      { name: "Horchata", priceCents: 375, meta: "16oz" },
    ],
  },
  {
    id: "retail", label: "Retail / apparel", glyph: "▢", tone: "teal", tier: 1, archetype: "products",
    fit: TIER_FIT[1], fitNote: "Variants via item-groups are native; the gap is a shipping/tax/returns engine Foundry injects.",
    sample: { name: "Northline Goods", location: "Portland, OR", tagline: "Apparel & everyday carry" },
    storeKind: "Storefront + catalog", catalogLabel: "Shop",
    storePages: ["Shop grid", "Product (variants)", "Cart", "Shipping checkout", "Returns"],
    fulfillment: "Shipping · in-store pickup (BOPIS)", payments: ["Card", "Apple Pay", "Google Pay", "BNPL", "Gift card"],
    modules: ["Catalog + Variant mapper", "Inventory-sync engine", "Shipping & Tax", "Returns / RMA"],
    cloverNative: ["Products + variants", "Inventory"], cloverGaps: ["Shipping rates", "Tax engine", "Returns"],
    catalog: [
      { name: "Field Jacket", priceCents: 12800, meta: "S–XL · 3 colors" },
      { name: "Wool Beanie", priceCents: 3200, meta: "4 colors", badge: "New" },
      { name: "Canvas Tote", priceCents: 2400, meta: "In stock" },
      { name: "Leather Belt", priceCents: 4800, meta: "30–40" },
    ],
  },
  {
    id: "grocery", label: "Grocery & food", glyph: "▦", tone: "green", tier: 1, archetype: "products",
    fit: TIER_FIT[1], fitNote: "Catalog is native; weight-pricing, delivery slots and EBT are gaps Foundry/flags handle.",
    sample: { name: "Cedar & Vine Market", location: "Madison, WI", tagline: "Local & specialty grocery" },
    storeKind: "Grocery storefront", catalogLabel: "Aisles",
    storePages: ["Aisle grid", "Product", "Cart", "Delivery slot", "Checkout"],
    fulfillment: "Local delivery · pickup · scheduled", payments: ["Card", "Apple Pay", "Google Pay", "EBT/SNAP*"],
    modules: ["Weight/unit pricing", "Delivery-slot scheduler", "Substitutions"],
    cloverNative: ["Products + variants"], cloverGaps: ["Delivery slots", "Weighted items", "EBT (flag)"],
    catalog: [
      { name: "Organic Eggs", priceCents: 650, meta: "Dozen" },
      { name: "Sourdough Loaf", priceCents: 700, meta: "Baked daily", badge: "Fresh" },
      { name: "Local Honey", priceCents: 1100, meta: "12 oz" },
      { name: "Cold Brew", priceCents: 950, meta: "32 oz" },
    ],
  },
  {
    id: "florist", label: "Florist", glyph: "✿", tone: "violet", tier: 1, archetype: "products",
    fit: TIER_FIT[1], fitNote: "Catalog is native; delivery-date, gift message and zone fees are the Foundry module.",
    sample: { name: "Marigold & Fern", location: "Savannah, GA", tagline: "Bouquets & arrangements" },
    storeKind: "Floral storefront", catalogLabel: "Arrangements",
    storePages: ["Occasion grid", "Product + delivery date", "Gift message", "Checkout"],
    fulfillment: "Date-specific local delivery · pickup", payments: ["Card", "Apple Pay", "Google Pay", "Delivery tip"],
    modules: ["Delivery-date calendar", "Gift-message field", "Zone delivery fees"],
    cloverNative: ["Products + variants"], cloverGaps: ["Delivery date", "Gift message", "Zone fees"],
    catalog: [
      { name: "Spring Bouquet", priceCents: 5800, meta: "Seasonal", badge: "Bestseller" },
      { name: "Orchid Plant", priceCents: 4200, meta: "Potted" },
      { name: "Dozen Roses", priceCents: 6500, meta: "Red / pink / white" },
      { name: "Succulent Trio", priceCents: 3400, meta: "Gift box" },
    ],
  },
  {
    id: "coffee", label: "Coffee / subscription", glyph: "◉", tone: "amber", tier: 1, archetype: "subscription",
    fit: TIER_FIT[1], fitNote: "Clover Plans/Subscriptions are native (card-on-file); skip/pause UX is the gap.",
    sample: { name: "Ridgeline Roasters", location: "Denver, CO", tagline: "Small-batch coffee, shipped" },
    storeKind: "Subscription storefront", catalogLabel: "Subscribe & ship",
    storePages: ["Shop", "Product + cadence", "Subscribe & save", "Checkout"],
    fulfillment: "Recurring shipping · pickup", payments: ["Card on file", "Apple Pay", "Google Pay", "Recurring"],
    modules: ["Subscription cadence", "Skip / pause UX", "Gift subscriptions"],
    cloverNative: ["Recurring (Plans + card-on-file)", "Products"], cloverGaps: ["Skip/pause UX", "Variety rotation"],
    catalog: [
      { name: "Ethiopia Single-Origin", priceCents: 1900, meta: "12 oz", badge: "Subscribe & save" },
      { name: "House Blend", priceCents: 1600, meta: "12 oz" },
      { name: "Decaf", priceCents: 1700, meta: "12 oz" },
      { name: "Variety Pack", priceCents: 4800, meta: "3 × 12 oz" },
    ],
  },
  // ---------- Tier 2 — booking bridge ----------
  {
    id: "salon", label: "Salon / spa / beauty", glyph: "◎", tone: "violet", tier: 2, archetype: "booking",
    fit: TIER_FIT[2], fitNote: "Booking lives in App-Market apps, not /v3 — Foundry bridges the calendar; deposits via card-on-file.",
    sample: { name: "Ivy Lane Studio", location: "Nashville, TN", tagline: "Hair, color & treatments" },
    storeKind: "Booking site", catalogLabel: "Book a service",
    storePages: ["Services", "Staff & time picker", "Deposit", "Confirm", "Reminders"],
    fulfillment: "Appointment · retail pickup", payments: ["Deposit", "Card", "Apple Pay", "Google Pay", "Tips"],
    modules: ["Booking & calendar", "Staff-resource model", "Deposits & no-show fees", "Reminders"],
    cloverNative: ["Card-on-file (deposits)", "Retail products", "Tips"], cloverGaps: ["Bookable slots", "Staff scheduling"],
    catalog: [
      { name: "Cut & Style", priceCents: 6500, meta: "45 min · $20 deposit", badge: "Popular" },
      { name: "Full Color", priceCents: 14000, meta: "2 hr · $40 deposit" },
      { name: "Blowout", priceCents: 4500, meta: "30 min" },
      { name: "Keratin Treatment", priceCents: 22000, meta: "By consult" },
    ],
  },
  {
    id: "fitness", label: "Fitness / studio", glyph: "▲", tone: "teal", tier: 2, archetype: "subscription",
    fit: TIER_FIT[2], fitNote: "Memberships are native subscriptions; class scheduling + capacity are the gap.",
    sample: { name: "Summit Strength", location: "Boulder, CO", tagline: "Memberships & classes" },
    storeKind: "Membership store", catalogLabel: "Join",
    storePages: ["Membership tiers", "Class schedule", "Package store", "Checkout"],
    fulfillment: "Recurring (membership) · class booking", payments: ["Recurring", "Card on file", "Drop-in card", "Apple/Google Pay"],
    modules: ["Subscription cadence", "Class scheduling", "Capacity / waitlist", "Freeze/pause"],
    cloverNative: ["Subscriptions (card-on-file)"], cloverGaps: ["Class scheduling", "Capacity / waitlist"],
    catalog: [
      { name: "Unlimited Monthly", priceCents: 12900, meta: "per month", badge: "Best value" },
      { name: "10-Class Pack", priceCents: 15000, meta: "no expiry" },
      { name: "Drop-in", priceCents: 2200, meta: "single class" },
      { name: "Annual", priceCents: 129000, meta: "save 2 months" },
    ],
  },
  {
    id: "services", label: "Professional services", glyph: "◇", tone: "green", tier: 2, archetype: "booking",
    fit: TIER_FIT[2], fitNote: "Payments/recurring/invoicing native; scheduling + quoting are the Foundry/App-Market layer.",
    sample: { name: "Bright & Clear Cleaning", location: "Columbus, OH", tagline: "Home & office cleaning" },
    storeKind: "Service booking site", catalogLabel: "Book a service",
    storePages: ["Services", "Booking form", "Quote / invoice", "Pay"],
    fulfillment: "Appointment · recurring", payments: ["Deposit", "Invoicing", "Recurring", "Card"],
    modules: ["Booking & calendar", "Quote / estimate", "Recurring service plans"],
    cloverNative: ["Invoicing", "Recurring", "Payments"], cloverGaps: ["Scheduling", "Quoting"],
    catalog: [
      { name: "Standard Clean", priceCents: 12000, meta: "~2 hr", badge: "Popular" },
      { name: "Deep Clean", priceCents: 26000, meta: "~4 hr" },
      { name: "Move-out Clean", priceCents: 34000, meta: "by sq ft" },
      { name: "Weekly Plan", priceCents: 9900, meta: "per visit · recurring" },
    ],
  },
  {
    id: "pet", label: "Pet services & supplies", glyph: "◔", tone: "amber", tier: 2, archetype: "products",
    fit: TIER_FIT[2], fitNote: "Supplies are native products; grooming booking + waivers via App Market.",
    sample: { name: "Wagmore Pet Co.", location: "Asheville, NC", tagline: "Supplies & grooming" },
    storeKind: "Hybrid store + booking", catalogLabel: "Shop & book",
    storePages: ["Supplies grid", "Grooming services", "Booking", "Subscribe (food)", "Checkout"],
    fulfillment: "Shipping/pickup · grooming appointment · recurring food", payments: ["Card", "Subscription", "Deposit", "Apple/Google Pay"],
    modules: ["Variant supplies", "Grooming booking", "Vaccination/waiver", "Food subscription"],
    cloverNative: ["Products + variants", "Subscriptions"], cloverGaps: ["Grooming booking", "Waivers"],
    catalog: [
      { name: "Grain-Free Kibble", priceCents: 6200, meta: "24 lb", badge: "Subscribe & save" },
      { name: "Full Groom", priceCents: 7500, meta: "by appointment" },
      { name: "Chew Toy Bundle", priceCents: 2800, meta: "set of 3" },
      { name: "Flea & Tick", priceCents: 5400, meta: "6 mo" },
    ],
  },
  // ---------- Tier 3 — compliance / specialized module ----------
  {
    id: "healthcare", label: "Healthcare / clinic", glyph: "✛", tone: "red", tier: 3, archetype: "booking",
    fit: TIER_FIT[3], fitNote: "Not a HIPAA cart — Foundry keeps PHI off Clover, scopes intake to a compliant module, suppresses public pricing.",
    sample: { name: "Cedar Clinic", location: "Seattle, WA", tagline: "Primary care & telehealth" },
    storeKind: "Booking + intake portal", catalogLabel: "Request a visit",
    storePages: ["Services", "Request appointment", "Intake form", "Consent", "Pay invoice"],
    fulfillment: "Appointment · telehealth · recurring care", payments: ["Card", "HSA/FSA*", "Deposit", "Pay invoice"],
    modules: ["Booking-not-cart", "Intake / consent (HIPAA-scoped)", "HIPAA-mode (suppress pricing)", "Pay-per-service link"],
    cloverNative: ["Payments", "Recurring care plans"], cloverGaps: ["HIPAA/PHI gating", "Booking", "Intake"],
    catalog: [
      { name: "New Patient Visit", meta: "by request · intake required" },
      { name: "Telehealth Follow-up", meta: "by request" },
      { name: "Wellness Panel", priceCents: 18000, meta: "self-pay" },
      { name: "Pay an Invoice", meta: "secure link" },
    ],
  },
  {
    id: "events", label: "Events / ticketing", glyph: "◈", tone: "teal", tier: 3, archetype: "tickets",
    fit: TIER_FIT[3], fitNote: "No native ticket primitive — Foundry models tiers as items + adds QR issuance & check-in.",
    sample: { name: "The Mill Live", location: "Brooklyn, NY", tagline: "Shows & private events" },
    storeKind: "Ticketing site", catalogLabel: "Get tickets",
    storePages: ["Event list", "Ticket tiers", "Attendee info", "Checkout", "QR ticket"],
    fulfillment: "Digital (QR) · will-call", payments: ["Card", "Apple Pay", "Google Pay", "Group / table"],
    modules: ["Ticket tiers + inventory", "QR issuance + check-in", "Timed entry"],
    cloverNative: ["Payments"], cloverGaps: ["Ticket object", "QR / check-in", "Per-tier capacity"],
    catalog: [
      { name: "General Admission", priceCents: 3500, meta: "Fri 8pm", badge: "Selling fast" },
      { name: "Early Bird", priceCents: 2800, meta: "limited" },
      { name: "VIP Table", priceCents: 22000, meta: "seats 4" },
      { name: "Add-on Parking", priceCents: 1500, meta: "lot A" },
    ],
  },
  {
    id: "nonprofit", label: "Nonprofit / donations", glyph: "♥", tone: "violet", tier: 3, archetype: "donation",
    fit: TIER_FIT[3], fitNote: "Recurring giving is native; donation-amount UX + tax receipts are the Foundry module.",
    sample: { name: "Riverkeepers Fund", location: "Portland, OR", tagline: "Protecting local waterways" },
    storeKind: "Donation site", catalogLabel: "Donate",
    storePages: ["Donation form", "Recurring toggle", "Cover-the-fee", "Receipt"],
    fulfillment: "Digital (receipt) · merch · tickets", payments: ["Card", "Recurring giving", "Cover-the-fee", "Apple/Google Pay"],
    modules: ["Donation-amount UX", "Tax-deductible receipts", "Recurring giving", "Fund designation"],
    cloverNative: ["Recurring (Plans)"], cloverGaps: ["Donation UX", "Tax receipts", "Fund designation"],
    catalog: [
      { name: "$25", priceCents: 2500, meta: "Protects 1 mile of river" },
      { name: "$50", priceCents: 5000, meta: "Water testing kit", badge: "Most chosen" },
      { name: "$100", priceCents: 10000, meta: "Cleanup day supplies" },
      { name: "$250", priceCents: 25000, meta: "Sponsor a monitor" },
    ],
  },
  {
    id: "automotive", label: "Automotive services", glyph: "⬢", tone: "amber", tier: 3, archetype: "booking",
    fit: TIER_FIT[3], fitNote: "Payments/invoicing native; scheduling + estimate approval are the Foundry/App-Market layer.",
    sample: { name: "Summit Auto Care", location: "Reno, NV", tagline: "Service & repair" },
    storeKind: "Service booking site", catalogLabel: "Book service",
    storePages: ["Service menu", "Vehicle / VIN", "Appointment", "Estimate approval", "Pay"],
    fulfillment: "Appointment · drop-off", payments: ["Deposit", "Card", "Invoicing", "Apple/Google Pay"],
    modules: ["Booking & calendar", "Estimate approval", "Parts + labor line items"],
    cloverNative: ["Payments", "Invoicing"], cloverGaps: ["Scheduling", "Estimate workflow"],
    catalog: [
      { name: "Oil Change", priceCents: 7900, meta: "30 min · $20 deposit", badge: "Popular" },
      { name: "Brake Service", priceCents: 29000, meta: "by estimate" },
      { name: "Diagnostic", priceCents: 12000, meta: "1 hr" },
      { name: "Tire Rotation", priceCents: 4000, meta: "20 min" },
    ],
  },
];

export const verticalById = (id: string) => VERTICALS.find((v) => v.id === id);
export const TIER_LABEL: Record<1 | 2 | 3, string> = {
  1: "Launch now — native fit",
  2: "Booking bridge",
  3: "Compliance / specialized module",
};

/* ---------------- the build crew (Foundry agents) ---------------- */

export interface FoundryAgent {
  id: string;
  name: string;
  role: string;
  tone: Tone;
  /** archetypes this agent runs for; "all" = always */
  archetypes: Archetype[] | "all";
}

export const FOUNDRY_AGENTS: FoundryAgent[] = [
  { id: "orchestrator", name: "Orchestrator", role: "Parses the CLI intake, detects the vertical, and plans the dynamic build DAG.", tone: "green", archetypes: "all" },
  { id: "catalog", name: "Catalog Architect", role: "Reads/creates Clover inventory via /v3 — items, categories, item-groups → variants, modifier groups.", tone: "green", archetypes: "all" },
  { id: "storefront", name: "Storefront Generator", role: "Generates the themed website Clover lacks — vertical-appropriate pages + custom domain.", tone: "teal", archetypes: "all" },
  { id: "payments", name: "Payments Engineer", role: "Wires clover.js + /v1/charges + Apple/Google Pay (iframe/HCO) + ACH — the CNP checkout.", tone: "teal", archetypes: "all" },
  { id: "inventory", name: "Inventory Reconciler", role: "Builds the /v3 ↔ /v1 glue: webhooks + stock decrement so an online sale updates real inventory.", tone: "green", archetypes: "all" },
  { id: "menu", name: "Menu & Fulfillment", role: "Modifier UX, prep-windows, 86'ing, tip presets, delivery connectors.", tone: "green", archetypes: ["menu"] },
  { id: "shipping", name: "Shipping & Tax", role: "Fills Clover's missing shipping-rate and tax-calculation engines; returns/RMA.", tone: "amber", archetypes: ["products"] },
  { id: "subscription", name: "Subscription Engine", role: "Clover Plans + card-on-file recurring, cadence + skip/pause UX.", tone: "teal", archetypes: ["subscription"] },
  { id: "booking", name: "Booking & Intake", role: "Booking-not-cart, calendar, deposits, intake/consent, HIPAA scoping.", tone: "violet", archetypes: ["booking"] },
  { id: "ticketing", name: "Ticketing & QR", role: "Ticket tiers + per-tier capacity + QR issuance and check-in.", tone: "teal", archetypes: ["tickets"] },
  { id: "donation", name: "Donation & Receipts", role: "Donation-amount UX, recurring giving, tax-deductible receipts, fund designation.", tone: "violet", archetypes: ["donation"] },
  { id: "connector", name: "Connector Agent", role: "Analyzes an existing Shopify/WooCommerce store and schema-maps it to Clover (bridge or migrate).", tone: "violet", archetypes: "all" },
  { id: "suite", name: "Agent Suite Installer", role: "Wires the merchant agent suite (Concierge/Reorder/Growth) and makes the new store agent-ready.", tone: "teal", archetypes: "all" },
];

const agentName = (id: string) => FOUNDRY_AGENTS.find((a) => a.id === id)!.name;
const agentTone = (id: string) => FOUNDRY_AGENTS.find((a) => a.id === id)!.tone;

/** The agents that run for a vertical (the dynamic DAG). */
export function agentsForVertical(v: Vertical, existing: ExistingPlatform): FoundryAgent[] {
  return FOUNDRY_AGENTS.filter((a) => {
    if (a.id === "connector") return existing !== "none";
    return a.archetypes === "all" || a.archetypes.includes(v.archetype);
  });
}

/* ---------------- the CLI build flow (deterministic) ---------------- */

export interface BuildLine {
  agent: string;
  tone: Tone;
  text: string;
  ms: number;
  kind?: "cmd" | "log" | "ok" | "warn";
}

export function buildFoundryLog(v: Vertical, existing: ExistingPlatform): BuildLine[] {
  const L: BuildLine[] = [];
  const push = (id: string, text: string, ms = 240, kind: BuildLine["kind"] = "log") =>
    L.push({ agent: agentName(id), tone: agentTone(id), text, ms, kind });

  L.push({ agent: "you", tone: "green", text: `$ npx create-clover-store --vertical ${v.id}`, ms: 0, kind: "cmd" });
  push("orchestrator", `Intake: "${v.sample.name}" · ${v.sample.location} · ${v.sample.tagline}`, 220);
  push("orchestrator", `Detected vertical → ${v.label.toUpperCase()} (${v.fit}, ${v.archetype}). Planning build DAG…`, 260);
  push("orchestrator", `Connecting Clover account via OAuth v2 + PKCE… authorized ✓`, 220, "ok");

  push("catalog", `Reading /v3 inventory — ${v.archetype === "menu" ? "items + modifier groups" : v.archetype === "products" ? "items + item-groups (variants)" : "service/offer items"}…`, 300);
  push("catalog", `Mapped ${v.catalog.length}-item catalog for "${v.catalogLabel}" ✓`, 260, "ok");

  push("storefront", `Generating ${v.storeKind} — pages: ${v.storePages.join(" · ")}`, 320);
  push("storefront", `Theme applied · custom domain provisioned ✓ (the layer Clover lacks)`, 240, "ok");

  push("payments", `Wiring clover.js + /v1/charges · ${v.payments.slice(0, 4).join(" · ")}`, 300);
  push("payments", `Card-not-present checkout live on Clover Payments. Wallets via iframe/HCO ✓`, 240, "ok");

  push("inventory", `Building /v3 ↔ /v1 reconciliation — webhooks + stock decrement on online sale`, 300, "warn");
  push("inventory", `Inventory sync active ✓`, 220, "ok");

  // archetype-specific module agent
  const moduleId = ({ menu: "menu", products: "shipping", subscription: "subscription", booking: "booking", tickets: "ticketing", donation: "donation" } as const)[v.archetype];
  push(moduleId, `${v.modules.slice(0, 2).join(" · ")}…`, 320);
  if (v.id === "healthcare") push(moduleId, `HIPAA-mode: PHI kept OFF Clover, pricing suppressed, BAA-scoped intake ✓`, 300, "warn");
  else push(moduleId, `${v.modules.slice(2).join(" · ") || "module"} configured ✓`, 240, "ok");

  if (existing === "shopify") {
    push("connector", `Existing Shopify store detected — analyzing Storefront/Admin schema…`, 300);
    push("connector", `Mapped: products→items · variants→item-groups · orders→/v3 · inventory→sync. Bridge live ✓`, 320, "ok");
  } else if (existing === "woocommerce") {
    push("connector", `Existing WooCommerce store detected — mapping REST product/order schema…`, 300);
    push("connector", `Catalog + orders bridged to Clover ✓`, 300, "ok");
  }

  push("suite", `Installing merchant agent suite — Concierge · Reorder · Growth`, 300);
  push("suite", `Store registered to the agent feed — agent-ready for ChatGPT/Gemini ✓`, 240, "ok");

  L.push({ agent: "Foundry", tone: "green", text: `✓ Store ready in 4m12s — ${v.sample.name} is live and selling online.`, ms: 320, kind: "ok" });
  return L;
}

export function storeSlug(v: Vertical): string {
  return v.sample.name.toLowerCase().replace(/[^a-z0-9]+/g, "");
}

export function buildResult(v: Vertical, existing: ExistingPlatform) {
  return {
    url: `${storeSlug(v)}.clover.store`,
    storePath: `/store/${v.id}`,
    paymentMethods: v.payments,
    inventory: "Live /v3 ↔ /v1 sync",
    agents: ["Concierge", "Reorder", "Growth"],
    gapsFilled: v.cloverGaps,
    connector: existing === "none" ? null : { platform: existing === "shopify" ? "Shopify" : "WooCommerce", mapped: true },
    agentReady: true,
  };
}

/* ---------------- how it grows the base / CNP ---------------- */

export const FOUNDRY_GROWTH = [
  { stat: "POS-first", label: "Clover today", note: "Huge in-person base, weak online attach — the gap Square exploits.", tone: "amber" as const },
  { stat: "13", label: "Verticals enabled", note: "From restaurant to nonprofit — one agent, archetype-driven, Clover's strength gradient.", tone: "green" as const },
  { stat: "minutes", label: "Zero-to-store", note: "An in-person Clover merchant becomes an omnichannel CNP merchant in minutes.", tone: "teal" as const },
  { stat: "+CNP", label: "New merchant = new CNP", note: "Every store Foundry stands up is a brand-new card-not-present merchant, born agent-ready — flowing straight into the demand network.", tone: "violet" as const },
];
