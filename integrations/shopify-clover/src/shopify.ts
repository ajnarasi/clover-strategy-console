import { config } from "./config.js";
import type { CatalogItem } from "./clover.js";

interface GqlResult<T> { data?: T; errors?: { message: string }[] }

async function adminGql<T>(query: string, variables: Record<string, unknown> = {}): Promise<T> {
  const url = `https://${config.SHOPIFY_STORE_DOMAIN}/admin/api/${config.SHOPIFY_API_VERSION}/graphql.json`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Shopify-Access-Token": config.SHOPIFY_ADMIN_TOKEN ?? "" },
    body: JSON.stringify({ query, variables }),
  });
  const json = (await res.json()) as GqlResult<T>;
  if (!res.ok || json.errors) {
    throw new Error(`Shopify Admin GraphQL error (${res.status}): ${JSON.stringify(json.errors ?? json)}`);
  }
  return json.data as T;
}

const money = (cents: number) => (cents / 100).toFixed(2);

export const shopify = {
  async shopName(): Promise<string> {
    const d = await adminGql<{ shop: { name: string } }>(`{ shop { name } }`);
    return d.shop.name;
  },

  async primaryLocationId(): Promise<string | null> {
    const d = await adminGql<{ locations: { nodes: { id: string }[] } }>(`{ locations(first:1){ nodes { id } } }`);
    return d.locations.nodes[0]?.id ?? null;
  },

  async listProducts(limit = 100): Promise<CatalogItem[]> {
    const d = await adminGql<{ products: { nodes: { id: string; title: string; variants: { nodes: { sku?: string; price: string; inventoryQuantity?: number }[] } }[] } }>(
      `query($n:Int!){ products(first:$n){ nodes { id title variants(first:1){ nodes { sku price inventoryQuantity } } } } }`,
      { n: limit }
    );
    return d.products.nodes.map((p) => {
      const v = p.variants.nodes[0];
      return {
        source: "shopify" as const,
        externalId: p.id,
        name: p.title,
        priceCents: Math.round(parseFloat(v?.price ?? "0") * 100),
        sku: v?.sku || undefined,
        stock: v?.inventoryQuantity ?? null,
      };
    });
  },

  /** Find a product id by exact title (idempotency). */
  async findProductByTitle(title: string): Promise<string | null> {
    const d = await adminGql<{ products: { nodes: { id: string }[] } }>(
      `query($q:String!){ products(first:1, query:$q){ nodes { id } } }`,
      { q: `title:'${title.replace(/'/g, "")}'` }
    );
    return d.products.nodes[0]?.id ?? null;
  },

  /** Create or update a product (single default variant with price + sku). Returns ids + created flag. */
  async upsertProduct(item: { name: string; priceCents: number; sku?: string; description?: string }): Promise<{ productId: string; variantId: string; inventoryItemId: string; created: boolean }> {
    const existingId = await this.findProductByTitle(item.name);
    const input: Record<string, unknown> = {
      ...(existingId ? { id: existingId } : {}),
      title: item.name,
      status: "ACTIVE",
      ...(item.description ? { descriptionHtml: item.description } : {}),
      productOptions: [{ name: "Title", values: [{ name: "Default Title" }] }],
      variants: [
        {
          price: money(item.priceCents),
          ...(item.sku ? { sku: item.sku } : {}),
          inventoryItem: { tracked: true },
          optionValues: [{ optionName: "Title", name: "Default Title" }],
        },
      ],
    };
    const d = await adminGql<{ productSet: { product: { id: string; variants: { nodes: { id: string; inventoryItem: { id: string } }[] } } | null; userErrors: { field: string[]; message: string }[] } }>(
      `mutation productSet($input: ProductSetInput!) {
        productSet(synchronous: true, input: $input) {
          product { id variants(first:1){ nodes { id inventoryItem { id } } } }
          userErrors { field message }
        }
      }`,
      { input }
    );
    const errs = d.productSet.userErrors;
    if (errs?.length) throw new Error(`productSet userErrors: ${errs.map((e) => `${e.field?.join(".")}: ${e.message}`).join("; ")}`);
    const p = d.productSet.product!;
    const v = p.variants.nodes[0];
    return { productId: p.id, variantId: v.id, inventoryItemId: v.inventoryItem.id, created: !existingId };
  },

  /** Best-effort: set on-hand inventory for an inventory item at the primary location. */
  async setInventory(inventoryItemId: string, locationId: string, quantity: number): Promise<void> {
    const d = await adminGql<{ inventorySetQuantities: { userErrors: { message: string }[] } }>(
      `mutation set($input: InventorySetQuantitiesInput!) {
        inventorySetQuantities(input: $input) { userErrors { message } }
      }`,
      { input: { name: "available", reason: "correction", ignoreCompareQuantity: true, quantities: [{ inventoryItemId, locationId, quantity }] } }
    );
    const errs = d.inventorySetQuantities.userErrors;
    if (errs?.length) throw new Error(`inventorySetQuantities: ${errs.map((e) => e.message).join("; ")}`);
  },

  /** Storefront API (public) — products for the headless storefront. */
  async storefrontProducts(limit = 24): Promise<{ id: string; title: string; image: string | null; priceCents: number; currency: string }[]> {
    const url = `https://${config.SHOPIFY_STORE_DOMAIN}/api/${config.SHOPIFY_API_VERSION}/graphql.json`;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Shopify-Storefront-Access-Token": config.SHOPIFY_STOREFRONT_TOKEN ?? "" },
      body: JSON.stringify({
        query: `query($n:Int!){ products(first:$n){ nodes { id title featuredImage { url } variants(first:1){ nodes { price { amount currencyCode } } } } } }`,
        variables: { n: limit },
      }),
    });
    const json = (await res.json()) as GqlResult<{ products: { nodes: { id: string; title: string; featuredImage?: { url: string }; variants: { nodes: { price: { amount: string; currencyCode: string } }[] } }[] } }>;
    if (!res.ok || json.errors) throw new Error(`Shopify Storefront error (${res.status}): ${JSON.stringify(json.errors ?? json)}`);
    return (json.data?.products.nodes ?? []).map((p) => {
      const pr = p.variants.nodes[0]?.price;
      return { id: p.id, title: p.title, image: p.featuredImage?.url ?? null, priceCents: Math.round(parseFloat(pr?.amount ?? "0") * 100), currency: pr?.currencyCode ?? "USD" };
    });
  },
};
