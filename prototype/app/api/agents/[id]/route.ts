import { NextRequest, NextResponse } from "next/server";
import { runRealAgent, REAL_AGENTS } from "@/lib/realAgents";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  if (!REAL_AGENTS[id]) {
    return NextResponse.json({ ok: false, error: "unknown agent" }, { status: 404 });
  }
  let input: Record<string, unknown> | undefined;
  try {
    const body = await req.json().catch(() => ({}));
    input = body?.input;
  } catch {
    input = undefined;
  }
  const result = await runRealAgent(id, input);
  return NextResponse.json(result);
}

export async function GET(_req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const cfg = REAL_AGENTS[id];
  if (!cfg) return NextResponse.json({ ok: false, error: "unknown agent" }, { status: 404 });
  return NextResponse.json({ ok: true, id, model: cfg.model, sampleInput: cfg.sampleInput });
}
