# PLATFORM-RND.md — Building a Real Test-Checkout Store (Shopify / WooCommerce / Bolt)

Research + a ready-to-run path for standing up an **actual working storefront with test checkout** on a real platform sandbox — the "real path" complement to Foundry's in-app demo stores (`/store/[vertical]`). Method: Karpathy's Loop (research → eval → converge) + SuperClaude `sc:research` + ECC `deep-research`. *(Universe framework: not applied — not part of the available tooling.)*

> **Confidence:** HIGH = official docs · MED = official but version-sensitive · FLAG = caveat. As of June 2026.

## TL;DR recommendation

**Shopify development store is the fastest path to a real, clickable, test-checkout demo** — the only option that bundles a hosted storefront + real checkout + a built-in test-payment simulator, with an instant free account and zero merchant onboarding. WooCommerce gives full ownership + a scriptable headless path but you stand up WordPress + a gateway yourself. **Bolt.new generates frontend code only** — not a commerce backend; a real checkout still means wiring Stripe test mode yourself.

| Path | Real checkout OOB | Test payments built-in | Free + instant | Programmable | Public URL |
|---|---|---|---|---|---|
| **Shopify dev store** | ✅ hosted | ✅ Bogus Gateway / Payments test mode | ✅ | ✅ Admin + Storefront API | ✅ (password-gated) / Oxygen |
| **WooCommerce local** | ✅ self-host | ✅ COD / Dummy gateway / Stripe test | ✅ (local) | ✅ REST + Store API | ⚠️ needs host/tunnel |
| **Bolt.new** | ❌ frontend only | ❌ wire Stripe yourself | ✅ | ⚠️ codegen, no commerce API | ✅ Bolt Cloud/Netlify |

## Path A — Shopify development store (recommended) · HIGH

**~15 minutes to a working test checkout.**
1. **partners.shopify.com** → create a free Partner account → **Stores → Add store → Development store** (free, instant, unlimited; processes **unlimited test orders at no cost**).
2. Add products manually, or script via the **Admin API**: Settings → Apps → *Develop apps* → create app → scopes `write_products` → install → `shpat_…` token → GraphQL Admin API. *(FLAG: newer Dev Dashboard may issue Client ID/Secret → client-credentials grant instead of `shpat_`.)*
3. **Settings → Payments → add "(for testing) Bogus Gateway"** (or **Shopify Payments → enable test mode**).
4. **Test checkout cards:**
   - Bogus Gateway: card number **`1`** = success, **`2`** = decline, **`3`** = gateway error; name `Bogus Gateway`; any future expiry; any CVV.
   - Payments test mode: `4242 4242 4242 4242` (success), `4000 0000 0000 0002` (decline); 2-word name, future expiry, 3-digit CVV. **No real money; test orders don't hit payouts.** *(FLAG: Bogus Gateway not compatible with subscriptions/POS.)*
5. **Custom React storefront (optional):** `npm create @shopify/hydrogen@latest` → add the **Headless/Hydrogen** sales channel → Storefront API token → deploys to **Oxygen** (free preview/prod URL) or self-host on Vercel pointing at the token. Checkout still routes to Shopify-hosted (so test payments apply).
6. **Theme route (optional):** `shopify theme init` (Skeleton; `--clone-url …/Shopify/dawn` for Dawn) → `shopify theme dev --store you.myshopify.com` (local hot-reload) → `shopify theme push`. Needs Node ≥ 22.12.
7. **Share:** the dev store has a public `*.myshopify.com` URL — share the storefront password too.

## Path B — WooCommerce (full ownership) · HIGH
- **Local:** `npm -g i @wordpress/env` → `wp-env start` (WordPress at `localhost:8888`) → install/activate WooCommerce. (LocalWP is a popular GUI alt — community, FLAG.)
- **Programmatic:** WooCommerce → Settings → Advanced → REST API → add key (Consumer Key/Secret) → `/wp-json/wc/v3/products|orders`; headless cart/checkout via the **Store API** (`/wp-json/wc/store/v1/checkout`). *(FLAG: localhost SSL — disable verify or use query-string auth.)*
- **Test payments:** **Cash on Delivery** (built-in, zero-config), the official **Dummy Payments Gateway** (`woocommerce/woocommerce-gateway-dummy`, supports subscriptions + block checkout), or **Stripe test mode**.
- **Public link:** needs a host or a tunnel (ngrok / Cloudflare Tunnel) for local.

## Path C — Bolt.new (UI generation only) · HIGH/FLAG
- Generates React/Vite **frontend** from prompts with live preview; **not a commerce backend.** For DB/auth/payments you add **Supabase + Stripe** (Bolt V2 / Bolt Cloud bundles a DB + direct Stripe integration, but you still configure Stripe + products yourself).
- Deploy to Bolt Cloud / Netlify, or export and self-host (Vercel). **Verdict:** great for a fast storefront UI, but it does **not** shortcut the payments layer — a real test checkout = the same Stripe-test-mode wiring as any custom app.

## Payment sandboxes (what's demoable with no real money) · HIGH
- **Clover sandbox:** free sandbox dev account → test merchant. `apisandbox.dev.clover.com` (REST/OAuth), `token-sandbox.dev.clover.com/v1/tokens`, `scl-sandbox.dev.clover.com/v1/charges`. clover.js needs a **PAKMS public key**. **Test cards:** Visa success `4242 4242 4242 4242`; Visa decline `4264 2815 1111 7771`; Amex success `3782 822463 10005`. **Magic amounts:** under $100 → approved; **$45.67** → "No Host Response"; over $100 → last 3 digits = returned error code. *(FLAG: old Discover `6011…` series canceled.)*
- **Stripe test mode:** `4242 4242 4242 4242`, any future expiry/CVC; Apple Pay / Google Pay testable with test keys (Apple Pay web needs a verified domain + Safari/Apple device for the sheet).
- **Cannot demo without onboarding:** real fund movement, live payouts, production Apple Pay merchant validation.

## How this maps to Foundry
- Foundry's **in-app demo stores** (`/store/[vertical]`, this console) already prove the *generated-store UX + integrated Clover-style checkout* with zero accounts — the "in-app now" deliverable.
- The **real path** for a board demo: stand up a **Shopify dev store** (Path A), seed it via Admin API, enable Bogus Gateway, and either (a) point a Hydrogen/Next front end at the Storefront API, or (b) use a theme — to show a *real, third-party* working test checkout. This also doubles as the **Connector** proof: the Foundry Connector Agent's Shopify schema-map (`products→items · variants→item-groups · orders→/v3`) can be demonstrated against that very dev store.
- **Clover's own sandbox** (above) is the path to a *real Clover* test charge (`/v1/charges`, magic amounts) when a true Clover-native checkout is wanted rather than the faithful in-app mock.

## Recommended next action
Spin up a Shopify Partner dev store (free, ~15 min), seed 3 products via the Admin API, enable Bogus Gateway, and wire a minimal Next.js storefront to the Storefront API — a real, shareable, test-checkout site. Credentials needed (all free/instant): Partner account, Admin API token, Storefront API token. Ask and I'll generate the runnable scaffold + seed script.

### Open items to confirm before demo day (FLAG)
- Freshly-created dev stores have had tightened payment-testing rules — verify Bogus Gateway availability against the Shopify changelog.
- Confirm whether your dev store issues a classic `shpat_` token vs. the Client ID/Secret grant.
- Apple Pay on web needs a verified domain + Apple device/Safari for the wallet sheet (not just the button).
