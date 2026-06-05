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

## Residual flags (left honest)
1. **910K / $300B** — re-pull from latest Fiserv earnings (currently a secondary aggregator).
2. **AOV & orderable-base mix** — replace model inputs with Clover internal data.
3. **Agentic-specific auth uplift** — no public datapoint; Stripe's +3.8% is general. Derive internally if needed.
4. **Agentic TAM** — cite a range (McKinsey / Morgan Stanley); definitions differ.
5. **Real-agent live calls** depend on `ANTHROPIC_API_KEY`; without it the `/agents` "Run" returns the validated golden fixture (verified) — set the key for a true live demo.
