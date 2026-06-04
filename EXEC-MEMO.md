# EXEC-MEMO — CloverAgent: Embedding Agentic E-Commerce to Grow Clover CNP

**To:** Clover / Fiserv Merchant Solutions leadership
**From:** Ajay Narasimmamoorthy
**Re:** Closing the agentic "no-show" — a 90-day path to a new card-not-present channel
**Status:** Decision memo · the interactive console (port 5187) is the companion demo

> **Confirm before the room:** A handful of figures carry MED/FLAG confidence (Clover merchant/GPV counts, AOV, agentic-specific auth uplift, agentic TAM). They are flagged inline and listed in `RESEARCH-BRIEF.md`. Everything else traces to a primary source (Fiserv IR, Stripe/OpenAI, Google, Visa, Mastercard, Clover docs).

---

## The one-paragraph version

When a consumer tells ChatGPT, Gemini or Copilot to "reorder my usual" or "order tacos near me," Clover's ~910K merchants are **invisible** — they have no agent-readable product feed, no delegated-payment credential, and no agent-checkout endpoint. Our own strategy review already named this: *"Agentic is table stakes — on Clover we are a no-show."* Meanwhile **Fiserv has already signed the rails** (Visa Trusted Agent Protocol and Mastercard Agent Pay, both Dec 2025 — the Visa release names Clover), and a direct competitor, **Shopify, turned agentic storefronts on by default in March 2026**. The rails are signed; the **merchant surface those rails plug into is missing.** CloverAgent builds that surface — projecting Clover's existing catalogs into an agent feed, binding scoped delegated-payment credentials, and exposing an agent-checkout endpoint on Clover's *existing* CNP rail — so the entire base becomes agent-ready with **zero merchant work**. Every agent order is card-not-present, which is exactly the line leadership has mandated growing.

> **Two engines, one goal — grow Clover CNP.** This memo covers the **demand engine** (make the existing base transactable by AI agents). Its complement is the **supply engine — Foundry, the Clover Integration Agent** — a CLI-driven, vertical-aware agent that stands up brand-new online stores for Clover's POS-only merchants, each born card-not-present and agent-ready (see `INTEGRATION-AGENT.md` and the console `/foundry` + `/launch`). Together they turn Clover's in-person base into an omnichannel, agent-ready network.

> **Platform note (important):** Clover runs on **its own self-contained payment stack** (`clover.js` tokenization, `/v1/charges`, Apple/Google Pay, ACH) — it is a **separate Fiserv platform from CommerceHub/Carat and does not use CommerceHub APIs**. Auth, fraud and settlement in this pitch are Clover's own rails; the only partnered pieces are the network agentic credentials (Visa/MC) and the open standards (ACP/AP2).

---

## 1 · How should I think about this?

**Frame it as new-market disruption of the agent channel — not a Clover Online upgrade.** The job ("feed me my usual with zero friction") is old; the channel (an AI agent placing the order) is new, and in that channel Clover's share is **zero**. This is not a feature request; it is a *distribution* gap in a channel that is forming now.

The strategic shape is the one **Ripper** articulated and **Replit × Razorpay** proved: in the AI era, whoever puts the **embedded payments layer underneath** — so the builder does nothing — owns the transaction layer, "where Shopify sat a decade ago." Clover already *is* that layer for SMB commerce: it holds the boarded merchant, the catalog, the settlement rail and the compliance posture for ~910K merchants. The work rivals are racing to assemble, Clover has already done — for offline commerce. Agentic is a thin translation on top of an asset that already exists.

**Why it's the right bet, not a side bet:** the strategy review's own rule is "CNP / embedded finance / software attach / agentic = invest; card-present / core = defend." Clover is offline-first; agentic commerce is inherently card-not-present. So this grows the exact line leadership chose to grow, on a base that is **0% penetrated** in the channel today.

## 2 · What are the options?

Five postures, scored layer-by-layer in the console (`/build-vs-partner`). The recommendation is consistent and is **not** "build a competing protocol":

| Option | Posture | Verdict |
|---|---|---|
| **A — Do nothing** | Stay a no-show | Reject. Shopify is on-by-default; demand routes to agent-ready rivals; the Visa/MC deals go unused. |
| **B — Wait for a network/Stripe to do it for us** | Pure dependency | Reject. Cedes the merchant surface + data to a partner; Clover becomes a dumb pipe. |
| **C — Build the whole stack (own protocol + rails)** | Maximal build | Reject. Slow, fragile, and re-invents auth/settlement Fiserv already owns. |
| **D — Partner the rails, adopt the standards, build only the thin Clover surface** | **Recommended** | **Adopt** ACP feed + AP2 mandates; **partner** the Visa/MC network agentic rails; **reuse** Clover's own payment gateway for auth+fraud+settlement; **build** only the feed projection + agent-checkout endpoint + merchant suite. |
| **E — D, plus turn on the agentic VAS take-rate now** | Monetize first | Defer. Cannot monetize a runtime not yet shipped; gate the take-rate on proven volume. |

**Recommendation: Option D, enablement-first.** It is small, reversible, and built almost entirely on rails Fiserv already owns or has signed.

## 3 · Which primitives do we build, and on which rails?

Three primitives — and only the first two are net-new:

1. **Agent-facing product feed** *(build the projection, adopt the schema).* A projection of Clover catalog/hours/availability into the open feed standard (ACP / AP2-discoverable). **This is the one missing primitive** — Clover has everything else. Opt-out default, with a quality gate.
2. **Delegated-payment credential** *(partner the rail).* An agent-scoped, mandate-bound token riding **Visa Intelligent Commerce / Mastercard Agent Pay** (Fiserv = network token requestor) with **AP2** signed Intent/Cart mandates validated before money moves.
3. **Agent-checkout endpoint** *(build thin, on the existing rail).* `POST /agent-checkout` ingests cart + mandate chain on Clover's existing acceptance stack (`clover.js`, `/v1/charges`, hosted checkout, OAuth2 v2 + PKCE, webhooks) → **Clover Payments** (Clover's own gateway) for auth + fraud + settlement.

Rails to partner, not build: **Visa TAP** (agent-vs-bot identity), **Mastercard Agent Pay** (agentic tokens), **Google AP2** (mandates) — Fiserv is already inside all of these, so we partner from strength. Auth/fraud/settlement is **reused, not partnered**: it runs on **Clover's own payment stack** (clover.js, `/v1/charges`), which is independent of Fiserv's CommerceHub — Clover is a separate platform.

## 4 · What about checkout & settlement?

Nothing new here, by design. The agent-checkout endpoint authorizes the delegated credential on **Clover's own payment gateway** exactly as a normal CNP charge — network tokenization, fraud scoring, and (where eligible) auth-rate optimization — then captures the exact cart total and settles via the existing rail (Clover Rapid-Deposit-eligible). The transaction is **tagged card-not-present**. The honest line for the room: *auth, fraud and settlement are the same proven Clover payment rail merchants use today — Clover's own stack, independent of CommerceHub; the only new parts are discovery and the mandate.* This is what makes the build an **extension, not a greenfield**.

## 5 · Does the App Market come into play?

Yes — as the scale lever. The **Clover App Market** is the existing, OAuth-secured distribution channel to merchants and ISVs. Enablement can ship as a first-party capability (opt-out) *and* be exposed to ISVs, so the agent feed propagates across the base without a per-merchant sales motion. The same channel that distributes integrations today distributes agent-readiness tomorrow — which is how a ~50-merchant pilot becomes base-wide without an army of reps.

## 6 · How do we execute?

Three phases, **gated on volume, not the calendar** (detail in `PRD.md` and `/roadmap`):

- **Phase 1 — Feed + discovery (90 days, pilot):** make ~50 high-frequency QSR/coffee Clover merchants agent-discoverable (read-only, opt-out). Prove the no-show is closeable. Metric: merchants live & discoverable, agent impressions.
- **Phase 2 — Mandates + agent checkout (kill/scale gate):** scoped AP2 mandates + the agent-checkout endpoint on Clover's own payment gateway. Real CNP transactions. **Unlocked only if Phase 1 hits a real agent-order threshold.** Metric: authorized agent CNP orders, fraud within band.
- **Phase 3 — Reorder + broad rollout + monetize:** the merchant agent suite, opt-out enablement across the orderable base, and the **agentic VAS take-rate (AGENTICMON)** once volume is proven. Metric: attach %, agent CNP GMV, NRR lift, take-rate revenue.

---

## The size of the prize (illustrative — run it live on `/cnp-model`)

`Incremental CNP GMV = orderable merchants × attach × orders/merchant/mo × AOV × 12`. Conservative base case: ~450K orderable merchants, attach **2% → 8% → 20%**, orders/merchant/mo **8 → 20 → 40**, $25 AOV → roughly **$22M → $216M → ~$1.08B** incremental annual CNP GMV by Year 3, of which the model counts net-new at full weight and channel-shift at half (the honest cannibalization read). **The enablement case stands on acceptance economics even at a 0-bps take-rate** — which is why monetization is sequenced second. *Attach rate is the whole game; replace the flagged inputs (orderable base, AOV, CNP share) with Clover internals.*

## What's in it for each party

- **The merchant:** reachable by every AI agent, earning net-new CNP orders, with zero setup — plus an agent suite that answers and reorders on their behalf.
- **Clover:** closes the named no-show, grows CNP/software-attach, and deepens lock-in with an agent-*operated* store.
- **Fiserv:** grows a new, structurally-CNP channel on Clover's own rails (a Fiserv platform), and sets up the Phase-2 agentic take-rate on the network rails it already co-governs.

## Risks & the crisp answers

| Risk | Answer |
|---|---|
| Cannibalizes card-present interchange | Model splits net-new vs shift; shift priced at the CNP-vs-CP delta; a CNP order kept beats a CP order lost to an agent-ready rival. |
| Merchant fraud liability | Rides network agentic rails built for signed, scoped mandates + agent-vs-bot verification (Visa TAP, MC Agent Pay, AP2), validated before money moves; Clover's own payment-fraud tooling extends to the channel. |
| "Dumb pipe" disintermediation | The merchant is our customer, not the consumer; we own reachability + the transaction layer — the durable supply-side position. |
| Build-vs-partner / protocol risk | Partner the rails (already signed), adopt the standards, build only the thin protocol-agnostic surface. |
| Catalog quality / consent | Opt-out with merchant controls + a quality gate; only sufficiently-structured catalogs auto-publish. |

## The ask

**Fund a 90-day Phase-1 pilot** to make a cohort of Clover merchants agent-discoverable and prove the no-show is closeable — then gate Phase-2 checkout on real agent-order volume. Small, reversible, built on rails Fiserv already owns or has signed. The downside is a feed build; the upside is the agent channel.

> **Companion artifacts:** `PITCH.md` (plain-language) · `PRD.md` (requirements + RACI) · `business-panel-analysis.md` (9-expert critique) · `RESEARCH-BRIEF.md` (sourcing) · `KARPATHY-LOOP.md` (build/eval log) · `PRESENTER-GUIDE.md` (talk track) · console on **port 5187**.
