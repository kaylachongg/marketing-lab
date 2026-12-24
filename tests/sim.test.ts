import { describe, expect, it } from "vitest";
import { adStrength, adviseGoogle, blocks, matches, newGoogleDraft, reviewGoogle, simulateGoogle } from "@/lib/sim/google";
import { GOOGLE_SCENARIOS } from "@/lib/sim/google-data";
import { audienceSize, getMetaScenario, META_SCENARIOS, newAd, newAdSet, newMetaDraft, reviewMeta, simulateMeta, type MetaDraft } from "@/lib/sim/meta";
import { spread } from "@/lib/sim/random";
import { goodDraft, naiveDraft } from "./fixtures";

const cpa = (m: { cost?: number; spend?: number; conversions?: number; results?: number }) => (m.cost ?? m.spend ?? 0) / Math.max(1, m.conversions ?? m.results ?? 0);

describe("keyword matching", () => {
  it("exact covers close variants but not extra meaning", () => {
    expect(matches({ text: "e-invoicing software malaysia", match: "exact" }, "e-invoice software malaysia")).toBe(1);
    expect(matches({ text: "payroll software", match: "exact" }, "payroll software malaysia")).toBe(0);
  });
  it("phrase needs the whole meaning, broad only needs a meaningful overlap", () => {
    expect(matches({ text: "payroll software", match: "phrase" }, "best payroll software malaysia")).toBeGreaterThan(0);
    expect(matches({ text: "payroll software", match: "phrase" }, "payroll executive salary malaysia")).toBe(0);
    expect(matches({ text: "payroll software", match: "broad" }, "payroll executive salary malaysia")).toBeGreaterThan(0);
    expect(matches({ text: "payroll software malaysia", match: "broad" }, "aircon service malaysia")).toBe(0);
  });
  it("negatives are literal: no plurals", () => {
    expect(blocks({ text: "job", match: "broad" }, "accounting jobs kl")).toBe(false);
    expect(blocks({ text: "jobs", match: "broad" }, "accounting jobs kl")).toBe(true);
    expect(blocks({ text: "salary malaysia", match: "phrase" }, "payroll salary malaysia")).toBe(true);
    expect(blocks({ text: "payroll", match: "exact" }, "payroll software")).toBe(false);
  });
});

describe("Google simulator", () => {
  it.each(GOOGLE_SCENARIOS.map((s) => s.id))("%s: a careful campaign beats a careless one", (id) => {
    const good = simulateGoogle(goodDraft(id));
    const naive = simulateGoogle(naiveDraft(id));
    expect(cpa(good.totals)).toBeLessThan(cpa(naive.totals) / 2);
    expect(good.totals.clicks / good.totals.impressions).toBeGreaterThan(naive.totals.clicks / naive.totals.impressions);
  });
  it.each(GOOGLE_SCENARIOS.map((s) => s.id))("%s: totals are consistent and never exceed budget", (id) => {
    for (const strategy of ["manual_cpc", "max_clicks", "max_conversions", "target_cpa", "max_value", "target_roas"] as const) {
      const d = { ...goodDraft(id), strategy, budget: 1500 };
      const run = simulateGoogle(d);
      expect(run.totals.cost).toBeLessThanOrEqual(d.budget + 0.01);
      expect(run.rows.reduce((t, r) => t + r.clicks, 0)).toBe(run.totals.clicks);
      expect(run.daily.reduce((t, r) => t + r.clicks, 0)).toBe(run.totals.clicks);
      expect(run.daily.reduce((t, r) => t + r.conversions, 0)).toBe(run.totals.conversions);
      expect(run.totals.conversions).toBeLessThanOrEqual(run.totals.clicks);
      expect(run.impressionShare + run.lostToBudget + run.lostToRank).toBeCloseTo(1, 5);
    }
  });
  it("gives the same result for the same inputs", () => {
    expect(simulateGoogle(goodDraft("kasa")).totals).toEqual(simulateGoogle(goodDraft("kasa")).totals);
  });
  it("negatives remove the blocked search and following the advice lowers CPA", () => {
    const d = { ...naiveDraft("bukupro"), displayNetwork: false, searchPartners: false };
    const run = simulateGoogle(d);
    const advice = adviseGoogle(d, run).find((a) => a.id === "negatives");
    expect(advice?.negatives?.length).toBeGreaterThan(0);
    const fixed = simulateGoogle({ ...d, negatives: advice!.negatives! });
    expect(fixed.rows.some((r) => r.term.includes(advice!.negatives![0].text))).toBe(false);
    expect(cpa(fixed.totals)).toBeLessThan(cpa(run.totals));
  });
  it("an unrealistic target CPA chokes delivery", () => {
    const d = { ...goodDraft("bukupro"), strategy: "target_cpa" as const };
    expect(simulateGoogle({ ...d, targetCpa: 15 }).totals.clicks).toBeLessThan(simulateGoogle({ ...d, targetCpa: 105 }).totals.clicks / 4);
  });
  it("reports no conversions when tracking is off", () => {
    expect(simulateGoogle({ ...goodDraft("bukupro"), tracking: false }).totals.conversions).toBe(0);
  });
  it("blocks launch for an empty draft and copes with keywords that match nothing", () => {
    expect(reviewGoogle(newGoogleDraft("bukupro")).some((c) => c.level === "error")).toBe(true);
    expect(reviewGoogle(goodDraft("bukupro")).filter((c) => c.level === "error")).toEqual([]);
    const d = goodDraft("bukupro");
    d.groups = [{ ...d.groups[0], keywords: [{ text: "zebra crossing", match: "exact" }] }];
    expect(simulateGoogle(d).totals).toEqual({ impressions: 0, clicks: 0, cost: 0, conversions: 0, value: 0 });
  });
  it("ad strength rewards variety", () => {
    const g = goodDraft("bukupro").groups[0];
    expect(adStrength(g).score).toBeGreaterThan(adStrength({ ...g, headlines: ["Best Service", "Best Service", "Best Service"], descriptions: ["a", "b"] }).score);
    expect(adStrength({ ...g, headlines: ["One"] }).label).toBe("Incomplete");
  });
});

function meta(id: string): MetaDraft {
  const s = getMetaScenario(id);
  const ads = (["demo", "proof", "problem"] as const).map((angle, i) => ({ ...newAd(angle, i), angle, format: "reel" as const, primary: "Tired of the same problem every day? See how 2,400 customers fixed it.", headline: "From RM49" }));
  return { ...newMetaDraft(id), excluded: ["audience_network"], adSets: [{ ...newAdSet("a", 1, s), type: "lookalike", ageMin: s.idealAge[0], ageMax: s.idealAge[1], gender: s.women > 0.7 ? "women" : "all", excludeCustomers: true, ads }] };
}

describe("Meta simulator", () => {
  it.each(META_SCENARIOS.map((s) => s.id))("%s: relevant creative and audiences beat vague ones", (id) => {
    const s = getMetaScenario(id);
    const naive = { ...newMetaDraft(id), adSets: [1, 2, 3].map((n) => ({ ...newAdSet(`s${n}`, n, s), type: "interests" as const, interests: [s.interests[3].id], ads: [{ ...newAd(`x${n}`, n), angle: "brand" as const, primary: "We are the best brand." }] })) };
    expect(cpa(simulateMeta(meta(id)).totals)).toBeLessThan(cpa(simulateMeta(naive).totals) / 2);
  });
  it("breakdowns add up to the budget and the totals", () => {
    const d = meta("lumi");
    const run = simulateMeta(d);
    expect(run.totals.spend).toBeCloseTo(d.budget, 2);
    expect(run.placements.reduce((t, p) => t + p.spend, 0)).toBeCloseTo(d.budget, 2);
    expect(run.ads.reduce((t, a) => t + a.results, 0)).toBe(run.totals.results);
    expect(run.placements.reduce((t, a) => t + a.results, 0)).toBe(run.totals.results);
    expect(run.daily.reduce((t, a) => t + a.results, 0)).toBe(run.totals.results);
    expect(run.placements.some((p) => p.id === "audience_network")).toBe(false);
  });
  it("small audiences saturate", () => {
    const d = meta("lumi");
    const small = simulateMeta({ ...d, adSets: [{ ...d.adSets[0], type: "custom" }] });
    expect(small.totals.frequency).toBeGreaterThan(simulateMeta(d).totals.frequency * 3);
    expect(audienceSize({ ...d.adSets[0], type: "custom" }, getMetaScenario("lumi"))).toBe(1900);
  });
  it("Traffic buys cheaper clicks and reports clicks as results", () => {
    const d = meta("lumi");
    const sales = simulateMeta(d);
    const traffic = simulateMeta({ ...d, objective: "traffic" });
    expect(traffic.totals.spend / traffic.totals.clicks).toBeLessThan(sales.totals.spend / sales.totals.clicks);
    expect(traffic.totals.results).toBe(traffic.totals.clicks);
    expect(traffic.totals.value).toBe(0);
  });
  it("review blocks an incomplete draft and passes a complete one", () => {
    expect(reviewMeta(newMetaDraft("lumi")).some((c) => c.level === "error")).toBe(true);
    expect(reviewMeta(meta("lumi")).filter((c) => c.level === "error")).toEqual([]);
  });
});

it("spread keeps the total", () => {
  expect(spread(17, [1, 2, 3, 0.5]).reduce((a, b) => a + b, 0)).toBe(17);
});
