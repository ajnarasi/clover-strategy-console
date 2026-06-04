# RESEARCH-BRIEF.md — Agentic Commerce Grounding for the CloverAgent Pitch

*Verification date: June 2026. Confidence: **HIGH** = primary/official source confirms · **MED** = credible secondary · **FLAG** = could not confirm / use internal data.*

> **Confirm before the room:** the FLAG/MED items at the end are the ones to verify against primary or Clover-internal sources before presenting. Everything in the console and the EXEC-MEMO traces back to a numbered fact below.

---

## 1. Stripe Agentic Commerce Protocol (ACP) + Shared Payment Tokens — **HIGH**
ACP is an open standard (Apache 2.0) co-developed by **OpenAI and Stripe**, published openly. It defines the building blocks of agent-driven commerce: a **product feed**, an **agentic checkout API**, and **delegated payment** via a single-use **Shared Payment Token (SPT)** so an app like ChatGPT can initiate payment without exposing the buyer's card. ChatGPT is the first AI platform to implement ACP; Stripe is the first compatible PSP — but ACP is **PSP-agnostic**, so any compatible processor can participate.
**Sources:** Stripe Newsroom (Instant Checkout + ACP); Stripe Docs /agentic-commerce/acp; github.com/agentic-commerce-protocol; agenticcommerce.dev.
**Use / caveat:** Lead with "open standard, PSP-agnostic" — the wedge for "Clover/Fiserv can be a compatible PSP." Attribute to **OpenAI + Stripe only** (some secondary sources wrongly add Meta).

## 2. OpenAI Instant Checkout — **HIGH** (core) / MED (roster dates)
Live in ChatGPT (US, incl. free tier). Launched (Sep 29 2025) with **US Etsy sellers**, then **Shopify** merchants (1M+: Glossier, SKIMS, Spanx, Vuori); Instacart, DoorDash, Target since added. Shopify/Etsy merchants are auto-integrated; **any other merchant must implement three ACP pieces: a product feed (gzip `.jsonl.gz`/`.csv.gz`/`.xml.gz`, daily), a Checkout API, and a Stripe SPT integration.**
**Sources:** OpenAI "Buy it in ChatGPT"; OpenAI Developers commerce guide; CNBC (Etsy +16%).
**Use / caveat:** This is the build-gap framing — **Clover already has the checkout + payment legs; the missing primitive is the agent-facing product feed.** Re-verify the live merchant roster before quoting names.

## 3. Google Agent Payments Protocol (AP2) — **HIGH** (mechanics) / MED (maturity)
Announced ~Sep 2025 with **60+ launch partners** (Mastercard, PayPal, Coinbase, American Express, Adyen, Salesforce…). Uses **Mandates** — cryptographically signed, tamper-proof contracts carried as **W3C Verifiable Credentials**: **Intent Mandate** (the user's request/constraints), **Cart Mandate** (user-signed approval of exact items + price), **Payment Mandate** (authorized amount + funding reference + a hash of the matched intent/cart). Card "pull" rails first; wallets/UPI/PIX/digital-currency on the roadmap. Largely pilot/early-adoption.
**Sources:** Google Cloud blog (AP2 announcement); ap2-protocol.org/specification; Digital Commerce 360.
**Use / caveat:** This is the mandate/credential-of-record model that underpins the fraud-liability answer. AP2 is a payment-agnostic mandate layer — pair with §4, don't conflate with a card scheme.

## 4. Visa / Mastercard / Amex agentic rails — and Fiserv as named partner — **HIGH (LOAD-BEARING)**
- **Visa:** **Dec 22 2025**, Fiserv announced a collaboration with Visa to **enable Visa Intelligent Commerce and deploy Visa's Trusted Agent Protocol (TAP) across Fiserv's agentic ecosystem** — the release explicitly names **Clover and Fiserv merchants, plus ISV/ISO partners**. TAP (Visa + Cloudflare) adds cryptographic **agent identity** to HTTPS headers so merchants can tell a trusted agent from a malicious bot; **no money moves over TAP** — it's an identity/trust layer.
- **Mastercard:** Also **Dec 22 2025**, Fiserv + Mastercard partnered to make Fiserv **one of the first major processors to leverage Mastercard's Agent Pay Acceptance Framework at scale**, integrating with **Secure Card on File** as a **network token requestor**. Agent Pay uses **Agentic Tokens** (dynamic, scoped credentials built on Payment Passkey tech).
- **American Express:** ACE Developer Kit (~Apr 2026) — agent registration, enablement, intent, credentials, cart context + purchase protection. **No Fiserv–Amex tie found.**
**Sources:** Fiserv IR (Visa, Mastercard releases); PYMNTS; Visa IR (TAP); Mastercard (Agent Pay); Amex Developer.
**Use / caveat:** **This is the strongest slide — Fiserv is ALREADY a named Visa AND Mastercard agentic-enablement partner, and Visa names Clover.** "Fiserv rides these rails from strength" is fully supported for Visa + MC. **Do NOT claim a Fiserv–Amex partnership.** Keep TAP (identity) distinct from Agentic Tokens / SPT (payment).

## 5. Stripe MPP + x402 (scope-bounding) — **HIGH**
**x402** (Coinbase + Cloudflare; x402 Foundation under the Linux Foundation) and **Stripe's Machine Payments Protocol (MPP)** (Stripe + Tempo) target **machine-to-machine / agent-to-service payments and stablecoin settlement** — not card-rail consumer checkout for SMB food/retail. **Fiserv Merchant Solutions is a named founding/launch member of the x402 Foundation.**
**Sources:** Stripe Docs (x402, machine payments); Stripe blog (MPP); WorkOS comparison.
**Use / caveat:** Use to **deliberately bound scope** — MPP/x402 are M2M/stablecoin, not the rail for Clover's CNP card volume. The one usable hook: **Fiserv already holds an x402 founding seat**, proof of its agentic-rails position. No stablecoin is needed for the MVP.

## 6. Clover real e-commerce capabilities + scale — **HIGH**
Confirmed: **Ecommerce API** with tokenization + **`/v1/charges`**; **`clover.js`** is the real client SDK (`new Clover(apiAccessKey, {merchantId})`, `clover.elements()` hosted fields); **hosted/iframe checkout**; **OAuth 2.0 v2 + PKCE**; **webhooks**; **Clover Online Ordering**; **App Market**. Scale: **~910K Clover merchants end-2025** (up from ~700K end-2023), **GPV approaching ~$300B annualized** in 2025. **Clover has NO standalone agentic/product-feed feature announced** — the agentic posture lives at the Fiserv level (the Visa/MC deals in §4).
**Sources:** Clover Docs (Ecommerce payments flow, hosted iframe, v2/OAuth+PKCE); CoinLaw (Clover stats); Fiserv earnings.
**Use / caveat:** The "Clover already has the plumbing" slide — tokenization, hosted checkout, OAuth/PKCE, webhooks, App Market all exist; the only missing agentic primitive is the **agent-facing product feed + ACP/checkout surface.** **FLAG: re-pull 910K/$300B from the latest Fiserv earnings** (current figures are from a secondary aggregator citing Fiserv).

## 7. Replit × Razorpay deal (~Feb 2026) — **HIGH (core)** / MED (PayFac framing)
At AI Impact Summit 2026, Razorpay became Replit's **India payments partner**: Indian users pay in **INR via UPI + cards**, AI-built apps accept **UPI from day one**, and **Razorpay handles compliance, FX and USD settlement at the platform level** so Replit monetizes Indian users **without a local entity**. Rolling out as beta.
**Sources:** Razorpay blog (×2); Electronic Payments International.
**Use / caveat:** Strong analog for "platform absorbs compliance/onboarding so creators monetize instantly." **Quote carefully:** primary sources describe Razorpay's **International Payments Suite + platform-level compliance/FX/settlement**, NOT explicitly an "embedded PayFac with automatic sub-merchant provisioning." Use "embedded payments / platform-level compliance" language; the "PayFac model" reading is the **Ripper author's characterization**, cite it as such.

## 8. Competitor agentic posture — **HIGH** (Adyen/Checkout/Shopify) / MED (Square)
- **Block/Square:** AI aimed at **operations** — **Managerbot** (Square seller agent; 1M+ sellers, all by Jun 2026) and **Moneybot** (Cash App). Open-sourced **goose**. No prominent consumer product-feed-into-AI-shopping play — bet is merchant-ops automation. *(MED — absence of evidence.)*
- **Adyen:** Merchant-control framework + cryptographic mandate handling; partners on **AP2 and UCP**.
- **Checkout.com:** **Intelligent Acceptance** (AI acceptance optimization) flagship; doubling down on agentic + US.
- **Shopify:** Most aggressive — **Universal Commerce Protocol (UCP)** with Google; **Agentic Storefronts ON BY DEFAULT for eligible US merchants Mar 11 2026**, syndicating to ChatGPT/Copilot/Google AI Mode/Gemini; **AI-attributed orders ~11× Jan'25→Jan'26**.
**Sources:** VentureBeat (Managerbot); Adyen knowledge hub; Checkout.com; Shopify news (×2).
**Use / caveat:** Two camps — **discovery/feed plays** (Shopify = leader, the real threat to Clover SMBs) vs **acceptance-optimization** (Checkout.com, Stripe). **Square is the closest direct rival but is pointing AI at seller ops, not consumer agentic checkout — Clover's opening.**

## 9. Agentic commerce market sizing (2030, directional) — **MED**
McKinsey: US B2C retail ~**$1T**, global ~**$3–5T**. Morgan Stanley: US e-comm **$190–385B** (10–20% share). Juniper: ~**$1.5T** global. Bain: **$300–500B**. Gartner (B2B): **>$15T** via AI-agent exchanges by 2028.
**Sources:** Digital Commerce 360 (McKinsey); Morgan Stanley; Juniper; Bain.
**Use / caveat:** **Use a range, not a point** (McKinsey headline, Morgan Stanley floor). Flag that definitions differ (agent-*influenced* vs agent-*executed* GMV).

## 10. "Authorization Boost" acceptance-uplift — **HIGH (figure)** / MED (agentic)
Stripe's **Authorization Boost** reports **+3.8% average acceptance** (up to ~+7%) and up to −3.3% processing cost, via its Payments Foundation Model. Checkout.com makes an analogous claim.
**Sources:** Stripe (Authorization Boost; Payments Intelligence Suite).
**Use / caveat:** The **+3.8%** figure is primary-sourced — safe as "Stripe's stated average uplift." **No agentic-specific auth-rate uplift datapoint exists publicly** — if needed, generate from Clover/Fiserv internal CNP data and label FLAG/internal-estimate.

---

---

# Part 2 — Clover APIs & e-commerce setup (for Foundry / the Integration Agent)

## 12. Clover's two API planes — **HIGH**
Clover exposes **two distinct families** a developer must stitch together: the **Platform REST API** `/v3/merchants/{mId}/…` (business data — items, categories, item-groups → **variants**, modifier groups, orders, customers, payments-read, webhooks) and the separate, Stripe-shaped **Ecommerce API** `/v1/…` (money — `clover.js` tokenization via `/v1/tokens`, `/v1/charges`, refunds, customers, orders). Auth is **OAuth 2.0 v2**, with **PKCE** required for low-trust/public clients (a CLI included). Payment methods: cards, **Apple Pay, Google Pay, ACH**. App distribution via the **App Market** (dev keeps 70% of net subscription).
**Sources:** docs.clover.com — REST API index, managing items/item-groups, ecommerce payments flow, hosted iframe, OAuth PKCE, webhooks.
**Use:** The `/v3 ↔ /v1` split — and the fact they don't auto-reconcile — is the centerpiece of Foundry's value.

## 13. Clover has primitives, not a store — **HIGH**
Clover provides catalog + orders + payments primitives but **no themed website builder, no custom domains, no native shipping-rate or tax engine.** Critically, **Hosted Checkout does not integrate Clover inventory and does not apply default tax**, and **variants are modeled awkwardly** (each variation is a separate item in an item-group). An online `/v1` sale **does not auto-decrement `/v3` stock** (`MED`/`FLAG` — sandbox-verify).
**Sources:** docs.clover.com — Hosted Checkout API, working with inventory.
**Use:** This is the supply-side wedge — Foundry generates the missing store layer and the `/v3↔/v1` reconciliation glue.

## 14. Vertical strength gradient — **MED**/**HIGH**
Native fit, strongest→weakest: **Restaurant** (modifier groups are restaurant-built; Online Ordering + DoorDash native) → **Services** (booking apps BookedBy/Cojilio live on Clover; client profiles native) → **Retail** (variants work but **no native shipping/returns** engine) → **Healthcare** (not a HIPAA cart — scope PHI to vetted booking/intake, suppress public pricing).
**Sources:** Clover ordering websites, Clover personal-services blog, BookedBy/Cojilio on Clover, commercetools HIPAA guide.
**Use:** Lead the Foundry demo with Restaurant or Services.

## 15. CLI / agentic scaffolding precedent + differentiation — **HIGH** (precedent) / **MED** (differentiation)
The "answer prompts → working project" model is established: create-next-app, **Shopify CLI** (`app init`, `theme init`), **Medusa** (now "commerce platform for Agents"), **Vendure**, **Wasp** (`ai-generated` template). Agentic store-builders exist (Shopify Magic/Sidekick, Wix ADI) but lock you to their platform; vibe-coders (Bolt/v0/Lovable) generate **front-end only, no commerce backend.**
**Sources:** shopify.dev CLI, medusajs.com, vendure docs, wasp.sh, YNS/Playcode AI store-builder reviews.
**Use:** Foundry's differentiation — generates a storefront **and** wires a real backend (Clover) **and** is platform-agnostic (bridges Shopify/WooCommerce via schema mapping).

## 16. Clover's retail/online gap + Square — **MED**
Clover is **POS-first**; its e-commerce is widely called its weakest link (Hosted Checkout + Virtual Terminal, reliance on clunky third-party bridges). **Square's structural advantage is a free, bundled online store with auto catalog sync** — exactly what Clover lacks. Clover revenue grew ~29% (2025) — a large, under-penetrated-online base.
**Sources:** SelectHub Clover vs Shopify, business.com Clover vs Square, NerdWallet, PYMNTS Clover earnings.
**Use:** Foundry neutralizes Square's #1 advantage with Clover's #1 asset (the installed base).

## 17. Clover ⟂ CommerceHub — confirmed independent — **HIGH**
Fiserv runs distinct lines — **CardConnect, Clover (SMB), Carat/Commerce Hub (enterprise), AccessOne** — split across Small-Business vs Enterprise. **Clover has its own self-contained Ecommerce/payments stack** (own gateway, `clover.js`, `/v1/tokens`, `/v1/charges`), documented entirely on docs.clover.com with **no reference to CommerceHub/Carat**. (Lineage note: Clover's processing descends from First Data/CardConnect — the processing backbone, distinct from the CommerceHub developer platform.)
**Sources:** docs.clover.com; Fiserv ISV reviews; Popular Fintech "More to Fiserv than Clover".
**Use:** Confirms the platform-separation correction — build the entire integration agent against Clover's own APIs, never CommerceHub.

---

## 🚧 Confirm before the room (open items)
1. **Fiserv–Amex:** no agentic partnership found — do not imply "all three networks." Amex = ecosystem context only.
2. **Replit×Razorpay PayFac mechanics:** confirm exact wording; primary sources say "International Payments Suite + platform-level compliance," not sub-merchant PayFac provisioning.
3. **Clover scale (910K / $300B):** re-pull from the latest Fiserv earnings (Q4'25 / Q1'26) for a primary citation.
4. **Agentic-specific auth-rate uplift:** no public datapoint — derive internally and flag.
5. **ACP co-developer:** OpenAI + Stripe only.
6. **Clover product feed:** Clover has the checkout/payment legs but no announced agent-facing feed — this is the concrete build-gap and the centerpiece of the demand-side ask.
7. **Clover `/v1` → `/v3` reconciliation:** sandbox-verify whether an online sale auto-decrements stock — determines how much inventory-sync glue Foundry must generate.
8. **Clover Online Ordering domains/themes:** reviews say "branded pages," not a full themed website-builder with custom domains — confirm on the live Clover product page.
9. **Clover + HIPAA for online intake:** not marketed as a HIPAA cart — Foundry scopes healthcare to vetted App Market booking apps, not a public cart.
10. **Clover REST API rate limits / pagination:** relevant to Foundry's catalog-import performance — not captured; verify.
