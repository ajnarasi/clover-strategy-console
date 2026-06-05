import { ready, assertSandbox, requireClover, requireShopify, requireCloverCharge, config } from "./config.js";
import { clover } from "./clover.js";
import { shopify } from "./shopify.js";
import { pullClover, pullShopify, cloverToShopify, shopifyToClover, syncInventory, seedClover } from "./sync.js";
import { runCheckout } from "./checkout.js";

const cmd = process.argv[2] ?? "help";

async function verify() {
  assertSandbox();
  console.log("Connectivity check\n──────────────────");
  console.log(`Clover REST (/v3):       ${ready.clover ? "configured" : "✗ missing CLOVER_MERCHANT_ID / CLOVER_REST_TOKEN"}`);
  console.log(`Clover charges (/v1):    ${ready.cloverCharge ? "configured" : "✗ missing CLOVER_ECOMM_PRIVATE_TOKEN / CLOVER_PAKMS_KEY"}`);
  console.log(`Shopify Admin:           ${ready.shopify ? "configured" : "✗ missing SHOPIFY_STORE_DOMAIN / SHOPIFY_ADMIN_TOKEN"}`);
  console.log(`Shopify Storefront:      ${ready.shopifyStorefront ? "configured" : "(optional) missing SHOPIFY_STOREFRONT_TOKEN"}`);
  console.log("");
  if (ready.clover) {
    try { const m = await clover.getMerchant(); console.log(`✓ Clover reachable — merchant "${m.name}" (${m.id})`); }
    catch (e) { console.log(`✗ Clover error: ${(e as Error).message}`); }
  }
  if (ready.shopify) {
    try { const n = await shopify.shopName(); console.log(`✓ Shopify reachable — shop "${n}" (${config.SHOPIFY_STORE_DOMAIN})`); }
    catch (e) { console.log(`✗ Shopify error: ${(e as Error).message}`); }
  }
}

function help() {
  console.log(`Clover ⇄ Shopify connector

  npm run verify                  check credentials + reach both APIs
  npm run pull:clover             list the Clover sandbox catalog
  npm run pull:shopify            list the Shopify store catalog
  npm run sync:clover-to-shopify  push Clover items → Shopify products (+inventory)
  npm run sync:shopify-to-clover  push Shopify products → Clover items
  npm run sync:inventory          reconcile stock Clover → Shopify
  npm run checkout:clover         run a REAL Clover sandbox charge (test card)
  npm run storefront              headless Shopify-catalog + Clover-checkout site
  tsx src/cli.ts seed-clover      seed demo items if the Clover catalog is empty

Configure .env.local first (copy .env.example). See SHOPIFY-CLOVER-SETUP.md.`);
}

const run: Record<string, () => Promise<void> | void> = {
  verify,
  help,
  "pull-clover": async () => { requireClover(); await pullClover(); },
  "pull-shopify": async () => { requireShopify(); await pullShopify(); },
  "clover-to-shopify": async () => { requireClover(); requireShopify(); await cloverToShopify(); },
  "shopify-to-clover": async () => { requireShopify(); requireClover(); await shopifyToClover(); },
  inventory: async () => { requireClover(); requireShopify(); await syncInventory(); },
  "seed-clover": async () => { requireClover(); await seedClover(); },
  checkout: async () => { requireCloverCharge(); await runCheckout(); },
};

Promise.resolve((run[cmd] ?? help)()).catch((e) => {
  console.error(`\n✗ ${(e as Error).message}`);
  process.exit(1);
});
