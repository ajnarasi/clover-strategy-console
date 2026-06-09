# CloverAgent — Leadership Talk Track (BPD walkthrough)

> **Owner:** Ajay Narasimmamoorthy · **Live console:** https://clover-strategy-console.vercel.app/
> **Purpose:** speaker notes for a live demo to Clover (Fiserv) leadership — one block per tab/section.
>
> **How to use these notes**
> - **Full sweep ≈ 20 min.** **12-minute core path** if time is short: `01 No-Show → 02 Thesis → 04 Live Demo → 07 CNP Model → 10 Roadmap & Ask → 11 Lab`.
> - Top nav is grouped **Demand · Supply**. Every demo is **click-to-run — nothing autoplays** (say this once; it signals "this is a real prototype, not a video").
> - Each block: **On screen** (what to point at) · **Say** (the narrative) · **Proof point** (the one number/fact) · **So-what → next** (the bridge) · **If asked** (the landmine + the one-line answer).
> - **Three honesty rules to keep credibility in the room:** (1) figures are *illustrative/directional* pending Clover internals — say it before they catch it; (2) **Clover is a platform on Fiserv's rails, not a PayFac**; (3) **Clover ≠ CommerceHub** — this runs on Clover's *own* payment gateway.

---

## COLD OPEN — before you click (0:30)

**Say (verbatim-ish):**
> "A customer opens ChatGPT and says *'reorder my usual from the taco place'* or *'order tacos near me.'* The agent goes looking for somewhere to place that order. Today, Clover's ~910,000 merchants are invisible to it — no agent-readable feed, no delegated credential, no agent endpoint. So the order routes to whoever *is* visible: a Shopify store, a marketplace, a competitor. In the fastest-growing new shopping channel, **Clover is a no-show.** Not because we lack the assets — because we never turned them on. This console shows what turning them on looks like."

**Then:** open the live URL on **01 No-Show**.

---

# TRACK A — AGENTIC DEMAND (the thesis & the ask)

## 01 · No-Show — `/` (1:30)

**On screen:** the hero headline, the four stat cards, the dead-end meter, "Why now," and the three CNP mechanisms.

**Say:**
- "This is the gap in four numbers." Walk the stat row left to right: **~910K Clover merchants (~$300B GPV)** · **$0 agent-channel CNP today** · **Shopify AI orders ~11× YoY, on-by-default since Mar 2026** · **2 signed agentic rails (Visa + Mastercard, Dec 2025).**
- Point at the **dead-end meter** — toggle today→2027. "Roughly **1.9M agent sessions a year** already dead-end at a Clover merchant. That's demand arriving at a locked door."
- Hit **"Why now"**: "A direct competitor already flipped the switch — on-by-default, not opt-in. The playbook that worked is the one we're proposing."
- Point at the **three mechanisms** (net-new agent demand · channel-shift to agent CNP · reorder & replenishment): "There are exactly three auditable ways this grows CNP, and we model each separately — so the cannibalization question gets an honest answer, not a hand-wave."

**Proof point:** "$0 today vs. a competitor running ~11× YoY. The channel is live and compounding."

**So-what → next:** "The demand is real and routing elsewhere. The question is whether Clover has to *build* its way in — and the answer is no. That's the thesis."

**If asked:**
- *"Is the agent channel actually real or hype?"* → "Shopify on-by-default and 11× YoY is the external proof; we're not first-movers betting on a maybe, we're fast-followers with a better asset base."
- *"Where's 910K / $300B from?"* → "Public Fiserv reporting; flagged to confirm against the latest earnings — I'll note every soft number as we go."

---

## 02 · Thesis — `/thesis` ("The Layer Underneath") (1:30)

**On screen:** the title, the **crux card**, the **four pillars**, the **before/after flip**, the **incentives** row.

**Say:**
- "One line: **the rails are already signed; the missing piece is the Clover merchant surface.** On Dec 22, 2025 Fiserv signed agentic deals with **both** Visa (Trusted Agent Protocol) **and** Mastercard (Agent Pay) — and the Visa release **names Clover merchants.** The hard part is done. We're finishing what Fiserv started."
- **A precision that matters in this room:** "We make Clover **the acceptance layer underneath agentic commerce.** To be exact — Clover isn't a payment facilitator in the Square/Stripe sense; it's the **platform**, on Fiserv's acquiring rails. But for an AI agent, it plays exactly that role: catalog, acceptance, settlement already in place."
- Walk the **four pillars** fast: (1) **the catalog already exists** — the feed is a *projection* of inventory Clover already stores, opt-out not opt-in; (2) **delegated payment is a credential we already issue** — a scoped, mandate-bound token on the network rails; (3) **the agent endpoint extends Clover's existing CNP rail** — `clover.js`, the charges API, OAuth2+PKCE, *Clover's own gateway* (not CommerceHub); (4) **a merchant agent suite makes the merchant the customer.**
- Point at the **flip**: "Today: invisible. With CloverAgent: agent-ready by default — the merchant shows up and gets paid, with zero work."
- **Incentives:** "Everyone wins — merchant earns net-new CNP for free; Clover closes the no-show liability and deepens lock-in; Fiserv grows a structurally-CNP channel on its own rails and sets up Phase-2 monetization."

**Proof point:** "Visa + Mastercard signed, Dec 2025, Visa names Clover. The plumbing exists."

**So-what → next:** "If the assets already exist, the build is small. Let me show you exactly what's new versus what we already run."

**If asked:**
- *"Aren't we just a dumb pipe if ChatGPT owns the customer?"* → "The merchant is our customer, not the consumer. We own reachability, the catalog, the credential binding and the settlement — the supply-side layer where Shopify sat a decade ago."

---

## 03 · How It Works — `/how-it-works` (1:15)

**On screen:** the architecture/sequence diagram (press **Play**) + the RACI table.

**Say:**
- Press **Play** on the sequence. "Five moving parts: the **feed service**, the **mandate/credential service**, the **agent-checkout endpoint**, Clover's **auth + fraud + settlement**, and the **merchant dashboard.**"
- The key line, pointing at the diagram: "**Only two of these are new** — the feed projection and the agent endpoint. Auth, fraud and settlement is the **same proven Clover payment rail we run today** — Clover's own gateway, independent of CommerceHub."
- Walk the **RACI** one row: "Each step has a named owner — Clover, Clover Payments, the network rail, the agent. Nobody's role is ambiguous, which is what makes this a 90-day pilot, not a program."

**Proof point:** "Two new components on top of a rail that already moves billions. That's the whole build."

**So-what → next:** "That's the architecture on paper. Now watch it actually run."

**If asked:**
- *"Is this CommerceHub?"* → "No — Clover has its own payment stack. This routes through Clover's gateway, not CommerceHub. Separate platform."

---

## 04 · Live Demo — `/demo` (2:30) — **THE CENTERPIECE**

**On screen:** scenario picker, agent picker, the 9-step rail, the live transcript, the value ledger + CNP counter, the merchant dashboard payoff.

**Say (drive it live):**
- "Pick **Reorder** — Casa Rosa Taqueria — and an agent; the agent label is cosmetic, it's the same rail underneath. Hit **Run.**"
- Narrate the 9 steps as they light up: "Prompt → **discover via the Clover Agent Feed** → sign the **AP2 Intent Mandate** → build cart + **Cart Mandate** → hit **Clover's agent-checkout endpoint** → **Trust/Risk** check → **Clover CNP authorize** with auth-boost + fraud → **capture & settle** — watch the **CNP counter tick** — → the order **lands in the merchant's dashboard.**"
- Land on the **compare table**: "Here's the honest part. Card-vs-agent: **auth, fraud and settlement are the identical, proven Clover rail.** The *only* new surface area is **discovery + the signed mandate.** We're not inventing payments — we're exposing a storefront to agents."
- "It's deterministic and re-runs identically; nothing autoplays. This is a working prototype."

**Proof point:** "A full agent order, end-to-end, on Clover's own rail — netting incremental CNP that today doesn't reach the merchant at all."

**So-what → next:** "That's the transaction. The intelligence running it — the agents — is where a risk leader will want to look hardest."

**If asked:**
- *"Is this calling a real model?"* → "The checkout simulator is deterministic by design so the demo never breaks live. Two of the agents on the next tab are genuinely Claude-backed."

---

## 05 · Agent Suite — `/agents` (1:15)

**On screen:** seven agent cards; expand one to show the **Zod contract**; the two **REAL** agents have a "Run this agent" box.

**Say:**
- "Seven agents, **one enforced contract** — each has a versioned name, a versioned system prompt and policy, typed inputs/outputs, hard rules, and an audit trail. This is governance, not vibes."
- "Four are rails-side — **Feed, Mandate, Checkout, Trust/Risk.** Three are merchant-side — **Concierge, Reorder, Growth.**"
- "Two are **genuinely live Claude agents** — **Trust/Risk** and **Concierge.** Run the Trust/Risk one." (Click Run.) "This is the agent a Fiserv risk leader probes hardest — agent-vs-bot verification, mandate scope, velocity → pass / step-up / block, with reasons."
- "If the API key isn't set, it returns a validated golden output — so the demo is safe live either way."

**Proof point:** "Every agent versioned, scoped, and audit-trailed — and Trust/Risk actually runs."

**So-what → next:** "Those merchant-side agents aren't just discoverability — they run the store. That's the cockpit."

**If asked:**
- *"Who's liable for a bad agent order?"* → "It rides the network agentic rails built for signed, scoped mandates validated before money moves; Clover's own fraud tooling extends to the channel; merchants keep opt-out + controls."

---

## 06 · Merchant Cockpit — `/merchant` (1:00)

**On screen:** the merchant-side dashboard — Concierge answering agents, Reorder proposing carts, Growth merchandising, the agent-channel CNP tally.

**Say:**
- "This is what the merchant sees. The suite doesn't just make them *discoverable* — it makes the store **agent-operated.**"
- "Concierge answers agent questions from the live feed; Reorder proposes replenishment carts under a standing mandate; Growth merchandises and narrates the numbers."
- "This is the **stickiness and NRR layer** — a merchant whose store runs itself doesn't churn."

**Proof point:** "'Agent-ready' becomes 'agent-operated' — that's the retention moat."

**So-what → next:** "So what does this do to the CNP line? Let's put real inputs against it."

---

## 07 · CNP Model — `/cnp-model` (1:30)

**On screen:** the interactive model — sliders (orderable base %, attach %, orders/merchant/mo, AOV, take-rate) + conservative/base/aggressive presets + the net-new vs channel-shift split.

**Say:**
- "This is the business case, and it's **interactive — pressure-test it live.** Drag attach, frequency, AOV."
- "The 3-year ramp lands at roughly **$22M → ~$216M → ~$1.08B incremental annual CNP GMV** in the illustrative case." **(Flag it:)** "These are directional — swap in Clover internals before any commitment."
- "Two honesty features built in: it **splits net-new from channel-shift** and prices shifted volume at the CNP-vs-CP *delta only*, never full value; and the **enablement case stands at take-rate zero** — we don't need to monetize to justify Phase 1."
- "The sensitivities matter more than the point estimate: **attach is the whole game, frequency beats AOV, and net-new-vs-shift governs the cannibalization story.**"

**Proof point:** "~$1B incremental annual CNP GMV by Year 3 in the illustrative case — and it pencils at a 0% take-rate."

**So-what → next:** "That's the prize. Here's who else is reaching for it and why we're positioned to win."

**If asked:**
- *"Doesn't this cannibalize card-present interchange?"* → "Bulk is net-new and reorder demand that doesn't exist today; for the shifted slice, a CNP order Clover keeps beats a CP order Clover loses to an agent-ready rival. Aligns with 'invest CNP, defend CP.'"

---

## 08 · Landscape — `/landscape` (1:00)

**On screen:** the positioning matrix (reach × agent-readiness) and the "what a rival replicates in 12–18 months" callout.

**Say:**
- "The protocols are open and the rails are signed — Stripe ACP, Visa Intelligent Commerce/TAP, Mastercard Agent Pay, Google AP2. **We partner those; we don't fight them.**"
- "Our position is **assembly + the boarded base + the settlement relationship** — not a new protocol. Be honest about it: a rival could replicate the *feature* in **12–18 months.** What they can't cheaply assemble is **910K already-boarded, catalogued, settling merchants.**"
- "Read the Block/Square posture: they're pointing AI at **seller ops** (Managerbot) and **Cash App** (Moneybot) — **not** consumer agentic checkout. **That lane is open, and it's Clover's opening.**"

**Proof point:** "Our nearest peer is pointing AI at operations, not at the consumer agent channel. The door is open now."

**So-what → next:** "So what do we build versus partner? We made that an explicit model, not a slide opinion."

---

## 09 · Build vs Partner — `/build-vs-partner` (0:45)

**On screen:** the per-layer decision model (feed / mandate / checkout / fraud / settlement) with draggable weights.

**Say:**
- "For each layer we scored build vs. adopt-a-standard vs. partner — and you can **re-weight it live.**"
- "The answer is consistent: **partner the rails (Visa/MC/AP2), build the thin layer** — the feed and the agent endpoint. Fiserv is already inside these ecosystems, so we partner from strength."

**Proof point:** "We build exactly two things; everything else we already have or we partner."

**So-what → next:** "Which means the ask is small and gated. Here it is."

---

## 10 · Roadmap & Ask — `/roadmap` (1:30) — **THE DECISION**

**On screen:** the three phases, the kill/scale gate, and the **"confirm before the room"** flag panel.

**Say:**
- "**Phase 1** — feed + discovery for a **~50-merchant QSR/coffee pilot**, read-only, no money movement. **Phase 2** — mandates + the agent-checkout endpoint, real CNP — **gated.** **Phase 3** — reorder + base-wide rollout + turn on monetization."
- "The single decision I'm asking for is **Phase 1.** It's a quarter of focused work on ~50 merchants exposing assets we already own."
- "**Phase 2 is earned, not scheduled** — it gets funded only if Phase 1 produces real, measured agent-order volume across those three mechanisms. No volume, no Phase 2. We earn the rollout with data, not a slide."
- Point at the **flag panel**: "And I'm flagging my own soft numbers — 910K/GPV, AOV, agentic uplift, TAM — these get confirmed against Clover internals before any commitment."

**Proof point:** "Small bet, large asymmetry: downside is one quarter on 50 merchants; upside is owning the agent channel for ~910K."

**So-what → next:** "That's the demand engine. There's a second piece that *feeds* it — and it's additive, not a separate bet."

**If asked:**
- *"Why not wait until the standards settle?"* → "The window is open *now* and a competitor is already syndicating. Phase 1 is cheap, reversible optionality — exactly what you buy when timing is uncertain."

---

# TRACK B — STOREFRONT SUPPLY (Foundry: the acquisition funnel)

> **Framing line to open Track B:** "Everything so far makes the *existing* base agent-ready. **Foundry** is the **acquisition funnel** — it mints *brand-new* merchants who are born card-not-present and agent-ready, and feeds them straight into the demand engine. It's **additive**, not a second strategy."

## 11 · Lab (Foundry) — `/foundry` (1:30)

**On screen:** the "payments that run themselves" hero, the **"Where Foundry fits"** funnel card, the AI-onboarding tiles, the Ops Lab grid, the 13-vertical explorer.

**Say:**
- "Foundry is **Clover's answer to the developer-experience players** — but pointed at SMBs, not coders. A merchant onboards by **chatting**, generates a checkout **from a sentence**, and lets copilots wire and run payments — **never a dashboard.**"
- Point at the funnel card: "**This is the acquisition funnel, additive to the demand engine.** Clover gives merchants payments, catalog and orders — but **no store.** Foundry generates that missing layer and reconciles Clover's two API planes (business data and money). **Every store it stands up is a new card-not-present merchant, born agent-ready.**"
- "It covers **13 SMB verticals** along Clover's strength gradient, and it **neutralizes Square's one advantage** — the free online store."

**Proof point:** "Minutes from POS-only to an omnichannel, agent-ready CNP merchant — who then flows into the demand network."

**So-what → next:** "Let me show two of the copilots quickly so it's concrete."

---

## 12 · Onboarding Copilot — `/onboarding` (0:45)

**On screen:** the chat thread driving a live, timestamped automation trace.

**Say:**
- "Pick a business type and watch: the chat drives a **live automation trace** — registry sync, storefront crawl, KYC, underwriting, provisioning — **no PDF forms.**"
- "What used to be a multi-day onboarding becomes a conversation with a verified Clover stack at the end."

**So-what → next:** "Once they're on, generating the actual checkout is also just a sentence."

---

## 13 · Generative Checkout — `/gen-checkout` (0:45)

**On screen:** a prompt box + prompt chips → a live checkout preview + an embed snippet.

**Say:**
- "Describe a checkout — *'neon checkout for EU,' 'subscription Pro'* — hit **Generate**, and Clover renders it live with an **embed snippet**, on **Clover Gateway + Payment**, issuer-aware."
- "Note it can theme to whatever the merchant wants — including a dark, branded checkout — proving the generator actually themes, not just toggles."

**So-what → next:** "And the backend wiring — callbacks, settlement, A/B — is a guided conversation too."

---

## 14 · Checkout Copilot — `/checkout-chat` (0:45)

**On screen:** the chat that unlocks a 5-stage gated backend pipeline.

**Say:**
- "This is a **merchant build copilot** — chat unlocks the backend stage by stage: **brand → recipe → callbacks → settlement → A/B.** Each stage gates on the conversation."
- "Important distinction: this is the *merchant* wiring their store — the *shopper*-side agentic buying lives back in the Demand track. We don't conflate them."

**So-what → next:** "And for merchants already on Shopify, we don't ask them to leave."

---

## 15 · Connect (Shopify connector) — `/connect` (0:45)

**On screen:** the simulated bidirectional Shopify ⇄ Clover sync → Clover checkout.

**Say:**
- "Already on Shopify? **Keep the storefront, move checkout to Clover Gateway + Payment.** Bidirectional catalog/inventory/order sync, then Clover-powered checkout."
- "This neutralizes the most common objection — *'but I'm already on Shopify.'* Now Shopify merchants become Clover CNP volume too."

**So-what → next:** "Underneath all of this is an ops layer that keeps the payments healthy — that's the Ops Lab."

---

## OPS LAB (inside the Lab) — `/ab`, `/sandbox`, `/recipes` (0:45, optional/demo-if-asked)

**On screen:** three live tools + three concept tiles.

**Say (pick one to run live):**
- "**A/B Autopilot** — seed variants, simulate, and it **auto-picks the winning checkout** (~+18% in this run)."
- "**AI Sandbox** — a routing optimizer across Clover routes; drag auth/fee/region/traffic and hit **'Suggest mix'** for projected auth, fees and net conversion."
- "**Community Recipes** — browse, upvote and AI-co-create payment flows."
- "Plus concept tiles — Explainable Declines, Self-Healing Retries, Dispute Autopilot — the 'runs itself' roadmap."

**So-what → next:** "Net: the funnel doesn't just create merchants, it keeps their payments optimized — more CNP, recovered automatically."

---

## DEMO STORES — `/store/<vertical>` (mention; open one if asked)

**Say:** "Anything Foundry stands up renders as a real storefront with a faithful **two-stage Clover checkout** — Clover Gateway tokenizes, Clover Payment authorizes and settles. It's not mockups; it's a working store."

---

# CLOSE — the leave-behind (0:45)

**Say:**
> "Two engines, one line: make the **existing** base transactable by every agent, and use **Foundry** to mint **new** born-agentic merchants that feed it. Every agent order is card-not-present — the exact line leadership asked us to grow. The rails are signed, the assets exist, a competitor is already live. **The ask is one quarter on ~50 merchants, with Phase 2 gated on real volume.** We have the catalog, the rail, the credential and the compliance. The only thing missing is the on switch. I'd like the go-ahead to flip it for the pilot."

**Leave-behind:** the live URL + this repo (README, EXEC-MEMO, RESEARCH-BRIEF with every flagged figure).

---

# CONSOLIDATED Q&A BANK (the five hardest, one line each)

1. **"Is the consumer demand real yet?"** → Shopify on-by-default + ~11× YoY is external proof; and Phase 1 is designed to *prove it* on 50 merchants before we scale — kill if Turn-1 net-new volume misses.
2. **"Where's the moat if you ride others' rails?"** → The boarded base + catalog + settlement relationship is the asset rail-owners and pure-software rivals can't cheaply assemble; we convert the 12–18-month lead into reorder-graph and switching-cost moats.
3. **"Doesn't this cannibalize card-present?"** → Modeled net-new vs shift separately; shift priced at the CNP-vs-CP delta only; bulk is net-new/reorder. Aligns with "invest CNP, defend CP."
4. **"Who eats fraud on a bad agent order?"** → Signed, scoped, revocable mandates validated *before* money moves (Visa/MC/AP2); Clover's own fraud tooling extends to the channel; merchant opt-out + controls; quality gate on the feed.
5. **"Is Clover a PayFac?"** → No — Clover is the **platform** on **Fiserv's** acquiring rails. For an agent it *plays* the acceptance-layer role, which is what we expose. (Say this proactively if anyone reads "PayFac" anywhere.)

---

# TIMING CHEAT-SHEET

| Segment | Tabs | Time |
|---|---|---|
| Cold open | — | 0:30 |
| The gap + thesis | 01, 02 | 3:00 |
| Architecture + **live demo** | 03, 04 | 3:45 |
| Agents + cockpit | 05, 06 | 2:15 |
| Business case | 07 | 1:30 |
| Landscape + build/partner | 08, 09 | 1:45 |
| **The ask** | 10 | 1:30 |
| Foundry funnel + copilots | 11–15 | 4:30 |
| Ops Lab (optional) | /ab /sandbox /recipes | 0:45 |
| Close | — | 0:45 |
| **Full sweep** | | **≈ 20 min** |
| **Core path** | 01→02→04→07→10→11 | **≈ 12 min** |
