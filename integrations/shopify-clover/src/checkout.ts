import { clover } from "./clover.js";

/** Clover sandbox test cards (docs.clover.com/dev/docs/test-card-numbers). */
export const TEST_CARDS = {
  visaApprove: { number: "4242424242424242", exp_month: "12", exp_year: "2034", cvv: "123" },
  visaDecline: { number: "4264281511117771", exp_month: "12", exp_year: "2034", cvv: "123" },
};

/**
 * Run a REAL Clover sandbox charge: tokenize a test card → POST /v1/charges.
 * Sandbox "magic amounts": under $100 approves; $45.67 → "No Host Response";
 * over $100 → last 3 digits of the amount become the returned error code.
 */
export async function runCheckout(amountCents = 1299, card = TEST_CARDS.visaApprove): Promise<void> {
  console.log(`\nTokenizing test card •••• ${card.number.slice(-4)} via Clover sandbox…`);
  const token = await clover.createCardToken(card);
  console.log(`  → token ${token}`);

  console.log(`Charging $${(amountCents / 100).toFixed(2)} via /v1/charges …`);
  const charge = await clover.createCharge({ amountCents, source: token, description: "Clover⇄Shopify connector test order" });

  console.log("\n── Clover charge result ──────────────────────────────");
  console.log(`  id:        ${charge.id}`);
  console.log(`  status:    ${charge.status}${charge.paid ? " (paid)" : ""}`);
  console.log(`  amount:    $${(charge.amount / 100).toFixed(2)} ${charge.currency?.toUpperCase?.() ?? ""}`);
  if (charge.auth_code) console.log(`  auth_code: ${charge.auth_code}`);
  console.log("──────────────────────────────────────────────────────");
  console.log("This is a real charge in your Clover sandbox — visible in the sandbox dashboard. No real money moved.");
}
