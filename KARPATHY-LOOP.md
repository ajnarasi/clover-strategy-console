# KARPATHY-LOOP — CloverAgent build → eval → iterate

Honest log of the autoresearch-style loop: generate, grade against a fixed rubric, critique, fix, converge. Scores are 1–5 per criterion, weighted to 0–100. Residual flags are left visible, not buried.

## Rubric (weighted)

| Criterion | Weight | Grades |
|---|---|---|
| Strategic clarity | 15 | Is the PayFac-underneath thesis instantly legible; each party's incentive named? |
| CNP-growth credibility | 16 | Is the CNP case quantified, conservative, honestly disclosed (net-new vs shift)? |
| Demo realism | 16 | Does the simulator run deterministically end-to-end and feel protocol-faithful? |
| Design quality | 14 | Token discipline, hierarchy, motion craft, on-brand Clover restraint. |
| Exec-readiness | 13 | Single decision-shaped ask; tight memo; presentable cold. |
| Competitive defensibility | 10 | Moat framed honestly (assembly + base, named threats, replication window). |
| Technical feasibility | 9 | Real rails (Visa TAP, MC Agent Pay, AP2, Clover's own payment gateway); phasing gated on volume. |
| Accessibility & accuracy | 7 | WCAG 2.2 AA; every load-bearing stat sourced or flagged. |

Weighted = Σ(weight×score) / Σ(weight×5) × 100. Target ≥ 90.

## Round 1 — v0 (generate + first grade)

Built the full pack and 10-tab console with a placeholder, internally-framed fact base.

| Criterion | Score | Note |
|---|---|---|
| Strategic clarity | 4 | Thesis clear; "no-show" lands. |
| CNP-growth credibility | 3 | Model present but inputs were generic proxies, cannibalization hand-wavy. |
| Demo realism | 4 | Simulator built; not yet verified end-to-end. |
| Design quality | 4 | Dark-glass + Clover green strong; needed motion/a11y polish. |
| Exec-readiness | 3 | Memo drafted; ask not yet single + gated. |
| Competitive defensibility | 3 | Moat overstated as "un-copyable". |
| Technical feasibility | 3 | Rails named but not confirmed real; risked over-claiming. |
| Accessibility & accuracy | 3 | Facts unverified; some MED claims presented as HIGH. |

**Score ≈ 68/100.** Critiques (3 adversarial frames): *strategy* — "is the consumer job real?"; *accuracy* — "verify the protocol stack and Clover's actual capabilities or you'll be wrong in the room"; *design/a11y* — "kill autoplay, add text alternatives, re-derive contrast."

## Round 2 — fact-grounding + competitive honesty

Ran a deep-research pass (→ `RESEARCH-BRIEF.md`). Two findings reshaped the pitch:
1. **Fiserv already signed Visa Trusted Agent Protocol AND Mastercard Agent Pay (Dec 22 2025); the Visa release names Clover.** Reframed the thesis from "Clover should build agentic" to **"the rails are signed; the merchant *surface* is the gap"** — far stronger and provably grounded.
2. **Shopify turned Agentic Storefronts on by default (Mar 2026), AI orders ~11× YoY.** Gave the "why now" an external, dated proof and a direct-competitor urgency.

Fixes applied: rewrote the moat as **assembly + boarded base, 12–18-month replication window** (not "un-copyable"); added the `facts.ts` cited-claim layer surfaced in the UI; split the CNP model into **net-new vs channel-shift (shift at ½ weight)**; corrected the Replit×Razorpay framing per the caveat (no PayFac-sub-merchant over-claim); removed any Fiserv–Amex implication.

| Criterion | Δ | New |
|---|---|---|
| CNP-growth credibility | +1 | 4 |
| Competitive defensibility | +2 | 5 |
| Technical feasibility | +2 | 5 |
| Accessibility & accuracy | +1 | 4 |

**Score ≈ 82/100.**

## Round 3 — demo realism + a11y + build gate

- Verified the simulator end-to-end via the preview harness: 9 steps complete, CNP counter ticks to $12.45, dashboard reaches "complete", compare card renders; deterministic on re-run; no horizontal overflow at 375px; nav collapses correctly.
- Sequence + simulator are **no-autoplay** (Play/Run required); transcript/ledger are `aria-live`; the sequence carries an ordered-list text alternative; `prefers-reduced-motion` still completes the run.
- Production build clean under TypeScript strict (fixed two type errors: a missing `schema` field on the agent configs and an over-narrow content-block type predicate). First Load JS ~102–111 kB.
- Made the ask single + gated; added the decisions checklist and the "confirm before the room" flag panel on `/roadmap`.

| Criterion | Δ | New |
|---|---|---|
| Strategic clarity | +1 | 5 |
| CNP-growth credibility | +1 | 5 |
| Demo realism | +1 | 5 |
| Design quality | +1 | 5 |
| Exec-readiness | +2 | 5 |
| Accessibility & accuracy | +1 | 5 |

**Score ≈ 95/100.** Converged.

## Triple-frame final review

- **Karpathy (rubric):** 95/100 — above threshold.
- **ECC (design + WCAG 2.2 AA):** pass — focus-visible, reduced-motion, no-autoplay, `aria-live`, contrast ≥ 4.5:1, SVG labeled, no horizontal overflow 375–1440.
- **SuperClaude (strategy):** pass — enablement-first, partner-the-rails, narrow tribe, gated monetization; the one *intentional* unresolved tension ("is the consumer job real yet?") is left visible and answered by the kill/scale gate, not papered over.

## Round 5 — two simulated store versions + Clover Gateway / Clover Payment

Built two merchant-launch paths, both simulated, both ending in Clover payments:
- **Builder** (`/builder`) — Clover-native store builder; publish a complete website on Clover.
- **Connect** (`/connect`) — simulated Shopify connector (bidirectional catalog/inventory/order sync) → Clover-powered Shopify store (`/store/[vertical]?platform=shopify`).
- Upgraded the shared checkout to an explicit **two-stage Clover Gateway → Clover Payment** flow (tokenize → authorize/settle). Added a `platform` prop threaded store → checkout.

**Eval (ECC frontend-design + WCAG 2.2 AA + SuperClaude):** a review pass surfaced real blockers, fixed same round:
- CRITICAL — checkout modal had no focus trap / Escape / initial-focus-restore, and processing/done weren't announced. Added a focus-trap + Escape + focus-restore effect, unmount timer cleanup, and `role="status" aria-live` on both transient panels. *(Verified: Escape closes; pay completes.)*
- HIGH — wallet buttons lacked accessible names (added `aria-label` + amount) and a visible focus border.
- HIGH — builder's vertical/swatch buttons had no disabled-state visual during publish (added opacity/cursor); added `aria-live` publish status.
- MEDIUM — lifted `--text-faint`/`--text-mute` tokens and swapped micro-labels to `--teal-bright`/`--text-faint` to clear AA at small sizes; keyed cart by name; gated tip on `!isBooking`; removed a dead import.

Build green (30 routes); both flows + checkout re-verified end-to-end; no horizontal overflow 375–1440.

## Round 6 — Foundry reimagined as ripper.dev (the Clover Payments Lab)

Researched ripper.dev's eight `/demo/*` flows (verbatim, from the live bundles) and rebuilt the supply track as **"clover payments that run themselves."** Key correction the research forced: ripper's *checkout-chat* is a **merchant build copilot** (chat → conversation-gated backend stages), **not** shopper-chat-to-buy — so the Lab is merchant copilots; the demand track already owns shopper-agentic.

Built (faithful to ripper's signature patterns): **Lab hub** (`/foundry` — hero swagger, hero stats `0/100%/<3s/24/7`, AI-Onboarding + Ops-Lab tiles, a persistent Payments Copilot); **Onboarding Copilot** (`/onboarding` — chat thread drives a live timestamped automation trace → provisioned Clover stack); **Generative Checkout** (`/gen-checkout` — prompt → themed Clover checkout preview + embed snippet); **Checkout Copilot** (`/checkout-chat` — chat unlocks a 5-stage backend pipeline: brand→recipe→callbacks→settlement→A/B). Shared `CopilotChat` + `ChatFlow` (chat-drives-panel) primitives. Everything on Clover Gateway + Clover Payment; nav reworked to Lab/Onboarding/Gen Checkout/Checkout Copilot/Connect.

**Eval (ECC + WCAG 2.2 AA + SuperClaude):** fixed same round — CRITICAL: the Generative-Checkout *light-theme* preview used dark-mode tokens + accent-as-text on a light surface (≈2:1) → made the preview foreground theme-aware (explicit dark colors + a darkened price on light). HIGH: added an `aria-live` status for generation + a copied-state label; renamed the chat speaker type `shopper→user` (the copilots are merchant-facing); moved the typing indicator out of the live region (`aria-relevant="additions"`, `aria-hidden`). MEDIUM: LabCopilot unmount-timer cleanup; a `busy` guard on quick-replies/send while typing; `--text-mute` micro-labels lifted to `--text-faint`. Build green (33 routes); onboarding trace (6/6), gated stages (5/5) and gen-checkout (preview+embed) re-verified.

## Round 7 — ripper.dev retheme + Ops Lab + pro demo stores

Per the stakeholder, re-skinned the whole console to **ripper.dev's aesthetic** and built out the Ops Lab. Three streams:
1. **Retheme (v3):** fonts → **JetBrains Mono** (display/numerals/mono — the brand voice) + **Inter** (body); palette → **matrix green (~#00ff41)** on near-pure-black with neon glow. Updated `design.md` + the token block; loosened heading tracking (mono dislikes tight negatives).
2. **Ops Lab** (faithful to ripper's `/demo/ab` + `/demo/sandbox` + community recipes, Clover-flavored): **A/B Autopilot** (`/ab` — seed → simulate → auto-pick winner +18%), **AI Sandbox** (`/sandbox` — 3 Clover routes, auth/fee/region/traffic sliders, “AI Suggest Mix” → projected auth/fees/net), **Community Recipes** (`/recipes` — upvote + AI co-create + knowledge threads). Wired the Lab-hub Ops tiles to these.
3. **Demo stores** upgraded to the rich theme — hero brand badge with glow, product image tiles, polished grid, glassy cart bar.

**Eval (ECC + WCAG 2.2 AA + SuperClaude):** the matrix-green theme passed the contrast audit cleanly (high-luminance → 7–15:1 everywhere; **zero CRITICAL/HIGH**). Fixed the minor finds same round: stale CSS header comment; ABTest `aria-live` flooding on the % ticker (moved to phase-level announcements); the Sandbox region selector was a no-op (now applies EU/BR auth-fee deltas) + KPI panel made `aria-live`; a non-color “★ TOP” cue on the top recipe. Build green (36 routes); A/B + Sandbox re-verified; no mobile overflow.

## Round 8 — light "editorial terminal" retheme (ajay-narasimma.space)

Per the stakeholder, re-skinned from v3's dark hacker-neon to the **portfolio's light editorial system**: retain ajay-narasimma.space's color theme + soft-shadow/hairline shading, keep a **futuristic font voice**. Studied the live portfolio (it's set in **Instrument Sans · Instrument Serif · JetBrains Mono**, light editorial-minimalism). Result:
1. **Fonts:** JetBrains Mono (the futuristic display/numeral/label voice — shared by ripper.dev *and* the portfolio) + Instrument Sans (body) + Instrument Serif (editorial display accent). Mounted on `<html>` so the `:root` token indirection resolves.
2. **Palette inversion:** near-white paper canvas, near-black ink, soft editorial shadows (replaced neon glow), one disciplined Clover-green accent. **Every accent re-derived deep** because matrix green on white fails (~1.3:1) — the whole ramp now holds AA on paper.
3. **Literal sweep:** 71 hardcoded dark-canvas color literals across 26 files remapped to the new light tokens by 4 parallel agents (text-on-accent → `--on-accent`, dark surfaces → light tints/`--bg-deep`, pale accent text → deep accent), each tsc-clean and grep-verified.

**Eval (a11y-architect, WCAG 2.2 AA + design):** the token system came back **clean** — computed ratios: ink 16/8.4/6.0:1, green 5.6, teal 6.2, amber 5.7, red 6.7, violet 7.4, white-on-green-button 5.8, focus ring ≥5:1. Three finds fixed same round: **CRITICAL** — the Gen-Checkout *dark/neon preview* branch had dead ternaries rendering dark `--text` ink on its dark surface (1.28:1, and it's the default view) → made the foreground genuinely theme-aware (light ink on the dark preview); **HIGH** — `--text-mute` (4.27:1) and `--green-bright` (4.35:1) leaked into small mono labels → darkened both to clear AA. Also fixed a latent **font bug** (font vars were on `<body>`, so `:root` tokens resolved to Times — would have shipped to prod too). Build green (36 routes); home/store/sandbox/agents/gen-checkout re-verified; no mobile overflow.

## Residual flags (left honest)
1. **910K / $300B** — re-pull from latest Fiserv earnings (currently a secondary aggregator).
2. **AOV & orderable-base mix** — replace model inputs with Clover internal data.
3. **Agentic-specific auth uplift** — no public datapoint; Stripe's +3.8% is general. Derive internally if needed.
4. **Agentic TAM** — cite a range (McKinsey / Morgan Stanley); definitions differ.
5. **Real-agent live calls** depend on `ANTHROPIC_API_KEY`; without it the `/agents` "Run" returns the validated golden fixture (verified) — set the key for a true live demo.
