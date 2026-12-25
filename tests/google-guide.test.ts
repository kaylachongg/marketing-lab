import { describe, expect, it } from "vitest";
import { GOOGLE_GUIDES } from "@/content/google-guide";
import { adStrength, blocks, LIMITS, newGoogleDraft, reviewGoogle, simulateGoogle, type GoogleDraft } from "@/lib/sim/google";
import { getGoogleScenario, GOOGLE_SCENARIOS } from "@/lib/sim/google-data";
import { addLines, addNegatives, addTheme, applyAdIdeas, bidIdea, budgetIdeas, settingsPatch, themeAdded, themeOf } from "@/lib/sim/google-guide";

/** What you get by accepting every suggestion. */
function guided(id: string, budget?: number): GoogleDraft {
  const sc = getGoogleScenario(id);
  const groups = sc.themes.reduce((g, t) => addTheme(g, sc, t.id), newGoogleDraft(id).groups).map((g) => applyAdIdeas(g, sc));
  return { ...newGoogleDraft(id), budget: budget ?? sc.suggestedBudget, groups, negatives: addNegatives([], GOOGLE_GUIDES[id].negatives.flatMap((n) => n.words)), ...bidIdea(sc).patch, ...settingsPatch(sc) };
}

describe.each(GOOGLE_SCENARIOS)("Google guide: $name", (sc) => {
  const guide = GOOGLE_GUIDES[sc.id];

  it("covers every theme with lines that fit Google's limits", () => {
    expect(Object.keys(guide.themes).sort()).toEqual(sc.themes.map((t) => t.id).sort());
    const all = [guide, ...Object.values(guide.themes)];
    expect(all.flatMap((x) => x.headlines).filter((h) => h.text.length > LIMITS.headline)).toEqual([]);
    expect(all.flatMap((x) => x.descriptions).filter((d) => d.length > LIMITS.description)).toEqual([]);
  });
  it("suggests negatives that block every wrong-intent search and no buying search", () => {
    const list = addNegatives([], guide.negatives.flatMap((n) => n.words));
    const blocked = (t: string) => list.some((n) => blocks(n, t));
    expect(sc.terms.filter((t) => t.kind === "junk" && !blocked(t.t))).toEqual([]);
    expect(sc.terms.filter((t) => t.kind === "core" && blocked(t.t))).toEqual([]);
  });
  it("gives a campaign that passes review and meets the target, at either budget", () => {
    for (const { budget } of budgetIdeas(sc)) {
      const d = guided(sc.id, budget);
      expect(reviewGoogle(d)).toEqual([]);
      expect(d.groups.map((g) => adStrength(g).label).filter((x) => x !== "Excellent" && x !== "Good")).toEqual([]);
      const { totals } = simulateGoogle(d);
      expect(totals.cost / totals.conversions).toBeLessThanOrEqual(sc.targetCpa);
    }
  });
});

describe("Google guide helpers", () => {
  const sc = getGoogleScenario("bukupro");
  it("reuses your ad group for a need and keeps what you already added", () => {
    const [g] = addTheme([], sc, "payroll");
    const mine = [{ ...g, name: "My payroll group", keywords: g.keywords.slice(0, 1) }];
    const next = addTheme(mine, sc, "payroll");
    expect(next).toHaveLength(1);
    expect(next[0].name).toBe("My payroll group");
    expect(themeAdded(next, sc, "payroll")).toBe(true);
    expect(addTheme(next, sc, "payroll")).toEqual(next);
    expect(themeOf(next[0], sc)).toBe("payroll");
  });
  it("fills empty lines first, never overwrites and stops at the limit", () => {
    expect(addLines(["Mine", ""], ["mine", "A", "B", "C"], 3)).toEqual(["Mine", "A", "B"]);
  });
  it("moves to a target only once there are enough conversions, near the real result", () => {
    const run = simulateGoogle(guided("bukupro"));
    const at = (cost: number, conversions: number, tracked = true) => bidIdea(sc, { ...run, tracked, totals: { ...run.totals, cost, conversions } });
    expect(bidIdea(sc).strategy).toBe("max_conversions");
    expect(at(1000, 5).strategy).toBe("max_conversions");
    expect(at(4000, 20, false).strategy).toBe("max_conversions");
    expect(at(4000, 20).patch).toMatchObject({ strategy: "target_cpa", targetCpa: 200 });
    expect(at(1600, 20).patch).toMatchObject({ strategy: "target_cpa", targetCpa: 105 });
  });
});
