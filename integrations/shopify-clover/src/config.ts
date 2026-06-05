import { config as loadEnv } from "dotenv";
import { z } from "zod";

// Load .env.local first (preferred), then fall back to .env.
loadEnv({ path: ".env.local" });
loadEnv({ path: ".env" });

const str = z.string().trim().min(1);

const Schema = z.object({
  SHOPIFY_STORE_DOMAIN: str.optional(),
  SHOPIFY_ADMIN_TOKEN: str.optional(),
  SHOPIFY_API_VERSION: z.string().trim().default("2025-10"),
  SHOPIFY_STOREFRONT_TOKEN: str.optional(),

  CLOVER_REST_BASE: z.string().trim().default("https://apisandbox.dev.clover.com"),
  CLOVER_TOKEN_BASE: z.string().trim().default("https://token-sandbox.dev.clover.com"),
  CLOVER_CHARGE_BASE: z.string().trim().default("https://scl-sandbox.dev.clover.com"),
  CLOVER_MERCHANT_ID: str.optional(),
  CLOVER_REST_TOKEN: str.optional(),
  CLOVER_ECOMM_PRIVATE_TOKEN: str.optional(),
  CLOVER_PAKMS_KEY: str.optional(),

  CLOVER_CURRENCY: z.string().trim().default("usd"),
  STOREFRONT_PORT: z.coerce.number().default(8788),
});

export type Config = z.infer<typeof Schema>;

export const config: Config = Schema.parse(process.env);

/** Guard against accidentally pointing at a production Clover host. */
export function assertSandbox(): void {
  const hosts = [config.CLOVER_REST_BASE, config.CLOVER_TOKEN_BASE, config.CLOVER_CHARGE_BASE];
  const looksProd = hosts.some((h) => /(^|\.)clover\.com/.test(h) && !/sandbox|apisandbox/.test(h));
  if (looksProd) {
    throw new Error(`Refusing to run: a Clover host looks like PRODUCTION (${hosts.join(", ")}). Use sandbox hosts only.`);
  }
}

export const ready = {
  get clover() {
    return Boolean(config.CLOVER_MERCHANT_ID && config.CLOVER_REST_TOKEN);
  },
  get cloverCharge() {
    return Boolean(config.CLOVER_ECOMM_PRIVATE_TOKEN && config.CLOVER_PAKMS_KEY);
  },
  get shopify() {
    return Boolean(config.SHOPIFY_STORE_DOMAIN && config.SHOPIFY_ADMIN_TOKEN);
  },
  get shopifyStorefront() {
    return Boolean(config.SHOPIFY_STORE_DOMAIN && config.SHOPIFY_STOREFRONT_TOKEN);
  },
};

export function requireClover(): void {
  if (!ready.clover) throw new Error("Missing CLOVER_MERCHANT_ID and/or CLOVER_REST_TOKEN in .env.local");
}
export function requireShopify(): void {
  if (!ready.shopify) throw new Error("Missing SHOPIFY_STORE_DOMAIN and/or SHOPIFY_ADMIN_TOKEN in .env.local");
}
export function requireCloverCharge(): void {
  if (!ready.cloverCharge) throw new Error("Missing CLOVER_ECOMM_PRIVATE_TOKEN and/or CLOVER_PAKMS_KEY in .env.local");
}
