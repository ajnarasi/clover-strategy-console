# clover-shopify-connector

A **real** bidirectional connector between a **Clover sandbox** merchant and a **Shopify development store** — the production version of the Foundry "Connector Agent" (the console's `/launch` demo only simulates this). Plus a **Clover-powered headless storefront** (Shopify catalog + Clover checkout).

Real API calls only: Clover `/v3` (catalog/inventory) + `/v1` (tokens/charges), Shopify Admin GraphQL + Storefront API. No mocks.

## What it does
- **Clover → Shopify** — sync catalog (price/sku/description) + inventory into a real Shopify store (`productSet`, `inventorySetQuantities`).
- **Shopify → Clover** — push Shopify products back into Clover `/v3` items, idempotent by name.
- **Inventory reconcile** — Clover stock → Shopify available quantity.
- **Real Clover checkout** — tokenize a sandbox test card → `POST /v1/charges` (a genuine sandbox charge).
- **Headless storefront** — `localhost:8788` lists live Shopify Storefront products and takes payment via `clover.js` → Clover.

## Quick start
See **[SHOPIFY-CLOVER-SETUP.md](./SHOPIFY-CLOVER-SETUP.md)** (~15 min, free sandboxes). Then:

```bash
cp .env.example .env.local   # fill in sandbox tokens
npm install
npm run verify               # reach both APIs
npm run sync:clover-to-shopify
npm run checkout:clover
npm run storefront
```

## Structure
- `src/config.ts` — env loading + validation, sandbox guard.
- `src/clover.ts` — Clover sandbox client (`/v3` items/stock, `/v1` tokens/charges).
- `src/shopify.ts` — Shopify Admin GraphQL + Storefront client.
- `src/sync.ts` — both-direction sync + inventory + seed.
- `src/checkout.ts` — real Clover sandbox charge.
- `src/storefront.ts` — headless Shopify-catalog + Clover-checkout server.
- `src/cli.ts` — command dispatch (`npm run help`).

Sandbox only. `.env.local` is gitignored.
