import { clover, type CatalogItem } from "./clover.js";
import { shopify } from "./shopify.js";

const usd = (c: number) => `$${(c / 100).toFixed(2)}`;
const log = (m: string) => console.log(m);

/** A handful of seed items so an empty sandbox can still demo the sync. */
const SEED: { name: string; priceCents: number; sku: string }[] = [
  { name: "Field Jacket", priceCents: 12800, sku: "NL-JACKET" },
  { name: "Wool Beanie", priceCents: 3200, sku: "NL-BEANIE" },
  { name: "Canvas Tote", priceCents: 2400, sku: "NL-TOTE" },
  { name: "Leather Belt", priceCents: 4800, sku: "NL-BELT" },
];

export async function pullClover(): Promise<CatalogItem[]> {
  const items = await clover.listItems();
  log(`\nClover catalog — ${items.length} item(s):`);
  items.forEach((i) => log(`  · ${i.name.padEnd(26)} ${usd(i.priceCents).padStart(9)}  stock=${i.stock ?? "—"}  ${i.sku ?? ""}`));
  return items;
}

export async function pullShopify(): Promise<CatalogItem[]> {
  const items = await shopify.listProducts();
  log(`\nShopify catalog — ${items.length} product(s):`);
  items.forEach((i) => log(`  · ${i.name.padEnd(26)} ${usd(i.priceCents).padStart(9)}  stock=${i.stock ?? "—"}  ${i.sku ?? ""}`));
  return items;
}

export async function seedClover(): Promise<void> {
  const existing = await clover.listItems();
  if (existing.length > 0) { log(`Clover already has ${existing.length} item(s) — skipping seed.`); return; }
  log("Clover catalog empty — seeding demo items…");
  for (const s of SEED) {
    const { id, created } = await clover.upsertItemByName(s);
    await clover.setStock(id, 25).catch(() => {});
    log(`  ${created ? "＋ created" : "↻ updated"} ${s.name} (${id})`);
  }
}

export async function cloverToShopify(): Promise<void> {
  const items = await clover.listItems();
  if (!items.length) { log("No Clover items — run `npm run sync:clover-to-shopify` after seeding, or seed first."); return; }
  const locationId = await shopify.primaryLocationId();
  log(`\nClover → Shopify · ${items.length} item(s) → store ${"".concat()}`);
  let created = 0, updated = 0, invOk = 0;
  for (const it of items) {
    const r = await shopify.upsertProduct({ name: it.name, priceCents: it.priceCents, sku: it.sku, description: `Synced from Clover · ${it.sku ?? it.externalId}` });
    r.created ? created++ : updated++;
    if (locationId && it.stock != null) {
      try { await shopify.setInventory(r.inventoryItemId, locationId, it.stock); invOk++; }
      catch (e) { log(`    ⚠ inventory for "${it.name}": ${(e as Error).message}`); }
    }
    log(`  ${r.created ? "＋ created" : "↻ updated"} ${it.name.padEnd(24)} ${usd(it.priceCents)}`);
  }
  log(`\n✓ Done: ${created} created, ${updated} updated, ${invOk} inventory set. Open your Shopify store → Products.`);
}

export async function shopifyToClover(): Promise<void> {
  const items = await shopify.listProducts();
  if (!items.length) { log("No Shopify products to push to Clover."); return; }
  log(`\nShopify → Clover · ${items.length} product(s)`);
  let created = 0, updated = 0;
  for (const it of items) {
    const r = await clover.upsertItemByName({ name: it.name, priceCents: it.priceCents, sku: it.sku });
    r.created ? created++ : updated++;
    if (it.stock != null) await clover.setStock(r.id, it.stock).catch(() => {});
    log(`  ${r.created ? "＋ created" : "↻ updated"} ${it.name.padEnd(24)} ${usd(it.priceCents)}`);
  }
  log(`\n✓ Done: ${created} created, ${updated} updated in Clover.`);
}

export async function syncInventory(): Promise<void> {
  const [cloverItems, shopifyItems, locationId] = await Promise.all([clover.listItems(), shopify.listProducts(), shopify.primaryLocationId()]);
  if (!locationId) { log("No Shopify location found."); return; }
  const byName = new Map(shopifyItems.map((p) => [p.name.toLowerCase(), p]));
  let n = 0;
  for (const ci of cloverItems) {
    if (ci.stock == null) continue;
    const sp = byName.get(ci.name.toLowerCase());
    if (!sp) continue;
    // need the inventory item id — re-upsert returns it
    const r = await shopify.upsertProduct({ name: ci.name, priceCents: ci.priceCents, sku: ci.sku });
    try { await shopify.setInventory(r.inventoryItemId, locationId, ci.stock); n++; log(`  ↻ ${ci.name}: stock → ${ci.stock}`); }
    catch (e) { log(`  ⚠ ${ci.name}: ${(e as Error).message}`); }
  }
  log(`\n✓ Inventory reconciled for ${n} matched item(s) (Clover → Shopify).`);
}
