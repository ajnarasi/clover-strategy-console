# CloverAgent — Embedding Agentic E-Commerce into Clover to Grow CNP

Executive pitch pack + working console for Clover (Fiserv) leadership. Owner: **Ajay Narasimmamoorthy**.

> **One engine + its on-ramp — grow Clover card-not-present volume:**
> 1. **Demand (the engine)** — make the existing ~910K merchant base transactable by AI agents (ChatGPT/Gemini/Copilot), with zero merchant work. *In the agent channel, Clover is a no-show; we make it the default.*
> 2. **Foundry (the acquisition funnel)** — a CLI-driven, vertical-aware agent that stands up brand-new online stores for Clover's POS-only merchants, each born card-not-present and agent-ready. **Additive to the demand engine: it mints the merchants the agent channel then transacts.**

> **Platform note:** Clover runs on **its own payment stack** (`clover.js`, `/v1/charges`, Apple/Google Pay, ACH) and is a **separate Fiserv platform from CommerceHub/Carat** — it does **not** use CommerceHub APIs. Auth/fraud/settlement here are Clover's own rails; only the network agentic credentials (Visa/MC) and open standards (ACP/AP2) are partnered.

> **Confirm before the room:** a few figures carry MED/FLAG confidence (Clover 910K/$300B, AOV, agentic auth uplift, agentic TAM, Clover `/v3↔/v1` reconciliation, Online-Ordering domain/theme support, HIPAA scope). Flagged inline and in `RESEARCH-BRIEF.md` + the console `/roadmap` tab.

## What's in the pack

| File | What it is |
|---|---|
| **EXEC-MEMO.md** | Start here. The demand-side decision memo (six-question frame) + the ask. |
| **INTEGRATION-AGENT.md** | The supply-side pitch — Foundry, the Clover Integration Agent. |
| **PITCH.md** | The plain-language demand-side pitch. |
| **PRD.md** | Requirements: the MVP primitives, the agents, per-flow RACI, phasing + the Foundry section. |
| **RESEARCH-BRIEF.md** | Confidence-flagged facts + sources (agentic stack, Clover APIs, competitors). |
| **business-panel-analysis.md** | 9-expert critique (Christensen, Porter, Drucker, Godin, Kim&Mauborgne, Collins, Taleb, Meadows, Doumont). |
| **KARPATHY-LOOP.md** | The build → eval → iterate log + residual flags. |
| **PRESENTER-GUIDE.md** | The talk track — present cold in ~14 min, one section per tab. |
| **prototype/** | The interactive Next.js console (the working demos). |
| **prototype/design.md** | The console design spec (v4 "editorial terminal" — light, JetBrains Mono + Instrument). |

## Run the console

```bash
cd prototype
npm install
npm run dev      # → http://localhost:5187
```

Registered in `.claude/launch.json` as **clover-agent-console** (port 5187). Production build: `npm run build` (clean, TS strict, ~102–112 kB First Load JS).

**Optional — make the 2 real agents call Claude live:** set `ANTHROPIC_API_KEY` in `prototype/.env.local`. Without it, the `/agents` "Run this agent" buttons return the validated golden fixture (so a live demo never breaks).

## Deploy (Vercel)

Repo: [github.com/ajnarasi/clover-strategy-console](https://github.com/ajnarasi/clover-strategy-console). **Vercel is sufficient — no Render needed** (the only server-side piece is the `/api/agents/[id]` route, which runs as a Vercel function).

1. In Vercel → **Add New Project → Import** this repo.
2. Set **Root Directory = `prototype`** (the Next.js app lives in the subfolder; the repo root holds the strategy docs).
3. (Optional) add `ANTHROPIC_API_KEY` under **Settings → Environment Variables** to enable the live agents.
4. Deploy. Framework auto-detects as Next.js. Demo stores render at `/store/<vertical>`; the Foundry result links to them.

Or via CLI: `npm i -g vercel && cd prototype && vercel --prod` (set the root to `prototype` / run from it, and add the env var when prompted).

## Console tabs (two tracks)

**Agentic demand:** `01 No-Show` · `02 Thesis (the layer underneath)` · `03 How It Works` · `04 Live Demo` (agent-checkout simulator) · `05 Agent Suite` (7 agents; 2 real) · `06 Merchant Cockpit` · `07 CNP Model` (interactive) · `08 Landscape` · `09 Build vs Partner` (interactive) · `10 Roadmap & Ask`.
**Storefront supply — the Clover Payments Lab (ripper.dev-style):** `11 Lab` (the hub — “clover payments that run themselves”) · `12 Onboarding` (conversational onboarding copilot → live automation trace) · `13 Gen Checkout` (prompt → Clover checkout + embed) · `14 Checkout Copilot` (chat → conversation-gated backend pipeline) · `15 Connect` (Shopify connector). The Visual Builder + CLI Launch are reachable from the Lab hub.

### Two ways a merchant launches (both simulated, both Clover Gateway + Clover Payment)
- **`12 Builder` — build completely on Clover.** Name + vertical + theme → a full website that runs entirely on Clover (storefront, **Clover Gateway**, **Clover Payment**, inventory, agents). Publishes to a live demo store.
- **`13 Connect` — keep Shopify, pay with Clover.** Bidirectional catalog/inventory/order sync (Shopify ⇄ Clover), then **Clover Gateway + Clover Payment** installed on checkout. Opens the Clover-powered Shopify store (`/store/<vertical>?platform=shopify`).
- Each of the **13 demo stores** (`/store/<vertical>`) has a faithful **two-stage Clover checkout**: ① Clover Gateway tokenizes the card → ② Clover Payment authorizes & settles (`/v1/charges`, CNP). WCAG 2.2 AA (focus-trapped modal, Escape-to-close, `aria-live`, reduced-motion-safe).
- The **real** (credential-driven) connector + a Clover-powered headless storefront live in [`integrations/shopify-clover/`](integrations/shopify-clover) — see its `SHOPIFY-CLOVER-SETUP.md`.

## Headline facts (HIGH confidence — full sourcing in RESEARCH-BRIEF.md)

- Fiserv signed agentic deals with **Visa** (Trusted Agent Protocol / Intelligent Commerce) **and Mastercard** (Agent Pay), Dec 22 2025 — the Visa release **names Clover**.
- **Shopify** turned Agentic Storefronts on by default for US merchants (Mar 2026); AI orders ~11× YoY.
- **ACP** (OpenAI + Stripe) is open + PSP-agnostic; **Google AP2** anchors payments in signed Intent/Cart mandates.
- Clover has the full CNP stack (own gateway: clover.js, /v1/charges, hosted checkout, OAuth2 v2 + PKCE, webhooks, Online Ordering, App Market) but **no agent-facing product feed** — the demand-side gap.
- Clover ships e-commerce **primitives, not a store** — two API planes (`/v3` data ↔ `/v1` money) that don't reconcile, no themed website builder / native shipping / tax engine — the supply-side gap Foundry fills.

### Ops Lab (reachable from the Lab hub)

`/ab` **A/B Autopilot** (seed → simulate → auto-pick the winning Clover checkout variant) · `/sandbox` **AI Sandbox** (routing optimizer — auth/fee/region/traffic sliders + “AI Suggest Mix” → projected auth/fees/net) · `/recipes` **Community Recipes** (upvote + AI co-create + knowledge threads). The rest (Explainable Declines, Self-Healing Retries, Dispute Autopilot) are concept tiles.

## Design

**Editorial terminal** (v4) — modeled on [ajay-narasimma.space](https://www.ajay-narasimma.space): editorial-minimalism on a near-white paper canvas with near-black ink, soft shadows + hairlines, generous whitespace, and **one disciplined accent** (Clover green). The futuristic feel comes from *type*, not neon. Next.js 15 App Router + React 19, TypeScript strict, hand-coded OKLCH tokens. Fonts (the portfolio's own pairing): **JetBrains Mono** (display / numerals / labels — the futuristic voice) · **Instrument Sans** (body) · **Instrument Serif** (editorial display accent). The 13 **demo stores** use the same light card/frame/shadow system (framed brand badge, product image tiles, polished grid). WCAG 2.2 AA — every accent re-derived deep enough to hold ≥4.5:1 on the light canvas (green 5.6:1, teal 6.2, amber 5.7, red 6.7, violet 7.4; white-on-green button 5.8); focus-visible green ring, focus-trapped modals, reduced-motion, no-autoplay, aria-live. See `prototype/design.md`.
