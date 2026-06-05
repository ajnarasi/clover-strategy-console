# In the Agent Channel, Clover Is a No-Show

**A pitch to Clover (a Fiserv company) leadership: make Clover the acceptance layer underneath agentic commerce, and turn the whole merchant base into card-not-present volume.**

Owner: Ajay Narasimmamoorthy, Senior FinTech PM

*All revenue and volume figures in this document are illustrative and directional. Facts are flagged HIGH / MED confidence where they come from public sources; anything to confirm is marked FLAG.*

---

## 1. The problem, in one paragraph

A consumer opens ChatGPT and types "reorder my usual from the taco place" or "order tacos near me." The agent goes looking for somewhere to place that order. It needs three things: a product list it can read, a way to pay that the merchant has pre-authorized, and an endpoint to send the order to. Clover's roughly 910,000 merchants have none of those exposed. They have the inventory. They have the menus. They take card payments all day. But to an AI agent, they are dark — no agent-readable feed, no delegated-payment credential, no agent-checkout endpoint. So the agent routes the order to whoever *is* visible — a Shopify store, a marketplace, a competitor. In the fastest-growing new shopping channel, Clover is a no-show. Not because we lack the assets. Because we never turned them on.

## 2. Why now

Two things changed in the last six months, and they point the same direction.

**A direct competitor already flipped the switch.** On March 11, 2026, Shopify turned Agentic Storefronts **on by default** for US merchants, syndicating their catalogs to ChatGPT, Copilot, and Gemini. Their AI-driven orders are running roughly 11x year over year. (HIGH confidence.) This is not a someday channel. It is live, it is compounding, and the playbook — on by default, not opt-in — is the one that worked.

**Fiserv already signed the rails.** On December 22, 2025, Fiserv announced agentic-commerce deals with **both** Visa (Intelligent Commerce plus the Trusted Agent Protocol) and Mastercard (Agent Pay). The Visa release **names Clover merchants** specifically. (HIGH confidence.) Read that carefully: the hard part — getting the networks to trust agent-initiated payments and getting a major processor signed — is *done*. The plumbing exists. What's missing is the merchant-facing surface: the feed that lets an agent see a Clover merchant in the first place. We signed the contract for the highway and never built the on-ramp.

Add the open standards now in play, and the gap gets even clearer:

- **ACP (Agentic Commerce Protocol)** — an open, Apache-2.0 standard from OpenAI and Stripe — defines a product feed, a checkout API, and delegated payment via Shared Payment Tokens. It is PSP-agnostic, which means Clover/Fiserv can be a compatible processor. OpenAI's Instant Checkout is already live. To participate, a merchant needs a product feed, a checkout API, and a payment token. **Clover already has the checkout leg and the payment leg. The gap is the agent-facing feed.** (HIGH confidence.)
- **Google AP2** anchors agent payments in signed Intent, Cart, and Payment Mandates expressed as W3C Verifiable Credentials, with 60+ partners. (HIGH confidence.)

So the standards are open, the rails are signed, and a direct competitor is already syndicating. The window is open now and it will not stay uncontested.

## 3. What we're proposing, in plain words

**Make Clover the acceptance layer underneath agentic commerce.**

A quick precision, because it matters in the room: Clover is **not** a payment facilitator in the Square/Stripe sense (it doesn't board sub-merchants under its own master MID). Clover is the **commerce platform** — it holds the catalog, runs payment acceptance (`clover.js`, the charges API), and, on **Fiserv's** acquiring rails, sits in the settlement and compliance flow for its base. That platform is exactly the stack an AI agent needs to transact with a store — so for the agent, Clover *plays the PayFac role* even though it isn't one. That is the layer we expose. We are not asking merchants to build anything. We expose what Clover already has, on the merchant's behalf, so that **any** AI agent — ChatGPT, Gemini, Copilot — can discover a Clover merchant, place an order, and pay, with **zero merchant work**.

The default is **opt-out, not opt-in.** Following Shopify's lead, every eligible Clover merchant is agent-ready by default; a merchant who doesn't want it can turn it off. This is the single most important design decision in the pitch, because it's the difference between a feature a few hundred merchants adopt and a channel the whole base lives in.

It rests on four pillars, three of which Clover already owns:

1. **The catalog already exists.** The agent feed is just a *projection* of the inventory Clover already stores. We are reformatting data we have, not collecting new data.
2. **Delegated payment is a credential Fiserv already issues.** It rides the Visa Intelligent Commerce and Mastercard Agent Pay rails we signed in December, with AP2-style mandates as the consent record. Fiserv issues credentials for a living; this is one more credential type.
3. **The agent-checkout endpoint extends Clover's existing CNP rail.** clover.js, `/v1/charges`, hosted/iframe checkout, OAuth2 v2 with PKCE, webhooks, and Online Ordering are all real and in production today. The agent endpoint is a new front door on a rail that already works.
4. **A merchant-side agent suite makes the store agent-*operated*, not just agent-ready.** Three agents — **Concierge** (answers questions, takes orders), **Reorder** (nudges repeat customers), and **Growth** (surfaces promos and bundles) — let the merchant *run* on the agent channel, not just appear in it.

Pillars 1–3 are reformat-and-expose, not invention. Pillar 4 is the new build that turns "discoverable" into "differentiated."

## 4. Three everyday use cases

Meet **Casa Rosa Taqueria**, a two-location QSR in Austin running Clover for POS, payments, and online ordering. Casa Rosa never logs into a developer console, never reads an API doc, never knows the word "agentic." Here's what changes for them.

**Use case 1 — Reorder (the stickiest one).**
Marcus orders the same al pastor bowl from Casa Rosa most Thursdays. One Thursday he tells his assistant, "reorder my usual from the taco place near my office." The agent recognizes Casa Rosa from Marcus's history, pulls the live menu from Clover's feed (price and availability current to the second), confirms the al pastor bowl is in stock, places the order through Clover's checkout endpoint, and pays with a delegated credential Marcus pre-authorized once. Casa Rosa sees a normal online order land in their Clover dashboard. No new screen, no new login. This is the **highest-frequency, stickiest** mechanism — habitual reorders are where the agent channel compounds.

**Use case 2 — Discovery.**
A visitor in Austin types "order tacos near me, something with good reviews." The agent searches the agent-readable feeds in the area. Because Casa Rosa is exposed by default, it shows up alongside the chains — with its real menu, real prices, real availability. Without the feed, Casa Rosa simply isn't in the result set; the order goes to whoever *is*. This is **net-new demand** Casa Rosa would never have seen, won purely by being visible.

**Use case 3 — Subscription / replenishment.**
Casa Rosa sells a "taco kit" families cook at home. A customer says, "set me up to get the taco kit every other Friday." The agent establishes a recurring intent (an AP2-style mandate the customer signed once), and every other Friday it re-confirms availability and places the order through Clover's rail. Casa Rosa gets predictable, recurring CNP revenue with no subscription tooling of its own.

In all three, Casa Rosa did nothing. They were already on Clover. We turned the lights on.

## 5. Who cares, and why

| Stakeholder | What they get |
|---|---|
| **The merchant** (Casa Rosa) | Net-new orders from a channel they couldn't reach, zero setup, zero new logins, and the option to turn it off. Visibility in "near me" agent searches they're invisible in today. |
| **The consumer** (Marcus) | The store they already like, reachable from the assistant they already use. One-step reorders, trustworthy "near me" discovery, pre-authorized pay with no card re-entry. |
| **Clover** | A new, defensible CNP channel across ~910K merchants; higher GPV per merchant; a differentiated agent suite competitors can't trivially copy; a reason to stay the system of record. |
| **Fiserv** | The signed Visa + Mastercard agentic rails actually carrying volume instead of sitting idle; processing economics on every agent order; proof that the December deals convert to revenue. |

The point of the table: this is not a feature only one party wants. The merchant gets demand, the consumer gets convenience, Clover gets a moat, and Fiserv gets the rails it already paid for actually moving money.

## 6. How it grows CNP

Every agent order is card-not-present by definition — there's no card present, no terminal tap, just a delegated credential over the wire. CNP growth comes through three mechanisms, and we should **model each separately** so we're honest about what's real incremental and what's a mix shift.

**1. Net-new agent demand — pure incremental.**
Orders that would never have happened without the agent channel: the visitor who found Casa Rosa through "tacos near me," the discovery order from someone who didn't know the merchant existed. This is clean upside with no cannibalization. It's the headline number — but also the hardest to forecast, because it depends on agent-channel adoption curves we can only estimate.

**2. Channel shift: phone / walk-in → agent CNP.**
A customer who used to call or walk in now orders through an agent. The *order* isn't new — the merchant would have gotten it anyway — so the honest way to price this is **only the CNP-vs-CP economics delta**, not the full order value. This is the cannibalization-aware answer, and we should be the ones to say it out loud rather than let a skeptic say it for us. It's still positive (CNP captures orders that might otherwise be missed calls, and shifts them to a channel we monetize cleanly), but we don't double-count it as net-new.

**3. Reorder / replenishment — highest-frequency, stickiest.**
Habitual reorders and subscriptions. Lower value per order than discovery, but far higher frequency and retention, and the cheapest to acquire (the customer already chose the merchant). This is where the channel *compounds* — once a reorder habit forms on the agent channel, it's durable, and it's the mechanism most likely to lift per-merchant GPV over time.

A serious Phase-2 business case models these three as separate lines with separate assumptions. Mechanism 1 is the upside, mechanism 2 is the honesty, mechanism 3 is the compounding.

## 7. What we build first

The single missing primitive is **the agent-facing feed.** Everything else either exists or is partnered.

| Component | Status | What we do |
|---|---|---|
| Product feed (agent-readable) | **Missing** — the gap | **Build.** Project Clover catalog/inventory into ACP-compatible feed format. |
| Checkout API | Exists (`/v1/charges`, hosted checkout, clover.js) | Extend the existing CNP rail with an agent front door. |
| Delegated payment credential | Partnered (Visa Intelligent Commerce, Mastercard Agent Pay, Dec 2025) | Ride the signed rails; issue the credential. |
| Consent / mandates | Standardized (AP2 Verifiable Credentials) | Adopt the open standard, don't reinvent it. |
| Merchant agent suite | **Missing** — the differentiator | **Build** (Phase 2) — Concierge, Reorder, Growth. |

The strategy is deliberately narrow: **build the feed, partner the rails.** The rails are a signed, multi-network commitment Fiserv already made — competing with that would be foolish. The feed is the thing only Clover can build from its own catalog, and it's the thing standing between ~910K merchants and the agent channel. Build the primitive that unlocks the base; rent the plumbing that's already paid for.

## 8. Why merchants will say yes

- **Zero work.** No integration, no developer console, no new login. Casa Rosa keeps using Clover exactly as they do today. We expose data we already hold on their behalf.
- **Net-new orders.** Discovery and reorder volume they cannot reach today. The downside is essentially nil; the upside is orders that otherwise route to a competitor.
- **Opt-out, not opt-in.** They don't have to decide to participate — they're in by default and can leave any time. This is what makes it a *channel* and not a *feature*. Shopify proved the on-by-default move drives the 11x; an opt-in version would reach a fraction of the base and arrive too late.

The honest version of the merchant pitch is one sentence: *you're already on Clover, so you're already agent-ready — here's the off switch if you don't want it.*

## 9. The honest risks, in plain words

| Risk | One-line answer |
|---|---|
| **Cannibalization** — agent orders just replace phone/walk-in. | True for some volume — which is exactly why we price channel-shift at the CNP-vs-CP delta only, and count net-new + reorder separately. We model it honestly rather than hide it. |
| **Fraud / liability** — who eats a bad agent-initiated charge? | Ride the network frameworks built for this: Visa Trusted Agent Protocol and AP2 signed mandates create a consent and accountability record. Don't invent a liability model — adopt the one the networks signed. |
| **"Dumb pipe"** — Clover becomes invisible infrastructure while the agent owns the customer. | This is the real risk, and it's why **Pillar 4 (the merchant agent suite) is non-negotiable.** The feed alone makes us a pipe; the Concierge/Reorder/Growth agents make the merchant *operate* on the channel and keep Clover as the system of record and intelligence layer. |
| **Build vs. partner** — are we overbuilding? | We build exactly one new primitive (the feed) plus the differentiator (the agent suite). Everything else — rails, credentials, mandates — we partner or adopt from open standards. Minimal build, maximum reuse. |
| **Competitive timing** — Shopify already moved. | They moved on *their* base; ~910K Clover merchants are not on Shopify. The wedge is still wide open, but it narrows every month we wait. |

A note on what we are *not* claiming: there is **no** Fiserv–American Express agentic partnership — don't let anyone put that in a deck. On the Replit × Razorpay deal (Feb 2026), the accurate description is "embedded payments plus platform-level compliance, FX, and settlement, with UPI day-one and no local entity required" — we should not assert PayFac sub-merchant mechanics as established fact, because that's one author's characterization, not a confirmed structure. And the Block/Square posture is instructive: they're pointing AI at *seller operations* (Managerbot) and Cash App (Moneybot), **not** consumer agentic checkout. That's Clover's opening — the consumer-facing agent channel for SMB commerce is unclaimed by our nearest peer.

## 10. The ask

**Fund a 90-day Phase-1 pilot.**

- **Scope:** Make roughly **50 QSR and coffee merchants** (think Casa Rosa and its peers) discoverable and transactable through at least one major agent surface via an ACP-compatible feed riding the already-signed Visa/Mastercard rails.
- **Build:** The agent-facing feed (the one missing primitive) plus a thin agent-checkout front door on the existing CNP rail. Partner everything else.
- **Default:** Opt-out for the pilot cohort, so we learn what the on-by-default world actually looks like.
- **Gate Phase 2 on real volume.** Phase 2 — the full merchant agent suite (Concierge, Reorder, Growth) and base-wide rollout — gets funded only if Phase 1 produces real, measured CNP volume across the three mechanisms. No volume, no Phase 2. We earn the rollout with data, not a slide.

**The bet is small and the asymmetry is large.** We are exposing assets Clover already owns, on rails Fiserv already signed, to a channel a direct competitor has already proven. The downside is a quarter of focused work on ~50 merchants. The upside is being the acceptance layer underneath every agent order for ~910K merchants — and not being a no-show in the channel where the next decade of commerce gets initiated.

We have the catalog. We have the rail. We have the credential. We have the compliance. The only thing we're missing is the on switch. Let's flip it.

---

*Prepared by Ajay Narasimmamoorthy. Sources flagged HIGH/MED by public confidence; financials illustrative. Confirm Clover GPV/merchant-count against the latest Fiserv earnings (FLAG) before external use.*
