# PRESENTER-GUIDE — CloverAgent Talk Track

How to present the console (port 5187) cold, in ~12 minutes, or record a Loom. One section per tab. Narrate the *so-what*; don't read the screen. Total runtime targets in brackets.

---

## Open — set the stakes [0:30]
> "When you ask ChatGPT to 'reorder my usual from the taco place,' a Clover merchant should show up. Today they don't — no feed, no agent credential, no agent checkout. Our own strategy review called it: on agentic, Clover is a no-show. I'm going to show you how we close that in 90 days, on rails Fiserv already signed — and why every order it creates is card-not-present."

## 1 · The No-Show [1:00]
Land the gap with the four stats: **910K merchants, $0 agent-channel CNP, Shopify +11× AI orders, 2 signed rails.** Toggle the dead-end meter today→2027. *So-what:* "The demand is real and growing; right now it routes to whoever is agent-ready — and a direct competitor already is."

## 2 · The Layer Underneath [1:15]
Read the crux card: **the rails are signed; the merchant surface is missing.** Walk the four pillars fast, then the before/after flip. *So-what:* "We're not inventing a protocol or waiting on the industry. Clover already is the acceptance layer — we just expose it to agents. Zero merchant work, opt-out by default." *(If asked: Clover is the platform, not literally a PayFac — but for the agent it plays exactly that role.)*

## 3 · How It Works [1:15]
Press **Play** on the sequence. Point at the architecture list: only the feed projection and the agent endpoint are new — auth/fraud/settlement is the same proven Clover payment rail (Clover's own gateway, independent of CommerceHub). *So-what:* "This is an extension of a rail we run today, not a greenfield build. That's why it's a 90-day pilot, not a program."

## 4 · Live Demo [2:30] — the centerpiece
Pick **Reorder my usual / ChatGPT**, hit **Run**. Narrate as it streams: "agent discovers via the feed… signs an AP2 mandate… Clover's endpoint takes it… Trust/Risk (a real agent) clears it… Clover's own payment gateway authorizes — *that's the card-not-present auth* — settles… and the merchant dashboard lights up a new Agent-channel order they did nothing to create." End on the honest compare card: "same proven rail; the new part is discovery + mandate." Re-run with **Substitution** to show the Concierge. *So-what:* "That's a brand-new CNP order on Fiserv rails, from a merchant who lifted not one finger."

## 5 · The Agent Suite [1:15]
Open **Trust/Risk** → **Run this agent (live)** to prove it's really Claude-backed with a validated contract (or the golden fixture if no key). *So-what:* "Two of these are genuinely live AI; all seven enforce a versioned contract with hard rules and an audit trail. This is a real risk decision, not a mock."

## 6 · Merchant Cockpit [1:00]
Click **Simulate the next agent order**; show Concierge/Reorder/Growth. *So-what:* "Agent-ready earns the order; agent-*operated* keeps the merchant. This is the stickiness and NRR layer."

## 7 · CNP Model [1:30]
Start on **Base**, then drag **attach** down and back up. *So-what:* "Attach rate is the whole game; frequency beats AOV; and the enablement case stands even at a zero take-rate — which is exactly why we sequence monetization second. Swap these inputs for our internal numbers before any board reads them."

## 8 · Landscape [1:00]
Click **Clover (today)** then **Clover + CloverAgent** to trace the arrow up-and-right. Read the honest-moat card. *So-what:* "We don't out-invent Stripe or Shopify. The moat is the boarded base they can't cheaply assemble. Speed and default-on are the edge — and Square is aiming AI at seller ops, not this lane."

## 9 · Build vs Partner [1:00]
Drag the criteria weights; show the recommendation holds. *So-what:* "Partner the rails we own, adopt the open standards, build only the thin surface. The recommendation is robust to how you weight the criteria."

## 10 · Roadmap & The Ask [1:00]
Three gated phases; the ask card; the decisions checklist; the confirm-before-the-room flags. *Close:* "Fund a 90-day pilot to make a cohort agent-discoverable and prove the no-show is closeable. Gate the checkout build on real volume. Small, reversible, on rails we already own. The downside is a feed; the upside is the agent channel."

## 11 · Foundry — the second engine [1:00]
Reframe to two engines. *So-what:* "Everything so far harvests CNP from merchants we *already* have — that's the demand engine. Foundry is the supply engine: it *creates* new CNP merchants." Land the wedge fast: "Clover gives a merchant payments, catalog, orders — but no *store*. No themed site, no custom domain, no shipping/tax engine; Hosted Checkout doesn't even apply inventory or tax. And our two API planes don't reconcile — a `/v1` online sale doesn't decrement `/v3` stock." Then the payoff: "Foundry generates the missing store layer *and* reconciles the two planes — that reconciliation is the whole point. It neutralizes Square's one advantage, the free bundled store, without the merchant ever leaving Clover."

## 12 · Launch a store live [1:30] — the second centerpiece
Run the CLI cold. *Narrate:* "`npx create-clover-store`. I pick a vertical — **Restaurant**, where Clover is natively strongest." Type `clover init`, state the vertical + basic info. "An Orchestrator detects the vertical and plans a dynamic build DAG, then the crew runs." Point at the crew as it streams: **Catalog Architect** (`/v3` items, variants, modifiers) → **Storefront Generator** (themed site + domain — the layer Clover lacks) → **Payments Engineer** (clover.js + `/v1/charges` + Apple/Google Pay + ACH) → **Inventory Reconciler** (`/v3↔/v1` webhooks so the online sale decrements stock) → vertical gap-fillers (Menu & Fulfillment) → **Agent Suite Installer** (wires the agents, makes it agent-ready). End on the store-ready output: "A working storefront, payments, inventory sync, vertical modules, the agent suite, and an agent feed — in minutes. *So-what:* every store Foundry stands up is a brand-new card-not-present merchant, born agent-ready. Two engines: demand harvests the base; Foundry grows it."

---

## One-line answers to likely questions
- **"Doesn't this cannibalize card-present?"** Modeled net-new vs shift; shift counted at the CNP-vs-CP delta; a kept CNP order beats one lost to an agent-ready rival.
- **"Who eats agent fraud?"** Signed, scoped mandates + agent-vs-bot verification on the network rails, validated before money moves; Clover's own payment-gateway fraud controls extend to the channel.
- **"Aren't we just a pipe for OpenAI?"** The merchant is our customer; we own reachability, catalog, credential and settlement — the durable supply-side layer.
- **"Why not let Stripe/Visa do it?"** ACP is PSP-agnostic and Fiserv already signed Visa+MC; we partner from strength and build only what they can't — the boarded base's surface.
- **"Is the consumer behavior real yet?"** Shopify's on-by-default + 11× AI-order growth says the channel is forming now; the pilot's kill/scale gate means we spend to *find out* cheaply, not to bet big blind.

## Numbers to confirm before you present
910K merchants / $300B GPV (Fiserv earnings) · AOV & orderable-base mix (Clover internal) · any agentic-specific auth uplift (internal; none is public) · agentic TAM (cite a range). See `RESEARCH-BRIEF.md`.
