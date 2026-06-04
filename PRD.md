# CloverAgent — Product Requirements Document

**Embedding agentic e-commerce into Clover to grow card-not-present (CNP) volume**

| | |
|---|---|
| **Owner** | Ajay Narasimmamoorthy, Senior Product Manager, FinTech |
| **Status** | Draft v1.0 — for review |
| **Date** | June 4, 2026 |
| **Surface** | Clover (a Fiserv company) — acceptance platform, App Market, Online Ordering |
| **Rails** | Clover Payments (Clover's own payment gateway — independent of Fiserv's CommerceHub/Carat); Visa Intelligent Commerce + Trusted Agent Protocol; Mastercard Agent Pay + Agentic Tokens |
| **Confidence on scale figures** | ~910K Clover merchants, ~$300B Clover GPV (FY2025) — **confirmed** against Fiserv FY2025 earnings commentary; treat as directional, re-confirm at exec sign-off |

---

## 1. Summary & Problem Statement

### The "no-show"

A structural shift is underway in how consumers discover and buy. External AI agents — ChatGPT, Gemini, Copilot, and a long tail of vertical assistants — are becoming the front door to commerce. A consumer asks an agent to "find me a good oat-milk latte place near the office that's open now and reorder my usual," and the agent is expected to discover the merchant, build a cart, and pay. The merchants that the agent can *see and transact with* win the order. Every merchant the agent cannot see is a **no-show**: invisible at the exact moment of intent, regardless of how good the product or how close the location.

Clover's ~910K merchants are overwhelmingly small and medium businesses (SMBs). They have neither the engineering capacity nor the standards literacy to publish an agent-readable product feed, bind a delegated payment credential, or stand up an agent-checkout API. Left alone, they will be structurally absent from agentic commerce — a channel that is, by its nature, **card-not-present (CNP)**. That is a direct threat to Clover's relevance and a direct opportunity for net-new CNP volume on Fiserv rails.

### The objective

Clover sits *underneath* agentic commerce. CloverAgent makes the entire Clover merchant base agent-ready with **zero merchant work** (opt-out default), so that external agents can discover and transact with Clover merchants. Each such order is CNP and routes through Clover's existing acceptance stack into **Clover Payments — Clover's own payment gateway** (its own tokenization, `/v1/charges`, fraud, and settlement; independent of Fiserv's CommerceHub) for authorization, fraud, and settlement. The strategic objective is **CNP volume growth**: capture net-new, agent-originated demand on infrastructure Clover already owns, while the merchant does nothing but (optionally) opt out.

CloverAgent does four things:

- **(a)** Projects each merchant's Clover catalog into an agent-readable product feed (opt-out default).
- **(b)** Binds a scoped, mandate-bound delegated-payment credential to the existing Clover merchant.
- **(c)** Exposes an agent-checkout endpoint on Clover's existing acceptance stack, routed through Clover's own payment gateway for auth + fraud + settlement.
- **(d)** Ships a merchant-side agent suite (Concierge, Reorder, Growth).

### Why now

Fiserv signed the foundational rail partnerships on **December 22, 2025**: Visa Intelligent Commerce + Trusted Agent Protocol, and Mastercard Agent Pay + Agentic Tokens (with Fiserv as network token requestor via Secure Card on File). The rails for agent identity, agentic tokenization, and fraud governance now exist. The missing layer is the one between the merchant's catalog and those rails — and Clover owns that layer. **No agent-facing product feed exists in Clover today; that is the core build gap this PRD addresses.**

---

## Foundry — the Integration Agent (supply-side engine)

CloverAgent is the **demand-side** engine: it makes the *existing* boarded base discoverable and transactable by external agents. **Foundry is the supply-side complement** — the engine that *creates* new card-not-present supply. The thesis is **two engines: Demand (the agent-ready network) × Supply (Foundry).** Demand harvests CNP from merchants Clover already has; Foundry manufactures brand-new CNP merchants — every one of them born agent-ready.

### The wedge — Clover gives primitives, not a store

Clover hands a merchant payments, a catalog, and orders as **primitives**, but it does **not** give them a *store*. There is no themed website builder, no custom-domain management, no native shipping or tax engine; even Hosted Checkout doesn't apply inventory or default tax. Worse, Clover exposes **two API planes that don't auto-reconcile** — `/v3` (business data: items, inventory, orders) and `/v1` (money: charges, tokenization) — so an online `/v1` sale does **not** decrement `/v3` stock. A merchant who wants to sell online today must hand-build the missing store layer *and* hand-stitch the two planes, which is exactly the work an SMB cannot do.

**Foundry generates the missing store layer and reconciles the two planes — and that reconciliation is its core value.** It is a platform-agnostic, CLI-driven, vertical-aware agent that stands up a full online store on Clover in minutes: **`npx create-clover-store`**.

### The CLI flow

```
npx create-clover-store
```

1. The merchant runs the CLI and states a **vertical** (restaurant / services / retail / healthcare) plus basic business info.
2. An **Orchestrator** agent detects the vertical and plans a **dynamic build DAG** — the exact crew and modules this merchant needs.
3. The agent crew executes the DAG.
4. **Output:** a working themed storefront + payments + inventory sync + the right vertical modules + the merchant agent suite + an agent-readable feed. The store is live, reconciled across `/v3↔/v1`, and **agent-ready by default**.

### The agent crew

| Agent | Job | Plane / output |
|---|---|---|
| **Orchestrator** | Detect vertical, plan the dynamic build DAG, sequence the crew | — |
| **Catalog Architect** | Build items, variants (via item-groups), and modifier groups | `/v3` |
| **Storefront Generator** | Generate the themed site + custom domain — *the layer Clover lacks* | Web |
| **Payments Engineer** | Wire clover.js + `/v1/charges` + Apple/Google Pay + ACH | `/v1` |
| **Inventory Reconciler** | Webhook-sync `/v3↔/v1` so online sales decrement stock — *the core value* | `/v3↔/v1` |
| **Gap-fillers (vertical)** | Menu & Fulfillment (restaurant); Shipping & Tax + Returns (retail); Booking & Intake incl. HIPAA scoping (services / healthcare) | Per-vertical |
| **Connector** | Analyze & schema-map an existing Shopify / WooCommerce store onto Clover | Migration |
| **Agent Suite Installer** | Wire the merchant agent suite and make the new store agent-ready | Agent feed |

### The vertical strength gradient

Clover is natively strongest, in order: **Restaurant > Services > Retail > Healthcare.** Foundry leans into that gradient — the restaurant crew (Menu & Fulfillment on a deep, well-fit `/v3` model) is the most complete; healthcare (Booking & Intake with HIPAA scoping) is the most constrained. Sequence pilots down the gradient: lead with restaurant, where Clover's primitives fit the vertical best and the demo is most convincing.

### How it grows CNP

Foundry's strategic payoff is to **neutralize Square's one real advantage** — a free, bundled online store — without a merchant ever leaving Clover. Today a POS-first Clover merchant who wants to sell online is a candidate to churn *to Square*; Foundry turns that same merchant into an **omnichannel CNP merchant on Clover** in minutes. Every store Foundry stands up is a **brand-new card-not-present merchant, born agent-ready**: it feeds directly into the demand-side engine, so net-new supply and net-new agent demand compound. Demand harvests the base Clover has; Foundry grows the base Clover can harvest.

---

## 2. Goals, Non-Goals & Success Metrics

### Goals

1. Make the Clover merchant base discoverable and transactable by external agents with zero required merchant effort.
2. Grow CNP volume on Fiserv rails from net-new, agent-originated demand.
3. Do this on **existing** acceptance, tokenization, and settlement infrastructure — no parallel payment stack.
4. Adopt open standards (ACP, AP2) so Clover is not locked to a single agent platform.
5. Preserve merchant trust through opt-out, consent, scoped revocable mandates, and a clear "Agent channel" surface.

### Non-Goals

- **Building a consumer-facing shopping agent.** Clover is the infrastructure underneath agents, not a competitor to ChatGPT/Gemini.
- **A new payment processor or token vault.** We use Clover's own payment gateway and its existing network-tokenization (Secure Card on File) capability — no parallel payment stack.
- **Monetization at MVP.** The agentic value-added-services (VAS) take-rate — internally **"AGENTICMON"** — is explicitly **sequenced after the MVP** (Phase 3). The MVP optimizes for discoverability, authorized order volume, and fraud within band, not revenue.
- **Claiming a Fiserv–Amex agentic partnership.** No such partnership exists; do not represent one. CloverAgent is rail-agnostic and will onboard additional networks as they sign.
- **Replacing Online Ordering or first-party checkout.** CloverAgent is an additional, agent-originated channel.

### Success Metrics

Metrics are phased so we never measure revenue before the channel produces real orders.

| Phase | Primary metric | Target band (pilot) | Guardrail / secondary |
|---|---|---|---|
| **P1 — Feed & discovery** | Merchants live & discoverable in feed | ≥ 45 of ~50 pilot merchants | Feed freshness ≤ 15 min p95; feed quality-gate pass ≥ 95% |
| **P1** | Agent impressions (feed reads by external agents) | Establish baseline; trend up week-over-week | 0 PII leaks; 0 opt-out violations |
| **P2 — Mandates & checkout** | Authorized agent CNP orders | Statistically meaningful volume vs. P1 baseline (gate criterion) | **Agent-order fraud rate within network agentic band** (≤ first-party CNP + agreed delta) |
| **P2** | Agent-checkout auth success rate | ≥ parity with first-party CNP auth rate | p95 checkout latency ≤ 1500 ms server-side |
| **P2** | Mandate validation pass rate | ≥ 99% of well-formed mandates validate deterministically | 100% of captures == cart total (no over-capture) |
| **P3 — Scale & monetize** | Agent channel attach % (merchants with ≥1 agent order / eligible base) | Growth target set at P3 kickoff | Net Revenue Retention (NRR) lift on agent-active merchants |
| **P3** | Agent CNP GMV | Growth target | Net-new vs. shift ratio (see §8 cannibalization) |
| **P3** | Take-rate revenue (AGENTICMON) | First-dollar after MVP proven | Take-rate ≤ agreed cap; merchant churn flat or down |

**North-star:** agent-originated **net-new** CNP GMV settled through Clover's own payment gateway.

---

## 3. Users & Personas

| Persona | Role in system | What they need | Primary / Channel / Internal |
|---|---|---|---|
| **SMB merchant** (QSR, coffee, retail) | The **customer** | Net-new sales with zero new work; control to opt out; visibility into the agent channel | **Primary customer** |
| **Consumer** | The end buyer, via their agent | Their usual order, fast, paid safely | Channel (indirect) |
| **External agent platform** (ChatGPT, Gemini, Copilot) | Discovers + transacts on consumer's behalf | A conformant feed, a checkout endpoint, identity it can prove | Channel |
| **Clover platform** | Owns catalog, OAuth, webhooks, App Market, the new feed + endpoint | Reuse existing primitives; minimize net-new surface | Internal |
| **Clover Payments** (Clover's own gateway) | Auth, fraud, settlement; network tokenization | Clean, CNP-tagged, tokenized transactions with mandate context | Internal |
| **Risk / Fraud** | Owns the Trust decision and liability posture | Real agent-vs-bot signal; mandate verifiability; auditability | Internal |

The SMB merchant is the customer we are accountable to. The consumer and the agent platform are *channels* through which demand arrives. Clover, Clover Payments (Clover's own gateway), and Risk are the internal stakeholders who must each own a slice of every transaction (see §6 RACI).

---

## 4. Scope — MVP Primitives & Requirements

Each primitive is a requirement with acceptance criteria. The MVP is the smallest set that lets an external agent discover a Clover merchant and (Phase 2) complete a CNP order safely.

### 4.1 Catalog → Agent-Feed Projection

**Requirement.** Project each merchant's Clover catalog into an agent-readable product feed conformant to the ACP / Merchant feed schema. The feed is generated and maintained by Clover from existing catalog data — **the merchant does nothing**.

**Acceptance criteria**
- Schema conforms to ACP product-feed / Merchant feed structure (PSP-agnostic).
- **Opt-out is the default state** for eligible merchants; opt-out removes the merchant from the feed within ≤ 5 min.
- **Quality gate:** items missing price, availability, or a resolvable name are excluded from the published feed and surfaced to the merchant dashboard, not shipped broken.
- **Freshness:** feed reflects catalog/inventory changes within ≤ 15 min p95; out-of-stock items are flagged unavailable.
- **`feed_version`** is present on every feed document and incremented on schema change; agents can pin/validate.
- **No PII** in the feed — products, prices, availability, location metadata only. Never customer data.

### 4.2 Delegated-Credential Binding

**Requirement.** Bind a scoped, mandate-bound delegated-payment credential to the existing Clover merchant so an agent can pay *as authorized*, never with a raw card.

**Acceptance criteria**
- Credential is an **agent-scoped network token** (via Clover's own gateway / Secure Card on File network-tokenization capability), bound to the merchant — **never a raw PAN**, never stored agent-side.
- Every use requires a valid **AP2 mandate** (Intent / Cart / Payment mandate as W3C Verifiable Credentials); credential is unusable without a verifiable mandate chain.
- Credential is **scoped** (merchant, channel = agent, optional amount/SKU/time constraints) and **revocable**; revocation takes effect ≤ 1 min.
- Mandate validation is deterministic and server-side; failures are logged with reason codes.

### 4.3 Agent-Checkout Endpoint

**Requirement.** Expose `POST /agent-checkout` on Clover's existing acceptance stack. It ingests a cart plus a mandate chain, enforces the two-key rule, and routes to Clover's own payment gateway (`/v1/charges`).

**Acceptance criteria**
- Accepts a cart + AP2 mandate chain (Intent → Cart → Payment).
- **Two-key rule (both required to authorize):** (1) **Trust PASS** from the network agent-identity layer (Visa Trusted Agent Protocol / Mastercard Agent Pay agent-vs-bot), AND (2) a **valid mandate** chain whose Cart mandate matches the submitted cart.
- **`capture == cart total`** — the authorized/captured amount must equal the mandated cart total; any mismatch hard-fails (no over-capture, no scope creep).
- Every transaction is **CNP-tagged** end to end and carries agent + mandate context into Clover's own payment gateway for fraud scoring and settlement.
- Emits **webhooks** at intake, trust decision, authorize, capture, and confirm; idempotent on retry.
- Reuses clover.js tokenization / `/v1/charges` semantics where applicable; does not introduce a parallel charge path.

### 4.4 OAuth 2.0 v2 + PKCE Agent Scoping

**Requirement.** Agent platforms authenticate and are authorized via Clover's existing **OAuth 2.0 v2 + PKCE**, with agent-specific scopes.

**Acceptance criteria**
- New scopes (e.g., `agent.feed.read`, `agent.checkout.write`) gate feed access and checkout submission separately.
- PKCE required for all agent clients; no implicit grants.
- Tokens are least-privilege, time-bound, and revocable per agent platform.

### 4.5 Merchant Controls, Opt-Out & Dashboard "Agent Channel"

**Requirement.** Give every merchant a clear control surface for the agent channel inside their existing Clover dashboard.

**Acceptance criteria**
- A dedicated **"Agent channel"** view: on/off, feed status, quality-gate issues, agent impressions, and (Phase 2+) agent orders.
- **Opt-out is one action** and is honored everywhere (feed + checkout) within ≤ 5 min.
- Merchant can set channel-level constraints (e.g., max order value, eligible categories) that flow into mandate scope.
- All control changes are audit-logged.

### 4.6 Merchant Agent Suite

**Requirement.** Ship three merchant-side agents that are grounded in real data and bounded by mandate.

**Acceptance criteria**
- **Concierge** answers buyer questions **grounded only in the live feed and real catalog** — no hallucinated items, prices, or availability.
- **Reorder** can place repeat orders **only within a standing, valid mandate** and only for previously authorized items; outside-mandate reorders are refused.
- **Growth** is **read-and-recommend only** — it surfaces recommendations (e.g., add a popular pairing, flag a slow SKU) to the merchant; it never auto-changes catalog, price, or commits spend.

---

## 5. The 7 Agents

| # | Agent | Job | Key inputs → outputs | Hard rules it enforces |
|---|---|---|---|---|
| 1 | **Catalog / Feed** | Project Clover catalog into ACP-conformant feed | Clover catalog + inventory → published feed | Opt-out default; quality gate; freshness ≤15m; `feed_version`; **no PII** |
| 2 | **Mandate** | Validate AP2 mandate chain (Intent/Cart/Payment VCs) | Mandate chain → PASS/FAIL + reason | Signatures valid; not expired; scope honored; Cart mandate == submitted cart |
| 3 | **Checkout** | Orchestrate `/agent-checkout` → Clover's own payment gateway | Cart + mandate + Trust result → auth/capture | **Two-key rule**; `capture == cart total`; CNP-tagged; webhooks; idempotent |
| 4 | **Trust / Risk** *(REAL)* | Decide agent-vs-bot + fraud posture | Agent identity (Visa TAP / MC Agent Pay) + txn context → Trust PASS/FAIL | Real network signal only; no PASS without verified agent identity; liability routed to agentic rail; logged |
| 5 | **Concierge** *(REAL)* | Answer buyer questions for a merchant | Live feed + real catalog → grounded answers | Grounded only in feed/catalog; never invents items/prices/stock |
| 6 | **Reorder** | Place repeat orders for returning buyers | Standing mandate + prior order → new order | Only within valid standing mandate; only prior-authorized items; refuse otherwise |
| 7 | **Growth** | Recommend merchant actions | Feed + sales signals → recommendations | Read-and-recommend only; no auto-mutation of catalog/price/spend |

Agents 4 and 5 are flagged **REAL**: Trust/Risk must consume genuine network agent-identity signal (not a stub), and Concierge must be grounded in the live feed (not a generative guess). These are the two places where a fake implementation would create fraud or trust failures, so they are non-negotiable from MVP.

---

## 6. Per-Flow RACI

Across **Clover** (platform), **Clover Payments** (Clover's own gateway — auth/fraud/settle, independent of CommerceHub), **Core** (Clover catalog/merchant of record data), **Network rail** (Visa/Mastercard agentic), and **Agent platform** (external).

**R**esponsible = does the work · **A**ccountable = owns the outcome · **C**onsulted · **I**nformed

| Flow step | Clover | Clover Payments | Core | Network rail | Agent platform |
|---|---|---|---|---|---|
| **Catalog → feed** | A/R | I | C (catalog source) | — | I |
| **Credential binding** | R | A (tokenization) | C | C (token spec) | I |
| **Intake** (cart + mandate) | A/R | I | I | — | R (submits) |
| **Trust / fraud** | C | R | I | A (identity + agentic fraud framework) | C |
| **Authorize** | C | A/R | I | C (network rules) | I |
| **Capture / settle** | C | A/R | I | I | I |
| **Confirm** (webhooks → merchant + agent) | A/R | C | I | I | R (receives) |

Reading: Clover owns the feed and the merchant relationship; Clover Payments (Clover's own gateway, independent of CommerceHub) owns money movement and network tokenization; the network rail owns agent identity and the agentic-fraud framework (and thus the liability shift); the agent platform owns submitting valid carts/mandates and receiving confirmation.

---

## 7. Non-Functional Requirements

### Security
- **Tokenization everywhere:** payments use agent-scoped network tokens via the Secure Card on File / token-requestor path; **raw PAN never touches CloverAgent**.
- **Mandate verification** is server-side, deterministic, and cryptographic (VC signature + scope + expiry); no client-trusted mandates.
- **Agent key handling is server-side only.** Agent platform credentials and any signing material live behind Clover's server boundary; PKCE for all agent OAuth flows; least-privilege, revocable scopes.
- Standard secure-header / transport posture; secrets in a managed store, never in source.

### Privacy & Consent
- Mandates are **signed, scoped, and revocable**; consumer consent is encoded in the AP2 mandate chain, not assumed.
- Catalog **opt-out** is the default and is honored across feed and checkout.
- **No customer PII** in the feed. Customer data in Reorder is limited to what the standing mandate authorizes and is never republished.

### Reliability
- Feed generation and `/agent-checkout` are independently scalable; feed outage must not block checkout and vice versa.
- Idempotent checkout and webhook delivery with retry + dead-letter; at-least-once with dedupe keys.

### Latency
- Feed freshness ≤ 15 min p95.
- `/agent-checkout` server-side p95 ≤ 1500 ms (Trust + mandate + auth round-trip), excluding network-rail variability budgeted separately.

### Auditability
- **Every agent decision is logged** — feed publish/exclude, mandate PASS/FAIL with reason, Trust PASS/FAIL, authorize/capture/confirm — with correlation IDs spanning Clover → Clover's own payment gateway → network rail.
- Logs are immutable, queryable, and retained per Fiserv compliance policy; sufficient to reconstruct any transaction and any liability determination.

---

## 8. Risks & Mitigations

| Risk | Severity | Mitigation |
|---|---|---|
| **Cannibalization** — agent orders merely shift existing CNP/in-person volume rather than add net-new | High | Instrument **net-new vs. shift** explicitly (cohort first-party vs. agent-active merchants; tag order provenance). Report ratio as a P3 guardrail. Hypothesis: agent demand is incremental discovery, but we measure, not assume. |
| **Fraud liability** on agent-originated CNP | High | Route through **network agentic rails** (Visa Trusted Agent Protocol, Mastercard Agent Pay / Agentic Tokens) so agent identity and fraud governance — and the associated liability framework — sit with the network. Two-key rule means no auth without verified agent identity. |
| **Catalog quality & consent** — bad/stale feeds, merchant surprise | Medium | **Opt-out default** + **quality gate** (broken items excluded, surfaced in dashboard) + freshness SLA. Clear "Agent channel" surface so merchants always see and control the channel. |
| **Protocol uncertainty** — ACP/AP2/network specs evolve or diverge | Medium | Build a **protocol-agnostic layer**: internal canonical models for feed, mandate, and checkout, with adapters to ACP/AP2 and to each network rail. `feed_version` and versioned mandate handling absorb spec drift without re-platforming. |
| **Over-capture / scope creep** by a misbehaving agent | High | Hard `capture == cart total`; mandate scope (amount/SKU/time) enforced server-side; outside-scope requests refused and logged. |
| **Single-platform lock-in** (e.g., one dominant agent) | Medium | PSP-agnostic ACP feed + multi-network token strategy; onboard additional agent platforms via standard OAuth scopes. |

---

## 9. Phasing & Kill/Scale Gate

| Phase | Scope | Cohort | Gate to advance |
|---|---|---|---|
| **Phase 1 — Feed + Discovery (read-only)** | Catalog→feed projection, OAuth agent scopes, dashboard "Agent channel", opt-out, Concierge (grounded, read-only) | ~50 QSR / coffee merchants, **read-only** (no agent payments) | Feed quality-gate pass ≥ 95%; freshness SLA met; **agent impressions trending up**; zero PII/opt-out violations |
| **Phase 2 — Mandates + Checkout** | Delegated-credential binding, AP2 mandate validation, `/agent-checkout`, Trust two-key rule, webhooks | Same cohort, **payments enabled** | **Real authorized agent CNP order volume** above threshold; **fraud rate within network agentic band**; auth parity with first-party CNP; 100% capture==cart |
| **Phase 3 — Reorder + Broad Rollout + Monetize** | Reorder (standing mandate), Growth, broad merchant rollout, **AGENTICMON** take-rate VAS | Expanding base | Sustained net-new agent CNP GMV; NRR lift on agent-active merchants; churn flat/down under take-rate |

**Kill/scale gate (end of Phase 2):** advance only if Phase 2 produces *real* authorized agent CNP order volume at a fraud rate within the agreed network band and at auth parity with first-party CNP. If agent-order volume is negligible or fraud is out of band, **hold or kill** — do not roll out or monetize on a channel that has not proven demand and safety. Monetization (Phase 3) is gated on the MVP being proven, never the reverse.

---

## 10. Open Questions / Decisions Needed

1. **GPV/merchant figures** — confirm ~910K merchants and ~$300B Clover GPV against the latest Fiserv earnings of record before any exec or external use; carry the confirmed number, not the rounded one.
2. **Liability boundary precision** — exact liability shift terms under Visa Trusted Agent Protocol and Mastercard Agent Pay for agent-originated CNP: what does the network own vs. what stays with Clover Payments / merchant? Needs Risk + Network sign-off.
3. **Mandate canonicalization** — where ACP Shared Payment Tokens and AP2 mandates overlap/diverge, which is authoritative for the Cart→Payment binding in our canonical model?
4. **Feed eligibility rules** — which merchant categories / MCCs are auto-eligible for the opt-out-default feed, and which require explicit opt-in (e.g., age-restricted, regulated goods)?
5. **Take-rate model (AGENTICMON)** — flat VAS fee vs. bps on agent GMV vs. tiered; decided at Phase 3, but the instrumentation to support each must be designed in Phase 2.
6. **Agent platform onboarding** — do we whitelist a small set of agent platforms at launch (ChatGPT/Gemini/Copilot) or open OAuth registration with Trust-gated access? Affects abuse surface.
7. **Reorder consent renewal** — how does a standing mandate expire/renew, and what's the consumer-visible control for revoking a standing reorder relationship?
8. **Net-new vs. shift baseline** — what pre-launch baseline do we capture so the cannibalization measurement in §8 is credible at Phase 3?

---

*Sources for scale and rail facts: Fiserv FY2025 earnings commentary (~910K Clover merchants, ~$300B GPV); Fiserv–Visa (Intelligent Commerce, Trusted Agent Protocol) and Fiserv–Mastercard (Agent Pay, Secure Card on File / network token requestor) partnerships announced Dec 22, 2025. Standards: ACP (OpenAI + Stripe, Apache-2.0); Google AP2. No Fiserv–Amex agentic partnership is claimed.*
