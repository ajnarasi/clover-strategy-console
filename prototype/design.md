# CloverAgent Console — Design Spec (v2 · "Command Deck")

Google-Stitch-style spec. Direction → type → tokens → components → motion → accessibility → tradeoffs. v2 supersedes the v1 dark-glass spec: more futuristic, sharper, terminal/HUD-flavored — Clover green retained.

## Direction

**Futuristic command deck, Clover green.** A deep, green-tinted near-black canvas overlaid with a faint blueprint grid and an aurora wash; sharp-cornered glass panels with corner-bracket HUD framing; phosphor-green glow on interaction; monospace data labels; Orbitron numerals. The aesthetic deliberately leans "operations console / terminal" — which both reads as futuristic and pays off the new CLI-driven Foundry demo. It is one coherent system across two engines (demand + supply).

This replaces the v1 Space-Grotesk/Inter look the stakeholder found insufficiently distinctive.

## Type

A three-role system, all Google Fonts, chosen for a futuristic register:

| Role | Family | Use |
|---|---|---|
| Display + body | **Sora** | headings, hero, paragraphs — geometric, modern, premium |
| Numerals + wordmark | **Orbitron** | the CLOVERAGENT wordmark, section indices, all big figures (stats, GMV, CNP counters) — the signature futuristic hit |
| Mono / labels | **IBM Plex Mono** | bracketed eyebrows, pills, buttons, the terminal, transcripts, data readouts |

Eyebrows render as bracketed HUD labels — `[ … ]` — uppercase, wide tracking, green with teal brackets. Buttons are uppercase mono. Fluid `clamp()` scale from `--text-micro` to `--text-hero`.

## Tokens (`app/globals.css`)

- **Canvas:** `--bg: oklch(13% 0.022 158)` (green-tinted near-black); deep `oklch(10% …)`; raised `oklch(17% …)`.
- **Brand:** `--green: oklch(76% 0.2 150)` (Clover green / phosphor), `--green-bright`. **Agent lane:** `--teal: oklch(80% 0.14 192)`. Semantic: amber (flag), red (risk), violet (external agents).
- **Glass:** translucent raised + `backdrop-filter: blur(14px)`, 1px `--hairline-strong` border.
- **Sharp radii** (futuristic): 2 / 4 / 8 / 12px (down from v1's 6–26px).
- **Glow:** `--glow: 0 0 24px -6px oklch(76% 0.2 150 / 0.55)` on hover/active.
- Text tiers re-derived ≥ 4.5:1 on their surface.

## Components

- **grid-bg** — fixed blueprint grid (56px), radial-masked to fade out; pairs with the aurora.
- **Nav** — sticky command bar: Orbitron wordmark + a `● ONLINE` status chip + a compact mono link row split into two tracks (`▹ SUPPLY` divider before Foundry/Launch); collapses < 1180px to a grouped menu ("AGENTIC DEMAND" / "STOREFRONT SUPPLY").
- **Card** — sharp glass panel, 1px border, hover lift + green glow. `.frame` adds corner-bracket HUD framing (top-left + bottom-right Ls).
- **Eyebrow** — bracketed mono HUD label.
- **Pill / btn** — uppercase mono, tonal; primary = green→teal gradient on dark ink.
- **Stat / numerals** — Orbitron, tabular.
- **Simulator** (agent checkout) and **FoundryConsole** (CLI build) — deterministic timer engines; the Foundry terminal is a mac-window-framed phosphor console with an agent-crew status board.

## Motion

Aurora drift (28s, transform/opacity); scroll reveal (IntersectionObserver); hover lift + glow (150–300ms `cubic-bezier(0.16,1,0.3,1)`). Both simulators advance on deterministic `setTimeout` chains — never CSS-animation-dependent for state.

## Accessibility (WCAG 2.2 AA)

- `:focus-visible` green ring globally.
- `prefers-reduced-motion`: zeroes animation/transition; both simulators still **complete** (state on timers; scrolls `behavior:"auto"`).
- No autoplay (Run/Play required — 2.2.2). Terminals + transcripts are `aria-live="polite"`. Nav `aria-current`; toggles `aria-pressed`; matrix SVG `role="img"`.
- Contrast re-verified ≥ 4.5:1 on the new palette.

## Tradeoffs

- **Orbitron everywhere on numbers** is a strong stylistic bet — distinctive and futuristic, but reserved to numerals + wordmark so paragraphs stay in highly-readable Sora.
- **Sharp 2–12px radii + corner brackets** read as "instrument panel," intentionally less soft than a typical SaaS deck.
- **Dark-only**, hand-coded CSS, no Tailwind — full control, ~102–112 kB First Load JS.
- **Terminal aesthetic** is load-bearing for the Foundry demo; it also raises the "futuristic" register of the whole console, justifying the cross-cutting restyle.
