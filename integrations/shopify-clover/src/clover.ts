import { config } from "./config.js";

/** A normalized catalog item (the lingua franca between Clover and Shopify). */
export interface CatalogItem {
  source: "clover" | "shopify";
  externalId: string;
  name: string;
  priceCents: number;
  sku?: string;
  description?: string;
  stock?: number | null;
}

export interface CloverCharge {
  id: string;
  amount: number;
  currency: string;
  status: string;
  paid?: boolean;
  source?: unknown;
  auth_code?: string;
}

async function cloverFetch(base: string, path: string, init: RequestInit, label: string): Promise<unknown> {
  const res = await fetch(`${base}${path}`, init);
  const text = await res.text();
  let body: unknown = text;
  try { body = text ? JSON.parse(text) : null; } catch { /* keep text */ }
  if (!res.ok) {
    const msg = typeof body === "object" && body && "message" in body ? (body as { message: string }).message : text;
    throw new Error(`Clover ${label} failed (${res.status}): ${msg}`);
  }
  return body;
}

const rest = (path: string, init: RequestInit = {}) =>
  cloverFetch(config.CLOVER_REST_BASE, `/v3/merchants/${config.CLOVER_MERCHANT_ID}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${config.CLOVER_REST_TOKEN}`,
      "Content-Type": "application/json",
      ...(init.headers ?? {}),
    },
  }, `REST ${init.method ?? "GET"} ${path}`);

export const clover = {
  /** Sanity check — returns the merchant name. */
  async getMerchant(): Promise<{ id: string; name: string }> {
    const m = (await rest("")) as { id: string; name: string };
    return { id: m.id, name: m.name };
  },

  /** List catalog items (with stock expansion). */
  async listItems(limit = 100): Promise<CatalogItem[]> {
    const data = (await rest(`/items?expand=itemStock&limit=${limit}`)) as {
      elements?: { id: string; name: string; price: number; code?: string; itemStock?: { quantity?: number } }[];
    };
    return (data.elements ?? []).map((it) => ({
      source: "clover" as const,
      externalId: it.id,
      name: it.name,
      priceCents: it.price ?? 0,
      sku: it.code,
      stock: it.itemStock?.quantity ?? null,
    }));
  },

  /** Create an item (price in cents). Returns the new id. */
  async createItem(item: { name: string; priceCents: number; sku?: string }): Promise<string> {
    const created = (await rest(`/items`, {
      method: "POST",
      body: JSON.stringify({ name: item.name, price: item.priceCents, priceType: "FIXED", ...(item.sku ? { code: item.sku } : {}) }),
    })) as { id: string };
    return created.id;
  },

  /** Find an item by exact name (used for idempotent upsert). */
  async findItemByName(name: string): Promise<string | null> {
    const safe = name.replace(/'/g, "");
    const data = (await rest(`/items?filter=${encodeURIComponent(`name=${safe}`)}&limit=1`)) as {
      elements?: { id: string }[];
    };
    return data.elements?.[0]?.id ?? null;
  },

  /** Upsert by name → returns { id, created }. */
  async upsertItemByName(item: { name: string; priceCents: number; sku?: string }): Promise<{ id: string; created: boolean }> {
    const existing = await this.findItemByName(item.name);
    if (existing) {
      await rest(`/items/${existing}`, { method: "POST", body: JSON.stringify({ price: item.priceCents }) });
      return { id: existing, created: false };
    }
    const id = await this.createItem(item);
    return { id, created: true };
  },

  /** Set on-hand stock for an item. */
  async setStock(itemId: string, quantity: number): Promise<void> {
    await rest(`/item_stocks/${itemId}`, { method: "POST", body: JSON.stringify({ quantity }) });
  },

  /** Tokenize a test card via the sandbox PAKMS token service → clv_… token. */
  async createCardToken(card: { number: string; exp_month: string; exp_year: string; cvv: string }): Promise<string> {
    const body = (await cloverFetch(config.CLOVER_TOKEN_BASE, `/v1/tokens`, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: config.CLOVER_PAKMS_KEY ?? "" },
      body: JSON.stringify({ card }),
    }, "tokenize card")) as { id: string };
    return body.id;
  },

  /** Charge a token via the sandbox Ecommerce charges API (real sandbox charge). */
  async createCharge(args: { amountCents: number; source: string; currency?: string; description?: string }): Promise<CloverCharge> {
    const charge = (await cloverFetch(config.CLOVER_CHARGE_BASE, `/v1/charges`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${config.CLOVER_ECOMM_PRIVATE_TOKEN}` },
      body: JSON.stringify({
        amount: args.amountCents,
        currency: args.currency ?? config.CLOVER_CURRENCY,
        source: args.source,
        ecomind: "ecom",
        capture: true,
        ...(args.description ? { description: args.description } : {}),
      }),
    }, "create charge")) as CloverCharge;
    return charge;
  },
};
