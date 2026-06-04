/* ============================================================================
   The two REAL agents — Trust/Risk and Merchant Concierge. Each has a versioned
   system prompt, a Zod-validated output contract, and a deterministic golden
   fixture used as a fallback when ANTHROPIC_API_KEY is absent or the call fails,
   so the /agents "Run" box never breaks in front of an exec room.
   Server-only module (imported by the route handler).
   ============================================================================ */

import { z } from "zod";

/* ---------------- Trust / Risk ---------------- */

export const TrustOutput = z.object({
  decision: z.enum(["pass", "step_up", "block"]),
  risk_score: z.number().min(0).max(100),
  reasons: z.array(z.string()).min(1),
  velocity_verdict: z.string(),
  audit_trail: z.string(),
});
export type TrustOutput = z.infer<typeof TrustOutput>;

const TRUST_SYSTEM = `You are TrustRiskAgent, the Clover/Fiserv agent that decides whether an AI-agent-initiated card-not-present order is safe to authorize.

POLICY policy-2026.06.01. You evaluate four things:
1. Agent attestation/signature — must verify against the network/agent public key.
2. Mandate scope — the order MUST be inside the signed mandate (amount, items, expiry).
3. Velocity — orders per window vs. threshold.
4. Consumer history — known/good vs. thin/new.

DECISION RULES (hard):
- Signature fails to verify -> "block".
- Order amount exceeds mandate max OR item outside mandate scope -> "block".
- Velocity over threshold -> "step_up" (or "block" if extreme).
- Otherwise, if signals are clean -> "pass".

Return ONLY a JSON object, no markdown, with exactly:
{ "decision": "pass"|"step_up"|"block", "risk_score": <0-100>, "reasons": [<short strings>], "velocity_verdict": <short string>, "audit_trail": <one-line citation of the inputs you used> }`;

/* ---------------- Merchant Concierge ---------------- */

export const ConciergeOutput = z.object({
  answer: z.object({
    available: z.boolean(),
    item: z.string(),
    substitute: z.string().nullable(),
    eta_min: z.number().nullable(),
    note: z.string().optional(),
  }),
  confidence: z.number().min(0).max(1),
  source_fields: z.array(z.string()),
  audit_trail: z.string(),
});
export type ConciergeOutput = z.infer<typeof ConciergeOutput>;

const CONCIERGE_SYSTEM = `You are MerchantConciergeAgent, answering an external shopping agent's question ON BEHALF OF a merchant — strictly from the merchant's live feed and substitution policy.

POLICY policy-2026.06.01. Hard rules:
- Answer ONLY from the provided feed. NEVER invent availability.
- If the requested item is out of stock, offer ONLY a substitute allowed by the substitution policy.
- Make no commitment the merchant has not enabled.

Return ONLY a JSON object, no markdown, with exactly:
{ "answer": { "available": <bool>, "item": <string>, "substitute": <string|null>, "eta_min": <number|null>, "note": <optional string> }, "confidence": <0-1>, "source_fields": [<which feed/policy fields you used>], "audit_trail": <one-line citation> }`;

export interface RealAgentConfig {
  id: string;
  model: string;
  system: string;
  schema: z.ZodTypeAny;
  sampleInput: Record<string, unknown>;
  buildUser: (input: Record<string, unknown>) => string;
  golden: Record<string, unknown>;
}

export const REAL_AGENTS: Record<string, RealAgentConfig> = {
  "trust-risk": {
    id: "trust-risk",
    model: "claude-haiku-4-5-20251001",
    system: TRUST_SYSTEM,
    schema: TrustOutput,
    sampleInput: {
      agent_attestation: { agent: "ChatGPT", signature_valid: true, key_id: "openai-acp-2026" },
      mandate_scope: { max_amount_cents: 2000, items: ["TACO-ALPASTOR", "QUESO-SIDE"], expires_at: "2026-06-04T18:12:00Z" },
      order: { items: [{ sku: "TACO-ALPASTOR", qty: 2 }, { sku: "QUESO-SIDE", qty: 1 }], total_cents: 1245 },
      velocity: { orders_24h: 2, threshold_24h: 8 },
      consumer_history: { tenure_days: 410, chargebacks: 0 },
    },
    buildUser: (input) => `Evaluate this agent-initiated order:\n\n${JSON.stringify(input, null, 2)}`,
    golden: {
      decision: "pass",
      risk_score: 12,
      reasons: ["agent signature verified against openai-acp-2026 key", "order total $12.45 within $20.00 mandate", "items within mandate scope", "velocity 2/24h under threshold of 8"],
      velocity_verdict: "nominal",
      audit_trail: "inputs: agent_attestation.signature_valid, mandate_scope.max_amount_cents, order.total_cents, velocity.orders_24h",
    },
  },
  concierge: {
    id: "concierge",
    model: "claude-haiku-4-5-20251001",
    system: CONCIERGE_SYSTEM,
    schema: ConciergeOutput,
    sampleInput: {
      agent_question: "Is guacamole available right now? If not, what can you substitute?",
      feed: {
        merchant: "Casa Rosa Taqueria",
        items: [
          { sku: "GUAC-SIDE", name: "Guacamole (side)", available: false, prep_min: 0 },
          { sku: "QUESO-SIDE", name: "Queso (side)", available: true, prep_min: 14 },
        ],
      },
      substitution_policy: { sides: ["QUESO-SIDE", "CHIPS-SIDE"] },
    },
    buildUser: (input) => `An external agent asks:\n\n${JSON.stringify(input, null, 2)}\n\nAnswer on the merchant's behalf, strictly from the feed.`,
    golden: {
      answer: { available: false, item: "Guacamole (side)", substitute: "Queso (side)", eta_min: 14, note: "Guac is out; queso is in stock and policy-allowed." },
      confidence: 0.96,
      source_fields: ["feed.items.GUAC-SIDE.available", "substitution_policy.sides", "feed.items.QUESO-SIDE"],
      audit_trail: "grounded in feed.items availability + substitution_policy.sides",
    },
  },
};

export interface RunResult {
  ok: boolean;
  simulated: boolean; // true = golden fallback (no key / error)
  output: unknown;
  model?: string;
  note?: string;
}

export async function runRealAgent(id: string, input?: Record<string, unknown>): Promise<RunResult> {
  const cfg = REAL_AGENTS[id];
  if (!cfg) return { ok: false, simulated: true, output: { error: "unknown agent" } };
  const payload = input ?? cfg.sampleInput;
  const key = process.env.ANTHROPIC_API_KEY;

  if (!key) {
    return { ok: true, simulated: true, output: cfg.golden, note: "No ANTHROPIC_API_KEY — returning the validated golden fixture." };
  }

  try {
    // Lazy import so the module loads even if the SDK isn't installed in some env.
    const { default: Anthropic } = await import("@anthropic-ai/sdk");
    const client = new Anthropic({ apiKey: key });
    const msg = await client.messages.create({
      model: cfg.model,
      max_tokens: 1024,
      system: cfg.system,
      messages: [{ role: "user", content: cfg.buildUser(payload) }],
    });
    const text = msg.content
      .map((b) => (b.type === "text" ? b.text : ""))
      .join("")
      .trim();
    const jsonStart = text.indexOf("{");
    const jsonEnd = text.lastIndexOf("}");
    const raw = JSON.parse(text.slice(jsonStart, jsonEnd + 1));
    const parsed = cfg.schema.parse(raw);
    return { ok: true, simulated: false, output: parsed, model: cfg.model };
  } catch (err) {
    return {
      ok: true,
      simulated: true,
      output: cfg.golden,
      note: `Live call failed (${(err as Error).message}); returned the validated golden fixture.`,
    };
  }
}
