# CloverAgent Console — Design Spec (v3 · "ripper-grade terminal")

Google-Stitch-style spec. v3 re-skins the console to **ripper.dev's aesthetic** — monospace-everything, matrix-green-on-near-black, neon glow — while keeping the command-deck structure (grid, corner-bracket frames, glass panels, chat-drives-panel).

## Direction

**Developer-tool, not a bank.** ripper.dev reads as a hacker-neon terminal: JetBrains Mono is the brand voice (headings, UI, numbers, code), matrix green `#00ff41` on near-pure-black, disciplined high contrast, lowercase swagger copy, glow on focus/hover. The Clover Payments Lab adopts that voice 1:1; long-form body stays in Inter for readability.

## Type (the headline change)

| Role | Family | Use |
|---|---|---|
| Display + headings | **JetBrains Mono** (700) | hero, H1–H4, the wordmark, eyebrows, buttons — monospace IS the brand voice |
| Numerals | **JetBrains Mono** | stats, GMV, auth rates, scores |
| Mono / labels / terminal | **JetBrains Mono** (400–700) | chat, code, data readouts, pills |
| Body | **Inter** (400–600) | paragraphs, long-form — kept sans for readability |

Fallback chain: JetBrains Mono → `ui-monospace` → SF Mono → Menlo. Headings loosened to `-0.01em` (mono dislikes tight negative tracking). Fluid `clamp()` scale `--text-micro`→`--text-hero`.

## Tokens (`app/globals.css`)

- **Canvas (near-pure-black):** `--bg: oklch(10% 0.008 158)` (~#0a0a0a); deep `oklch(7%…)`; raised `oklch(14%…)` (~#0f0f0f). Lower chroma than v2 so the green pops.
- **Matrix green:** `--green: oklch(86% 0.26 146)` (~#00ff41), `--green-bright: oklch(91% 0.27 145)`, `--green-dim`. The signature accent + glow.
- **Secondary:** `--teal: oklch(80% 0.14 192)` (~#2dd4bf); **tertiary** `--amber: oklch(80% 0.16 72)` (~#f59e0b); red (decline), violet (external agents).
- **Glow:** `--glow: 0 0 22px -4px oklch(86% 0.26 146 / 0.5)` — the `.shadow-glow-green` equivalent on hover/focus.
- **Text** tiers re-derived ≥ 4.5:1 on near-black (`--text-faint`/`--text-mute` lifted).
- **Sharp radii** 2/4/8/12px; grid + aurora ambient layers re-hued to matrix green.

## Components

Unchanged structure, re-skinned: **Nav** (mono wordmark + `● ONLINE`), **Card** (sharp glass, 1px green-tinted hairline, hover lift + green glow), **`.frame`** corner brackets, **Eyebrow** (bracketed mono), **Pill / btn** (uppercase mono; primary = green→teal gradient on dark ink). **CopilotChat / ChatFlow** drive the ripper "chat-drives-a-live-panel" pattern; **Ops Lab** demos (A/B Autopilot, AI Sandbox, Community Recipes) mirror ripper's seed→simulate→auto-pick and routing-optimizer interactions. **Demo stores** (`/store/[vertical]`) now use the same rich card/frame/glow system for a professional storefront.

## Motion & accessibility

Aurora drift, scroll reveal, hover glow (compositor-only). All timed flows advance on JS timers (reduced-motion shortens, never stalls); no autoplay (Run/Generate). `:focus-visible` green ring; `aria-live` on streaming regions; modal focus-trap + Escape; contrast ≥ 4.5:1 verified on the new near-black + matrix-green palette.

## Tradeoffs

- **Monospace everything** is a strong, opinionated bet — faithful to ripper, distinctive, but body stays in Inter so paragraphs remain readable.
- **Matrix green at high luminance** maximizes contrast on near-black (great for AA) and the neon identity; used on fills + text + glow.
- Dark-only, hand-coded CSS, ~100–115 kB First Load JS.
