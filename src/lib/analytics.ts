import type { CampaignRow } from "@/content/datasets";

export type Dim = "channel" | "campaign" | "month";
export type MetricId = "cost" | "revenue" | "conversions" | "clicks" | "ctr" | "cpc" | "cvr" | "cpa" | "roas";
export type Totals = Pick<CampaignRow, "impressions" | "clicks" | "cost" | "conversions" | "revenue">;

const div = (a: number, b: number) => (b > 0 ? a / b : null);
export const METRIC_FN: Record<MetricId, (t: Totals) => number | null> = {
  cost: (t) => t.cost, revenue: (t) => t.revenue, conversions: (t) => t.conversions, clicks: (t) => t.clicks,
  ctr: (t) => div(t.clicks, t.impressions), cpc: (t) => div(t.cost, t.clicks), cvr: (t) => div(t.conversions, t.clicks), cpa: (t) => div(t.cost, t.conversions), roas: (t) => div(t.revenue, t.cost),
};
export const addUp = (rows: Totals[]): Totals => rows.reduce<Totals>((a, b) => ({ impressions: a.impressions + b.impressions, clicks: a.clicks + b.clicks, cost: a.cost + b.cost, conversions: a.conversions + b.conversions, revenue: a.revenue + b.revenue }), { impressions: 0, clicks: 0, cost: 0, conversions: 0, revenue: 0 });
export function groupBy(rows: CampaignRow[], dim: Dim): ({ name: string } & Totals)[] {
  const names = [...new Set(rows.map((r) => r[dim]))];
  return names.map((name) => ({ name, ...addUp(rows.filter((r) => r[dim] === name)) }));
}

// ---------- Attribution ----------
export type Model = "last" | "first" | "linear" | "decay" | "position";
export const MODELS: Record<Model, { label: string; text: string; ga4: boolean }> = {
  last: { label: "Last click", text: "All credit goes to the final touch.", ga4: true },
  first: { label: "First click", text: "All credit goes to the introduction.", ga4: false },
  linear: { label: "Linear", text: "Every touch gets an equal share.", ga4: false },
  decay: { label: "Time decay", text: "Later touches get more. Here, each step back is worth half as much.", ga4: false },
  position: { label: "Position-based", text: "40% first, 40% last, 20% shared by the middle.", ga4: false },
};
export function weights(n: number, m: Model): number[] {
  if (n === 1) return [1];
  if (m === "last") return Array.from({ length: n }, (_, i) => (i === n - 1 ? 1 : 0));
  if (m === "first") return Array.from({ length: n }, (_, i) => (i === 0 ? 1 : 0));
  if (m === "linear") return Array<number>(n).fill(1 / n);
  if (m === "decay") {
    const raw = Array.from({ length: n }, (_, i) => 0.5 ** (n - 1 - i));
    const s = raw.reduce((a, b) => a + b, 0);
    return raw.map((w) => w / s);
  }
  if (n === 2) return [0.5, 0.5];
  return Array.from({ length: n }, (_, i) => (i === 0 || i === n - 1 ? 0.4 : 0.2 / (n - 2)));
}
export function attribute(paths: { path: string[]; customers: number; value: number }[], m: Model): Record<string, number> {
  const out: Record<string, number> = {};
  for (const p of paths) weights(p.path.length, m).forEach((w, i) => (out[p.path[i]] = (out[p.path[i]] ?? 0) + w * p.customers * p.value));
  return out;
}

// ---------- A/B tests ----------
/** Standard normal CDF (Abramowitz & Stegun 7.1.26, error below 1.5e-7). */
export function cdf(z: number): number {
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * x);
  const erf = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
  return z >= 0 ? (1 + erf) / 2 : (1 - erf) / 2;
}
/** Visitors needed per version: two-sided 95% confidence, 80% power. */
export function sampleSize(base: number, lift: number): number {
  const p2 = base * (1 + lift);
  const p = (base + p2) / 2;
  const top = 1.959964 * Math.sqrt(2 * p * (1 - p)) + 0.841621 * Math.sqrt(base * (1 - base) + p2 * (1 - p2));
  return Math.ceil((top / (p2 - base)) ** 2);
}
export function abTest(nA: number, cA: number, nB: number, cB: number) {
  const a = cA / nA, b = cB / nB;
  const pooled = (cA + cB) / (nA + nB);
  const se0 = Math.sqrt(pooled * (1 - pooled) * (1 / nA + 1 / nB));
  const z = se0 ? (b - a) / se0 : 0;
  const se = Math.sqrt((a * (1 - a)) / nA + (b * (1 - b)) / nB);
  // Sample ratio mismatch: is the split further from 50/50 than chance allows?
  const srm = Math.abs(nA - nB) / Math.sqrt(nA + nB);
  return { a, b, lift: a ? b / a - 1 : null, p: 2 * (1 - cdf(Math.abs(z))), low: b - a - 1.959964 * se, high: b - a + 1.959964 * se, badSplit: 2 * (1 - cdf(srm)) < 0.001 };
}

// ---------- UTM ----------
const MEDIUMS = ["email", "cpc", "ppc", "paid_social", "organic_social", "social", "display", "referral", "affiliate", "sms", "video"];
export function utmProblems(v: { url: string; source: string; medium: string; campaign: string; content: string; term: string }): string[] {
  const out: string[] = [];
  let u: URL | null = null;
  try {
    u = new URL(v.url);
  } catch {
    out.push("Enter a full URL, starting with https://");
  }
  if (u && !/^https?:$/.test(u.protocol)) out.push("The URL should start with https://");
  if (u && [...u.searchParams.keys()].some((k) => k.startsWith("utm_"))) out.push("This URL already has UTM tags. They'll be replaced.");
  for (const [k, label] of [["source", "Source"], ["medium", "Medium"], ["campaign", "Campaign"]] as const) if (!v[k].trim()) out.push(`${label} is required.`);
  for (const k of ["source", "medium", "campaign", "content", "term"] as const) {
    if (v[k] !== v[k].toLowerCase()) out.push(`Use lowercase for ${k}. GA4 treats “${v[k]}” and “${v[k].toLowerCase()}” as different.`);
    if (/\s/.test(v[k].trim())) out.push(`Replace spaces in ${k} with underscores.`);
  }
  if (v.medium.trim() && !MEDIUMS.includes(v.medium.trim().toLowerCase())) out.push(`“${v.medium}” isn't a common medium, so GA4 may report it as Unassigned. Try ${MEDIUMS.slice(0, 5).join(", ")}.`);
  return out;
}
export function buildUtm(v: { url: string; source: string; medium: string; campaign: string; content: string; term: string }): string | null {
  try {
    const u = new URL(v.url);
    if (!/^https?:$/.test(u.protocol) || !v.source.trim() || !v.medium.trim() || !v.campaign.trim()) return null;
    for (const k of ["source", "medium", "campaign", "content", "term"] as const) {
      u.searchParams.delete(`utm_${k}`);
      if (v[k].trim()) u.searchParams.set(`utm_${k}`, v[k].trim());
    }
    return u.toString();
  } catch {
    return null;
  }
}
