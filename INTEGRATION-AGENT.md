# INTEGRATION-AGENT.md — Foundry: the Clover Integration Agent

**The supply-side engine.** A platform-agnostic, CLI-driven, vertical-aware agent that stands up a complete online store on Clover in minutes — and grows Clover's card-not-present base by turning POS-only merchants into omnichannel, agent-ready ones.

> Companion to the demand-side pitch (make the existing base agent-ready). Together: **two engines, one goal — grow Clover CNP.** Live demo: console `/foundry` and `/launch` (port 5187). Grounding in `RESEARCH-BRIEF.md`.

---

## The problem: Clover gives a merchant the parts, not the store

Clover's developer platform is real and capable — but it ships **primitives, not a store**:

- **Catalog** via the `/v3` REST API — items, categories, item-groups → variants, modifier groups. `HIGH`
- **Orders** via `/v3`; **Payments** via the separate `/v1` Ecommerce API — `clover.js` tokenization, `/v1/charges`, Apple/Google Pay, ACH. `HIGH`

What Clover **does not** give a merchant: `HIGH`
- No themed **website/storefront builder**, no custom **domains**, no SEO pages.
- No native **shipping-rate** or **tax-calculation** engine. Hosted Checkout doesn't even apply the merchant's inventory or default tax.
- **Two API planes that don't reconcile** — an online `/v1` sale doesn't decrement `/v3` stock. Wiring them is the developer's job, and the #1 reason Clover online setups feel "clunky."

This is why Clover's e-commerce is widely called its weakest link, and why **Square's free, bundled online store** is its single biggest advantage over Clover.

## The product: an agent that builds the missing layer

**Foundry** is `create-clover-store` for a merchant's whole online business. The merchant runs one command, states their vertical and a few basics, and a **dynamic agentic workflow** stands up a working, Clover-powered store — filling exactly the gaps above and reconciling the two API planes.

**What makes it different:**
- Vibe-coding tools (Bolt, v0, Lovable) generate a pretty front-end with **no commerce backend**.
- Shopify Magic / Wix ADI generate stores **locked to their own platform**.
- **Foundry generates a real storefront AND wires a real backend (Clover) AND is platform-agnostic** — it can analyze and bridge an existing Shopify or WooCommerce store via schema mapping. "Describe your business → a working, Clover-powered store, not just a screenshot."

## The flow (what the demo shows)

1. **`npx create-clover-store`** — the merchant states their **vertical** (restaurant / services / retail / healthcare) and basic info (name, location, what they sell, any existing online store).
2. **Orchestrator** detects the vertical and plans a **dynamic build DAG** — only the agents that vertical needs.
3. **The agent crew executes** (streamed in a live terminal, with a status board):

| Agent | Job | Runs for |
|---|---|---|
| **Orchestrator** | Parse intake, detect vertical, plan the DAG, connect Clover (OAuth v2 + PKCE) | all |
| **Catalog Architect** | Read/create `/v3` inventory — items, variants (item-groups), modifier groups | all |
| **Storefront Generator** | Generate the themed website + domain Clover lacks | all |
| **Payments Engineer** | Wire `clover.js` + `/v1/charges` + Apple/Google Pay + ACH (the CNP checkout) | all |
| **Inventory Reconciler** | Build the `/v3 ↔ /v1` glue — webhooks + stock decrement on online sale | all |
| **Menu & Fulfillment** | Modifier UX, prep windows, 86'ing, delivery connectors | restaurant |
| **Shipping & Tax** + **Returns/RMA** | Fill Clover's missing shipping/tax engines + returns flow | retail |
| **Booking & Intake** | Booking-not-cart, deposits, intake/consent, HIPAA scoping | services / healthcare |
| **Connector** | Analyze & schema-map an existing Shopify/WooCommerce store (bridge or migrate) | if existing store |
| **Agent Suite Installer** | Wire the merchant agent suite (Concierge/Reorder/Growth) + register the new store to the agent feed | all |

4. **Output:** a working storefront (vertical-appropriate pages) + payments + live inventory sync + the vertical modules + the merchant agent suite + **agent-readiness** — built entirely on Clover's own stack, in minutes.

## One agent, four verticals — Clover's native strength gradient

Lead with the strongest fit. `MED`/`HIGH`

| Vertical | Clover fit | Why |
|---|---|---|
| **Restaurant** | **Strongest** | Modifier groups are restaurant-built; Online Ordering + DoorDash are native. |
| **Services** (salon/spa) | **Good (App Market)** | Booking apps (BookedBy, Cojilio) are live; client profiles native. Booking, not a cart. |
| **Retail** | **Gaps to fill** | Variants work; Clover has **no** native shipping/returns engine — Foundry injects them. |
| **Healthcare** | **Needs scoping** | Not a HIPAA cart — Foundry scopes PHI to vetted booking/intake, suppresses public pricing. |

## Why it grows Clover's base and CNP

- Clover is **POS-first** with a huge in-person base but **weak online attach** — the exact gap Square exploits with a free bundled store.
- Foundry turns an in-person Clover merchant into an **omnichannel, card-not-present merchant in minutes**, without leaving Clover and without a clunky third-party bridge.
- **Every store Foundry stands up is a brand-new CNP merchant** on Clover's own rails — and it is **born agent-ready**, feeding the demand-side engine. The two engines compound.

## The ask

Fund a Foundry MVP scoped to **Restaurant + Services** (Clover's strongest verticals): the CLI, the orchestrator, and the core crew (Catalog, Storefront, Payments, Inventory Reconciler, Booking/Menu) against the Clover sandbox, with the Shopify connector as a fast-follow. Success metric: number of net-new online stores stood up and their CNP GMV. It directly attacks Square's #1 advantage with Clover's #1 asset — a massive installed base that has no store yet.

---

### Confirm before the room (from RESEARCH-BRIEF)
- Whether an online `/v1` sale auto-decrements `/v3` `itemStock` (sandbox-verify — determines how much sync glue is needed). `FLAG`
- Clover Online Ordering custom-domain/theme support (reviews say "branded pages," not a full website builder). `FLAG`
- Clover + HIPAA for online intake — scope to vetted App Market booking apps, don't claim a HIPAA cart. `FLAG`
- Clover is confirmed a **separate Fiserv platform from CommerceHub/Carat**, with its **own** Ecommerce/payments stack. `HIGH`
