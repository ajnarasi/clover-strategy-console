# CloverAgent Console — Design Spec (v4 · "editorial terminal")

Google-Stitch-style spec. v4 re-skins the console to the **ajay-narasimma.space** house style — editorial-minimalism on a light paper canvas — while keeping a **futuristic monospace voice** (JetBrains Mono, as on ripper.dev) and the command-deck structure (corner-bracket frames, chat-drives-panel, deterministic simulators).

## Direction

**Editorial, technical, calm.** A near-white paper canvas with near-black ink, generous whitespace, soft shadows and hairlines, and **one disciplined accent** — Clover green. The futuristic feel comes from *type*, not from neon: monospace headings + numerals read as a developer-grade control surface, while the palette stays credible for an executive audience. This is the inverse of v3's hacker-neon: same confidence, less costume.

## Type (the headline change)

| Role | Family | Use |
|---|---|---|
| Display + headings | **JetBrains Mono** (700) | hero, H1–H4, the wordmark, eyebrows, buttons — monospace IS the futuristic voice |
| Numerals | **JetBrains Mono** | stats, GMV, auth rates, scores |
| Mono / labels / terminal | **JetBrains Mono** (400–700) | chat, code, data readouts, pills |
| Body | **Instrument Sans** (400–700) | paragraphs, long-form — clean editorial sans |
| Editorial accent | **Instrument Serif** (400, + italic) | optional large display serif for hero character (`.serif` / `.serif-italic`) |

All three are the portfolio's own pairing ("Set in Instrument Sans · Instrument Serif · JetBrains Mono"). Font CSS variables are mounted on `<html>` so the `:root` token indirection (`--font-display: var(--font-jetbrains)…`) resolves. Fallback chains: JetBrains Mono → `ui-monospace` → SF Mono → Menlo; Instrument Sans → system-ui; Instrument Serif → Georgia. Headings at `-0.015em`; fluid `clamp()` scale `--text-micro`→`--text-hero`.

## Tokens (`app/globals.css`)

- **Paper canvas:** `--bg: oklch(98.5% 0.004 150)` (~#f3f4f2); deep `oklch(96.4%…)`; raised `--raised: #fff` (cards). Faint green-gray, not clinical white.
- **Ink:** `--text oklch(25%…)` (15.9:1 on white) · `--text-dim 42%` (8.4:1) · `--text-faint 50%` (6.0:1) · `--text-mute 53%` (≈5:1 — the faintest *readable* tier).
- **Deep Clover green** (AA-as-text on white): `--green oklch(50% 0.14 150)` (5.6:1) · `--green-bright 54%` (4.7:1, holds AA at small sizes too) · `--green-dim 43%` · `--green-solid 48%` (button fill; white text rides 5.8:1).
- **Semantic accents, all deep enough for body text on white:** `--teal 48%` (6.2:1) · `--amber 52%` (5.7:1, caution/flag) · `--red 50%` (6.7:1, decline) · `--violet 47%` (7.4:1, external agents). `--on-accent` = near-white text on a solid accent fill.
- **Tints** (`--tint-green/teal/amber/red/violet`, ~0.09–0.11 alpha): faint accent fills on paper; deep-accent text on its own tint still clears AA (green 5.2:1, etc.).
- **Shading — soft editorial shadows** (replaces v3's neon glow): `--shadow-soft`, `--shadow-raised` (cool near-black, low alpha). `--glow` now aliases the soft shadow.
- **Softer radii** 4/8/14/20px; grid + aurora ambient layers re-hued to a faint paper wash (dark hairline grid at 0.035 alpha, low-opacity green/teal/violet radial wash).

## Components

Same structure, re-skinned light: **Nav** (mono wordmark + `● ONLINE`; active tab = solid `--green-solid` pill + `--on-accent` text, inactive = `--text-dim`), **Card** (white paper, 1px hairline, `--shadow-soft`, hover lift + `--shadow-raised`), **`.frame`** corner brackets (deep green at 0.55 alpha), **Eyebrow** (bracketed mono in `--green`), **Pill / btn** (uppercase mono; primary = solid green + white). **CopilotChat / ChatFlow** drive the "chat-drives-a-live-panel" pattern; **Ops Lab** (A/B Autopilot, AI Sandbox, Community Recipes) mirror ripper's seed→simulate→auto-pick + routing-optimizer interactions. **Demo stores** (`/store/[vertical]`) use the same light card/frame/shadow system (framed brand badge, product image tiles in the vertical's accent tone, polished grid). **Gen Checkout** preview is genuinely theme-aware — it can render a merchant-chosen **dark/neon** checkout (light ink on a dark surface) *inside* the light console, proving the generator themes checkouts.

## Motion & accessibility

Soft hover lift, scroll reveal, faint aurora drift (compositor-only — transform/opacity). No autoplay (Run/Generate gates every timed flow; reduced-motion shortens, never stalls). `:focus-visible` green ring (5.6:1 on white, 5.1:1 on sunken). `aria-live` on streaming regions; modal focus-trap + Escape. **Contrast verified WCAG 2.2 AA on the light palette** — every accent is deep enough as body text (green 5.6, teal 6.2, amber 5.7, red 6.7, violet 7.4:1), white-on-green button 5.8:1, focus ring ≥5:1 everywhere.

## Tradeoffs

- **Light editorial over neon:** calmer and more credible for a board audience than v3's hacker-neon, without losing the technical identity (the monospace type carries it).
- **One accent, used semantically:** Clover green earns its place; teal/amber/red/violet are reserved for lane/caution/decline/agent meaning, not decoration.
- **Deep accents are a contrast requirement, not a style choice:** matrix green on white fails (~1.3:1), so the whole accent ramp was re-derived ≥4.5:1 on paper.
- Hand-coded CSS, ~100–115 kB First Load JS.
