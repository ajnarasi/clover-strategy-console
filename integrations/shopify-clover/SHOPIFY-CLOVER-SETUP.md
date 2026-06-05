# Shopify ⇄ Clover Connector — Setup (~15 min, all free sandboxes)

This builds a **real** bidirectional integration: a live Shopify development store and a live Clover sandbox merchant, synced both ways, plus a Clover-powered headless checkout. **Sandbox credentials only — never use production tokens.**

When you've filled in `.env.local`, you can run it yourself, or paste the values back to me and I'll run it live.

---

## Part A — Shopify development store (free)

1. **Partner account + dev store.** Go to **partners.shopify.com** → sign up (free) → **Stores → Add store → Create development store**. Name it e.g. `cloveragent-demo`. You now have `https://cloveragent-demo.myshopify.com`.

2. **Admin API token** (for catalog + inventory sync).
   - In the dev store admin: **Settings → Apps and sales channels → Develop apps → Allow custom app development → Create an app** (name: `clover-connector`).
   - **Configuration → Admin API integration → Configure** → enable scopes: `read_products`, `write_products`, `read_inventory`, `write_inventory`, `read_locations`. Save.
   - **API credentials → Install app** → reveal the **Admin API access token** (starts with `shpat_`). Copy it → `SHOPIFY_ADMIN_TOKEN`.

3. **Storefront API token** (for the headless storefront — optional but needed for `npm run storefront`).
   - Same app → **Configuration → Storefront API integration → Configure** → enable `unauthenticated_read_product_listings`. Save → Install.
   - **API credentials → Storefront API access token** → copy → `SHOPIFY_STOREFRONT_TOKEN`.

4. **(Optional) test checkout on the Shopify side.** **Settings → Payments → add "(for testing) Bogus Gateway"** so the Shopify-hosted checkout takes test cards (card number `1` = success).

5. Set `SHOPIFY_STORE_DOMAIN=cloveragent-demo.myshopify.com` and `SHOPIFY_API_VERSION=2025-10` (or the current version shown in your app's API credentials).

---

## Part B — Clover sandbox (free)

1. **Sandbox developer account + test merchant.** Go to **sandbox.dev.clover.com** → create a developer account → create a **test merchant** (or use the one provided). Note the **Merchant ID** → `CLOVER_MERCHANT_ID`.

2. **REST API token** (for `/v3` catalog + inventory).
   - In the sandbox **merchant dashboard** → **Account & Setup → API Tokens** → **Create new token** with permissions: Inventory (R/W), Orders (R/W), Merchant (R), Customers (R/W). Copy → `CLOVER_REST_TOKEN`.
   - *(Alternatively, create an app in the dev dashboard and use its OAuth access token.)*

3. **Ecommerce credentials** (for `/v1` tokens + charges — the Clover checkout).
   - In the sandbox dev dashboard, open your app → **Ecommerce API** setup, or the merchant's **Ecommerce** settings. Grab:
     - the **public PAKMS key** (the `apikey` used by `clover.js`) → `CLOVER_PAKMS_KEY`
     - the **private ecommerce token** (Bearer for `/v1/charges`) → `CLOVER_ECOMM_PRIVATE_TOKEN`
   - The sandbox hosts are already defaulted in `.env.example` (`apisandbox` / `token-sandbox` / `scl-sandbox`). Leave them as-is.

> Labels move around in Clover's dashboards. If you can't find a value, run `npm run verify` — it tells you exactly which credential is missing or failing, and I can help you locate it.

---

## Part C — Configure and run

```bash
cd integrations/shopify-clover
cp .env.example .env.local      # then fill in the values from Parts A & B
npm install

npm run verify                  # reaches both APIs, prints merchant + shop names
tsx src/cli.ts seed-clover      # (optional) seed demo items if Clover is empty
npm run sync:clover-to-shopify  # Clover items → real Shopify products (+inventory)
npm run pull:shopify            # confirm they landed in Shopify
npm run sync:shopify-to-clover  # push any Shopify-only products back to Clover
npm run checkout:clover         # a REAL Clover sandbox charge (test card → /v1/charges)
npm run storefront              # http://localhost:8788 — Shopify catalog, Clover checkout
```

After `sync:clover-to-shopify`, open your Shopify store admin → **Products** to see the items that came from Clover. After `checkout:clover`, the charge appears in your Clover **sandbox** dashboard. No real money moves.

---

## To have me run it live

Paste the filled values (these are **sandbox-only**, low-risk) and I'll create `.env.local`, run `verify` → `sync` → `checkout`, and report results:

```
SHOPIFY_STORE_DOMAIN=...
SHOPIFY_ADMIN_TOKEN=shpat_...
SHOPIFY_STOREFRONT_TOKEN=...
CLOVER_MERCHANT_ID=...
CLOVER_REST_TOKEN=...
CLOVER_ECOMM_PRIVATE_TOKEN=...
CLOVER_PAKMS_KEY=...
```

`.env.local` is gitignored and never committed. (If you'd rather not paste tokens in chat, run the commands above yourself — the output tells you everything.)

---

## Clover sandbox test cards & magic amounts
- Visa approve `4242 4242 4242 4242` · Visa decline `4264 2815 1111 7771` · Amex approve `3782 822463 10005` · exp any future, CVV any 3 digits.
- **Magic amounts:** under **$100** → approved · **$45.67** → "No Host Response" · over **$100** → last 3 digits of the amount become the returned error code.
