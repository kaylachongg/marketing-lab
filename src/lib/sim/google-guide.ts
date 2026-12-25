import { GOOGLE_GUIDES, type AdIdea } from "@/content/google-guide";
import { uid } from "@/lib/format";
import { filled, LIMITS, matches, newGroup, type AdGroup, type GoogleDraft, type GoogleRun, type Keyword, type Strategy } from "./google";
import type { GoogleScenario, SearchTerm, TermKind } from "./google-data";

/** Conversions in a period before a cost or return target has enough to learn from. */
export const ENOUGH_CONVERSIONS = 15;

export const INTENT: Record<TermKind, { label: string; tone: "good" | "warn" | "bad" | "neutral" }> = {
  core: { label: "Ready to buy", tone: "good" },
  research: { label: "Just learning", tone: "warn" },
  competitor: { label: "Wants another brand", tone: "warn" },
  junk: { label: "Wrong intent", tone: "bad" },
};

const average = (list: number[]) => list.reduce((a, b) => a + b, 0) / (list.length || 1);
const themeTerms = (sc: GoogleScenario, theme: string) => sc.terms.filter((t) => t.theme === theme && t.kind === "core");
const typicalCpc = (terms: SearchTerm[]) => Number(average(terms.map((t) => t.cpc)).toFixed(1));

/** The need an ad group serves: from its keywords, then its landing page, then its name. */
export function themeOf(g: AdGroup, sc: GoogleScenario): string | null {
  const votes: Record<string, number> = {};
  for (const k of g.keywords) {
    const hit = sc.terms.find((t) => t.t === k.text) ?? sc.terms.find((t) => matches(k, t.t));
    if (hit) votes[hit.theme] = (votes[hit.theme] ?? 0) + 1;
  }
  const top = Object.entries(votes).sort((a, b) => b[1] - a[1])[0]?.[0];
  return top ?? sc.pages.find((p) => p.id === g.pageId)?.theme ?? sc.themes.find((t) => t.label.toLowerCase() === g.name.trim().toLowerCase())?.id ?? null;
}

export function budgetIdeas(sc: GoogleScenario) {
  const test = Math.ceil((ENOUGH_CONVERSIONS * sc.targetCpa) / 100) * 100;
  return [
    { id: "test", label: "Careful test", budget: test, why: `Pays for about ${Math.round(test / sc.targetCpa)} ${sc.conversion.toLowerCase()}s at your target cost. That's roughly the least you can learn from.` },
    { id: "start", label: "Suggested start", budget: sc.suggestedBudget, why: `Pays for about ${Math.round(sc.suggestedBudget / sc.targetCpa)} ${sc.conversion.toLowerCase()}s at your target cost, enough to compare ad groups.` },
  ];
}

export const suggestedKeywords = (sc: GoogleScenario, theme: string): Keyword[] => themeTerms(sc, theme).map((t) => ({ text: t.t, match: "phrase" }));

/** The ad group a suggestion belongs in, if you already made one. */
const groupFor = (groups: AdGroup[], sc: GoogleScenario, theme: string) => {
  const label = sc.themes.find((t) => t.id === theme)?.label.toLowerCase();
  return groups.find((g) => g.name.trim().toLowerCase() === label) ?? groups.find((g) => themeOf(g, sc) === theme);
};
const missingFrom = (g: AdGroup | undefined, sc: GoogleScenario, theme: string) => suggestedKeywords(sc, theme).filter((k) => !g?.keywords.some((x) => x.text === k.text));
export const themeAdded = (groups: AdGroup[], sc: GoogleScenario, theme: string) => {
  const g = groupFor(groups, sc, theme);
  return !!g && !missingFrom(g, sc, theme).length;
};

/** Adds the suggested keywords for a need, reusing your ad group for it when there is one. */
export function addTheme(groups: AdGroup[], sc: GoogleScenario, theme: string): AdGroup[] {
  const g = groupFor(groups, sc, theme);
  if (g) return groups.map((x) => (x.id === g.id ? { ...x, keywords: [...x.keywords, ...missingFrom(x, sc, theme)] } : x));
  const label = sc.themes.find((t) => t.id === theme)!.label;
  const page = sc.pages.find((p) => p.theme === theme)?.id ?? "home";
  return [...groups, { ...newGroup(uid(), label, page, typicalCpc(themeTerms(sc, theme))), keywords: suggestedKeywords(sc, theme) }];
}

export const hasNegative = (list: Keyword[], text: string) => list.some((n) => n.text === text && n.match === "broad");
export const addNegatives = (list: Keyword[], words: string[]): Keyword[] => [...list, ...words.filter((w) => !hasNegative(list, w)).map((text) => ({ text, match: "broad" as const }))];

export function adIdeas(sc: GoogleScenario, theme: string | null): { headlines: AdIdea[]; descriptions: string[] } {
  const guide = GOOGLE_GUIDES[sc.id];
  const own = theme ? guide.themes[theme] : undefined;
  return { headlines: [...(own?.headlines ?? []), ...guide.headlines], descriptions: [...(own?.descriptions ?? []), ...guide.descriptions] };
}

/** Puts new lines in the empty slots first, and never replaces what you wrote or goes over the limit. */
export function addLines(current: string[], lines: string[], limit: number): string[] {
  const out = [...current];
  for (const line of lines) {
    if (out.some((x) => x.trim().toLowerCase() === line.toLowerCase())) continue;
    const gap = out.findIndex((x) => !x.trim());
    if (gap >= 0) out[gap] = line;
    else if (out.length < limit) out.push(line);
  }
  return out;
}
export const canAdd = (current: string[], limit: number) => filled(current).length < limit;
export const applyAdIdeas = (g: AdGroup, sc: GoogleScenario): AdGroup => {
  const x = adIdeas(sc, themeOf(g, sc));
  return { ...g, headlines: addLines(g.headlines, x.headlines.map((h) => h.text), LIMITS.headlines), descriptions: addLines(g.descriptions, x.descriptions, LIMITS.descriptions) };
};

/** What a click is worth: the most you can pay and still reach the target CPA. */
export function clickMaths(sc: GoogleScenario) {
  const terms = sc.terms.filter((t) => t.kind === "core");
  const rate = sc.baseCvr * average(terms.map((t) => t.cvr));
  return { rate, affordable: sc.targetCpa * rate, typical: average(terms.map((t) => t.cpc)) };
}
export const groupCpc = (g: AdGroup, sc: GoogleScenario) => {
  const hit = sc.terms.filter((t) => t.kind === "core" && g.keywords.some((k) => matches(k, t.t)));
  return hit.length ? typicalCpc(hit) : null;
};

export interface BidIdea {
  strategy: Strategy;
  patch: Partial<GoogleDraft>;
  /** Shown beside the strategy name, such as “at RM98”. */
  target?: string;
  why: string;
}
/** Start by collecting conversions, then set a target close to what you actually achieved. */
export function bidIdea(sc: GoogleScenario, last?: GoogleRun): BidIdea {
  const byValue = sc.conversion === "Purchase";
  const t = last?.totals;
  if (!last?.tracked || !t || t.conversions < ENOUGH_CONVERSIONS) {
    const strategy = byValue ? "max_value" : "max_conversions";
    return {
      strategy, patch: { strategy, tracking: true },
      why: byValue
        ? "Your orders have different values, a desk being worth far more than a laptop stand, so tell Google to look for revenue. Leave the target until you have results."
        : `You have no history yet, so let Google look for ${sc.conversion.toLowerCase()}s within your budget. Leave the target until you have results.`,
    };
  }
  if (byValue) {
    const actual = t.value / t.cost;
    const targetRoas = Number(Math.max(0.1, Math.min(actual, 1 / sc.margin + 0.5)).toFixed(1));
    return { strategy: "target_roas", target: `at ${targetRoas}x`, patch: { strategy: "target_roas", targetRoas, tracking: true }, why: `Last period returned ${actual.toFixed(1)}x from ${t.conversions} purchases. Start at a level you've already reached, then raise it by 10 to 20% at a time.` };
  }
  const actual = t.cost / t.conversions;
  const targetCpa = Math.round(Math.max(actual, sc.targetCpa));
  return {
    strategy: "target_cpa", target: `at RM${targetCpa}`, patch: { strategy: "target_cpa", targetCpa, tracking: true },
    why: `Last period cost RM${actual.toFixed(0)} per ${sc.conversion.toLowerCase()} from ${t.conversions} conversions. ${actual > sc.targetCpa ? `Start there, then lower it by 10 to 20% at a time towards RM${sc.targetCpa}.` : `That beats your RM${sc.targetCpa} target, so setting the target there leaves room to grow.`}`,
  };
}

type SettingKey = "location" | "schedule" | "tracking" | "presenceOnly" | "searchPartners" | "displayNetwork";
export interface SettingIdea<K extends SettingKey = SettingKey> {
  key: K;
  value: GoogleDraft[K];
  label: string;
  why: string;
}
export function settingIdeas(sc: GoogleScenario): SettingIdea[] {
  const local = sc.id === "sejukair";
  return [
    { key: "location", value: local ? "klang" : "malaysia", label: local ? "Klang Valley only" : "All of Malaysia", why: local ? "Your technicians don't travel further, so clicks from elsewhere are wasted." : "You can serve customers anywhere in the country." },
    { key: "schedule", value: "all", label: "All day, every day", why: "Collect a month of data first. Cut hours only when the results show they don't work." },
    { key: "tracking", value: true, label: "Conversion tracking on", why: "Without it you can't tell which clicks became customers, and automated bidding has nothing to learn from." },
    { key: "presenceOnly", value: true, label: "People in my location only", why: "Skips people elsewhere who are only reading about Malaysia." },
    { key: "searchPartners", value: false, label: "Search partners off", why: "Keep the first test simple. Try it once Google Search is profitable." },
    { key: "displayNetwork", value: false, label: "Display Network off", why: "Banner ads reach people who aren't searching. They need their own campaign." },
  ];
}
export const settingsPatch = (sc: GoogleScenario) => Object.fromEntries(settingIdeas(sc).map((x) => [x.key, x.value])) as Partial<GoogleDraft>;
