/* ============================================================================
   CNP growth model — illustrative, conservative, fully auditable.
   Incremental CNP GMV = orderable merchants × attach% × orders/merchant/mo
                         × AOV × 12.  Revenue = acceptance economics on the
   incremental CNP GMV + a Phase-2 agentic VAS take-rate.
   Every input is a slider. Figures are DIRECTIONAL, not a forecast; the
   orderable base / AOV / CNP share must be replaced with Clover internals.
   ============================================================================ */

export interface ModelParams {
  orderableMerchants: number; // the agent-orderable subset of the base
  attachY3: number; // share of orderable base live & receiving agent orders by Yr3 (0–1)
  ordersPerMoY3: number; // incremental agent orders / live merchant / mo by Yr3
  aov: number; // average order value, dollars
  acceptanceBps: number; // net acceptance economics Fiserv retains, bps of CNP GMV
  takeRateBps: number; // Phase-2 agentic VAS take-rate, bps (0 in MVP)
}

export const PRESETS: Record<string, ModelParams> = {
  conservative: { orderableMerchants: 350_000, attachY3: 0.12, ordersPerMoY3: 28, aov: 22, acceptanceBps: 35, takeRateBps: 0 },
  base: { orderableMerchants: 450_000, attachY3: 0.2, ordersPerMoY3: 40, aov: 25, acceptanceBps: 40, takeRateBps: 50 },
  aggressive: { orderableMerchants: 550_000, attachY3: 0.3, ordersPerMoY3: 55, aov: 28, acceptanceBps: 45, takeRateBps: 90 },
};

export const DEFAULTS = PRESETS.base;

// Ramp shape: attach and frequency build over three years toward the Yr3 endpoints.
const ATTACH_RAMP = [0.1, 0.4, 1.0]; // fraction of Yr3 attach reached each year
const FREQ_RAMP = [0.2, 0.5, 1.0]; // fraction of Yr3 orders/mo each year
const NETNEW_SPLIT = [0.6, 0.55, 0.5]; // share of GMV that is net-new (rest is channel-shift)

export interface YearResult {
  year: number;
  liveMerchants: number;
  ordersPerMo: number;
  annualOrders: number;
  gmv: number; // incremental CNP GMV, dollars
  netNewGmv: number;
  shiftGmv: number;
  revenue: number; // acceptance + take-rate, dollars
}

export interface ModelResult {
  years: YearResult[];
  y3: YearResult;
  totalGmv3yr: number;
}

export function runModel(p: ModelParams): ModelResult {
  const years: YearResult[] = [1, 2, 3].map((year, i) => {
    const attach = p.attachY3 * ATTACH_RAMP[i];
    const ordersPerMo = p.ordersPerMoY3 * FREQ_RAMP[i];
    const liveMerchants = Math.round(p.orderableMerchants * attach);
    const annualOrders = Math.round(liveMerchants * ordersPerMo * 12);
    const gmv = annualOrders * p.aov;
    const netNewGmv = gmv * NETNEW_SPLIT[i];
    const shiftGmv = gmv - netNewGmv;
    // Channel-shift only earns the CNP-vs-CP delta, so we count it at half weight
    // for acceptance economics — the honest, non-cannibalizing read.
    const economicGmv = netNewGmv + shiftGmv * 0.5;
    const acceptance = economicGmv * (p.acceptanceBps / 10_000);
    const take = gmv * (p.takeRateBps / 10_000);
    return { year, liveMerchants, ordersPerMo: Math.round(ordersPerMo), annualOrders, gmv, netNewGmv, shiftGmv, revenue: acceptance + take };
  });
  return { years, y3: years[2], totalGmv3yr: years.reduce((a, y) => a + y.gmv, 0) };
}

export const SLIDERS: {
  key: keyof ModelParams;
  label: string;
  min: number;
  max: number;
  step: number;
  fmt: (v: number) => string;
  flag?: boolean;
}[] = [
  { key: "orderableMerchants", label: "Agent-orderable merchants", min: 100_000, max: 700_000, step: 25_000, fmt: (v) => `${(v / 1000).toFixed(0)}K`, flag: true },
  { key: "attachY3", label: "Year-3 attach rate", min: 0.02, max: 0.4, step: 0.01, fmt: (v) => `${(v * 100).toFixed(0)}%` },
  { key: "ordersPerMoY3", label: "Year-3 agent orders / merchant / mo", min: 4, max: 80, step: 2, fmt: (v) => `${v}` },
  { key: "aov", label: "Average order value", min: 8, max: 60, step: 1, fmt: (v) => `$${v}`, flag: true },
  { key: "acceptanceBps", label: "Net acceptance economics", min: 10, max: 80, step: 5, fmt: (v) => `${v} bps` },
  { key: "takeRateBps", label: "Phase-2 agentic VAS take-rate", min: 0, max: 150, step: 10, fmt: (v) => `${v} bps` },
];

export function fmtMoney(v: number): string {
  if (v >= 1e9) return `$${(v / 1e9).toFixed(2)}B`;
  if (v >= 1e6) return `$${(v / 1e6).toFixed(0)}M`;
  if (v >= 1e3) return `$${(v / 1e3).toFixed(0)}K`;
  return `$${v.toFixed(0)}`;
}

export function fmtNum(v: number): string {
  if (v >= 1e6) return `${(v / 1e6).toFixed(1)}M`;
  if (v >= 1e3) return `${(v / 1e3).toFixed(0)}K`;
  return `${v}`;
}
