import { getGoogleScenario, type GoogleScenario, type SearchTerm } from "./google-data";
import { normal, poisson, rng, roundRandom, spread } from "./random";

export type MatchType = "exact" | "phrase" | "broad";
export type Strategy = "manual_cpc" | "max_clicks" | "max_conversions" | "target_cpa" | "max_value" | "target_roas";
export type GoogleObjective = "sales" | "leads" | "traffic";

export const OBJECTIVES: Record<GoogleObjective, { label: string; text: string }> = {
  leads: { label: "Leads", text: "Get people to enquire, book or request a demo." },
  sales: { label: "Sales", text: "Get purchases or revenue." },
  traffic: { label: "Website traffic", text: "Get relevant visits. Not optimised for results." },
};

export const STRATEGIES: Record<Strategy, { label: string; text: string; needsTracking: boolean }> = {
  manual_cpc: { label: "Manual CPC", text: "You set the maximum bid for each ad group.", needsTracking: false },
  max_clicks: { label: "Maximise clicks", text: "Gets as many clicks as the budget allows, whatever their quality.", needsTracking: false },
  max_conversions: { label: "Maximise conversions", text: "Spends the budget to get the most conversions.", needsTracking: true },
  target_cpa: { label: "Target CPA", text: "Bids to keep the average cost per conversion near your target.", needsTracking: true },
  max_value: { label: "Maximise conversion value", text: "Spends the budget to get the most revenue.", needsTracking: true },
  target_roas: { label: "Target ROAS", text: "Bids to keep revenue per ringgit near your target.", needsTracking: true },
};

export interface Keyword {
  text: string;
  match: MatchType;
}
export interface AdGroup {
  id: string;
  name: string;
  pageId: string;
  maxCpc: number;
  keywords: Keyword[];
  headlines: string[];
  descriptions: string[];
}
export interface GoogleDraft {
  scenarioId: string;
  objective: GoogleObjective;
  /** RM per month. */
  budget: number;
  groups: AdGroup[];
  negatives: Keyword[];
  strategy: Strategy;
  targetCpa: number;
  targetRoas: number;
  location: "malaysia" | "klang";
  presenceOnly: boolean;
  searchPartners: boolean;
  displayNetwork: boolean;
  schedule: "all" | "business";
  tracking: boolean;
  step: number;
}

export interface Metrics {
  impressions: number;
  clicks: number;
  cost: number;
  conversions: number;
  value: number;
}
export interface TermRow extends Metrics {
  term: string;
  keyword: string;
  match: MatchType | "partner" | "display";
  groupId: string;
  quality: number;
}
export interface GoogleRun {
  period: number;
  at: string;
  totals: Metrics;
  rows: TermRow[];
  daily: { cost: number; clicks: number; conversions: number }[];
  impressionShare: number;
  lostToBudget: number;
  lostToRank: number;
  tracked: boolean;
  /** Settings used, for the change log. */
  used: Pick<GoogleDraft, "budget" | "strategy" | "targetCpa" | "targetRoas"> & { keywords: number; negatives: number; groups: number };
}

export const DAYS = 30;
export const LIMITS = { headline: 30, description: 90, headlines: 15, descriptions: 4 };

const STOP = new Set(["for", "in", "the", "a", "an", "and", "of", "to", "with", "at", "is", "my"]);
/** Words that say little about the need, so sharing only these isn't a match. */
const GENERIC = new Set(["malaysia", "kl", "pj", "best", "pric", "cheap", "online", "near", "me", "murah", "small", "busines", "new", "top"]);

export const tokens = (s: string) => s.toLowerCase().replace(/e-inv/g, "einv").replace(/[^a-z0-9 ]+/g, " ").split(/\s+/).filter(Boolean);
export function stem(w: string): string {
  if (w === "aircond") return "aircon";
  if (w === "servis") return "servic";
  if (w === "maths") return "math";
  if (w.length <= 3) return w;
  return w.replace(/(ing|es|s|e)$/, "");
}
export const stems = (s: string) => tokens(s).filter((w) => !STOP.has(w)).map(stem);

/** How a keyword matches a search. 0 = no match, otherwise the share of the search that the keyword covers. */
export function matches(kw: Keyword, search: string): number {
  const k = [...new Set(stems(kw.text))];
  const t = [...new Set(stems(search))];
  if (!k.length) return 0;
  const shared = k.filter((w) => t.includes(w));
  if (kw.match === "exact") return shared.length === k.length && k.length === t.length ? 1 : 0;
  if (kw.match === "phrase") return shared.length === k.length ? k.length / t.length : 0;
  return shared.some((w) => !GENERIC.has(w)) ? shared.length / Math.max(k.length, t.length) : 0;
}

/** Negatives compare literal words: no plurals, no synonyms. */
export function blocks(neg: Keyword, search: string): boolean {
  const n = tokens(neg.text);
  const t = tokens(search);
  if (!n.length) return false;
  if (neg.match === "exact") return n.join(" ") === t.join(" ");
  if (neg.match === "phrase") return ` ${t.join(" ")} `.includes(` ${n.join(" ")} `);
  return n.every((w) => t.includes(w));
}

export const filled = (list: string[]) => list.map((s) => s.trim()).filter(Boolean);

export function adStrength(g: AdGroup): { score: number; label: "Incomplete" | "Poor" | "Average" | "Good" | "Excellent"; tips: string[] } {
  const h = filled(g.headlines);
  const d = filled(g.descriptions);
  const tips: string[] = [];
  const unique = new Set(h.map((x) => stems(x).sort().join(" "))).size;
  const adStems = new Set(h.flatMap(stems));
  const kwStems = [...new Set(g.keywords.flatMap((k) => stems(k.text)))].filter((w) => !GENERIC.has(w));
  const cover = kwStems.length ? kwStems.filter((w) => adStems.has(w)).length / kwStems.length : 0;
  if (h.length < 3 || d.length < 2) return { score: 0, label: "Incomplete", tips: ["Add at least 3 headlines and 2 descriptions."] };
  if (h.length < 8) tips.push(`Add more headlines: you have ${h.length} and can use up to 15.`);
  if (unique < h.length) tips.push("Some headlines say the same thing. Give each a different job.");
  if (cover < 0.5) tips.push("Use the words from your keywords in more headlines.");
  if (d.length < 4) tips.push(`Add more descriptions: you have ${d.length} and can use up to 4.`);
  if (!h.some((x) => /\d/.test(x))) tips.push("Include a concrete number, such as a price, rating or time.");
  if (!h.some((x) => /\b(book|get|try|buy|shop|call|start|request|order|enrol|compare|whatsapp|see|free)\b/i.test(x))) tips.push("Include a clear action or offer.");
  const score = 0.3 * Math.min(1, h.length / 10) + 0.15 * (d.length / 4) + 0.2 * (unique / h.length) + 0.35 * Math.min(1, cover * 1.3);
  return { score, label: score > 0.85 ? "Excellent" : score > 0.68 ? "Good" : score > 0.45 ? "Average" : "Poor", tips };
}

/** 1–10, from how well the ad and page answer this search. */
export function quality(g: AdGroup, term: SearchTerm, sc: GoogleScenario): { qs: number; landing: number; ctrFit: number } {
  const ad = new Set(filled(g.headlines).concat(filled(g.descriptions)).flatMap(stems));
  const want = [...new Set(stems(term.t))].filter((w) => !["near", "me"].includes(w));
  const relevance = want.length ? want.filter((w) => ad.has(w)).length / want.length : 0;
  const strength = adStrength(g).score;
  const page = sc.pages.find((p) => p.id === g.pageId) ?? sc.pages[0];
  const fit = page.theme === term.theme ? 1 : page.theme === null ? 0.6 : 0.3;
  const landing = (fit * page.quality) / 10;
  const ctrFit = 0.6 * relevance + 0.4 * strength;
  return { qs: Math.max(1, Math.min(10, 1 + 9 * (0.4 * ctrFit + 0.3 * relevance + 0.3 * landing))), landing, ctrFit };
}

const KIND_CTR = { core: 1, research: 0.7, competitor: 0.45, junk: 0.5 } as const;

interface Candidate {
  term: SearchTerm;
  group: AdGroup;
  kw: Keyword;
  qs: number;
  ctr: number;
  cvr: number;
  eligible: number;
  value: number;
  predicted: number;
}

function candidates(d: GoogleDraft, sc: GoogleScenario, noise: number, r: () => number): Candidate[] {
  const reach = (d.location === "klang" ? 0.42 : 1) * (d.schedule === "business" ? 0.5 : 1);
  const list: Candidate[] = [];
  for (const term of sc.terms) {
    const wobble = Math.exp(noise * normal(r));
    if (d.negatives.some((n) => blocks(n, term.t))) continue;
    let best: { group: AdGroup; kw: Keyword; rank: number } | null = null;
    for (const group of d.groups)
      for (const kw of group.keywords) {
        const m = matches(kw, term.t);
        if (!m) continue;
        const rank = (kw.match === "exact" ? 20 : kw.match === "phrase" ? 10 : 0) + m * 5 + quality(group, term, sc).qs / 10;
        if (!best || rank > best.rank) best = { group, kw, rank };
      }
    if (!best) continue;
    const { qs, landing, ctrFit } = quality(best.group, term, sc);
    // People "interested in" a place but not there: extra reach, little value.
    const outside = d.presenceOnly ? 0 : 0.15;
    const cvr = (sc.baseCvr * term.cvr * (0.35 + 0.95 * landing) * (1 + outside * 0.1)) / (1 + outside);
    list.push({
      term, group: best.group, kw: best.kw, qs,
      ctr: Math.min(0.3, 0.075 * (0.3 + 0.9 * ctrFit) * KIND_CTR[term.kind]),
      cvr,
      eligible: term.vol * reach * (1 + outside),
      value: sc.value * (sc.themes.find((t) => t.id === term.theme)?.value ?? 1),
      predicted: d.tracking ? cvr * wobble : sc.baseCvr,
    });
  }
  return list;
}

/** Outcome of one search term at a given bid. */
function atBid(c: Candidate, bid: number) {
  const strength = (bid * (c.qs / 6)) / c.term.cpc;
  const share = Math.min(0.85, strength ** 2 / (strength ** 2 + 0.9));
  const impressions = c.eligible * share;
  const clicks = impressions * c.ctr * (0.55 + 0.6 * share);
  const cpc = Math.min(bid, c.term.cpc * (6.5 / c.qs) ** 0.6 * (0.7 + 0.4 * share));
  return { share, impressions, clicks, cost: clicks * cpc };
}

function bidFor(d: GoogleDraft, c: Candidate, x: number): number {
  const ceiling = c.term.cpc * 4;
  switch (d.strategy) {
    case "manual_cpc": return c.group.maxCpc;
    case "max_clicks": return x;
    case "max_conversions": return Math.min(ceiling, x * c.predicted * 100);
    case "max_value": return Math.min(ceiling, (x * c.predicted * c.value) / 5);
    case "target_cpa": return Math.min(ceiling, Math.min(1, x) * d.targetCpa * c.predicted * 1.15);
    case "target_roas": return Math.min(ceiling, (Math.min(1, x) * c.predicted * c.value * 1.15) / d.targetRoas);
  }
}

export function simulateGoogle(d: GoogleDraft, previous: GoogleRun[] = []): GoogleRun {
  const sc = getGoogleScenario(d.scenarioId);
  const period = (previous[0]?.period ?? 0) + 1;
  const r = rng(`${sc.id}:${period}`);
  const learned = previous.reduce((t, p) => t + (p.tracked ? p.totals.conversions : 0), 0);
  const smart = STRATEGIES[d.strategy].needsTracking;
  const cands = candidates(d, sc, smart ? 0.5 / (1 + learned / 15) : 0, r);

  const displayBudget = d.displayNetwork ? d.budget * 0.18 : 0;
  const budget = d.budget - displayBudget;
  const spendAt = (x: number) => cands.reduce((t, c) => t + atBid(c, bidFor(d, c, x)).cost, 0);

  // Automated strategies move one dial until the budget is used, or until the target stops them.
  const top = d.strategy === "max_clicks" ? Math.max(...cands.map((c) => c.term.cpc * 2.2), 1) : d.strategy === "target_cpa" || d.strategy === "target_roas" ? 1 : 12;
  let x = top;
  let throttle = 1;
  if (d.strategy === "manual_cpc") {
    const want = spendAt(1);
    throttle = want > budget ? budget / want : 1;
  } else if (spendAt(top) > budget) {
    let lo = 0;
    let hi = top;
    for (let i = 0; i < 40; i++) {
      x = (lo + hi) / 2;
      if (spendAt(x) > budget) hi = x;
      else lo = x;
    }
    x = lo;
  }

  const rows: TermRow[] = [];
  let eligible = 0, shown = 0, unconstrained = 0;
  for (const c of cands) {
    const res = atBid(c, bidFor(d, c, x));
    const full = atBid(c, bidFor(d, c, top));
    eligible += c.eligible;
    shown += res.impressions * throttle;
    unconstrained += Math.max(res.impressions, d.strategy === "manual_cpc" ? res.impressions : full.impressions);
    const vary = 0.94 + 0.12 * r();
    const impressions = Math.round(res.impressions * throttle * vary);
    const clicks = Math.min(impressions, roundRandom(res.clicks * throttle * vary, r));
    const cpc = res.clicks > 0 ? res.cost / res.clicks : 0;
    if (!impressions) continue;
    const conversions = Math.min(clicks, poisson(clicks * c.cvr, r));
    rows.push({ term: c.term.t, keyword: c.kw.text, match: c.kw.match, groupId: c.group.id, quality: c.qs, impressions, clicks, cost: clicks * cpc, conversions, value: conversions * c.value });
  }
  if (d.searchPartners && rows.length) {
    const impressions = Math.round(shown * 0.2);
    const clicks = roundRandom(impressions * 0.018, r);
    const conversions = Math.min(clicks, poisson(clicks * sc.baseCvr * 0.3, r));
    rows.push({ term: "(Search partners)", keyword: "–", match: "partner", groupId: "", quality: 0, impressions, clicks, cost: clicks * 1.1, conversions, value: conversions * sc.value });
  }
  if (displayBudget && rows.length) {
    const clicks = Math.round(displayBudget / 0.42);
    const conversions = Math.min(clicks, poisson(clicks * sc.baseCvr * 0.03, r));
    rows.push({ term: "(Display Network)", keyword: "–", match: "display", groupId: "", quality: 0, impressions: Math.round(clicks / 0.0045), clicks, cost: displayBudget, conversions, value: conversions * sc.value });
  }
  // Random rounding can drift slightly over budget. Google caps the month, so do the same.
  const raw = rows.reduce((t, w) => t + w.cost, 0);
  const cap = raw > d.budget ? d.budget / raw : 1;
  rows.forEach((w) => (w.cost *= cap));

  const totals = sum(rows);
  const tracked = d.tracking;
  if (!tracked) {
    rows.forEach((w) => { w.conversions = 0; w.value = 0; });
    totals.conversions = 0;
    totals.value = 0;
  }
  const weights = Array.from({ length: DAYS }, (_, i) => (i % 7 >= 5 ? 0.72 : 1) * (0.85 + 0.3 * r()));
  const clicksD = spread(totals.clicks, weights);
  const costPer = totals.clicks ? totals.cost / totals.clicks : 0;
  const conv = Array<number>(DAYS).fill(0);
  for (let i = 0; i < totals.conversions; i++) {
    let pick = r() * totals.clicks;
    let day = 0;
    while (day < DAYS - 1 && pick >= clicksD[day]) pick -= clicksD[day++];
    conv[day]++;
  }
  const share = eligible ? shown / eligible : 0;
  const lostToBudget = eligible ? Math.max(0, (unconstrained - shown) / eligible) : 0;
  return {
    period, at: new Date().toISOString(), totals, rows: rows.sort((a, b) => b.cost - a.cost), tracked,
    daily: clicksD.map((c, i) => ({ clicks: c, cost: c * costPer, conversions: conv[i] })),
    impressionShare: share, lostToBudget, lostToRank: Math.max(0, 1 - share - lostToBudget),
    used: { budget: d.budget, strategy: d.strategy, targetCpa: d.targetCpa, targetRoas: d.targetRoas, keywords: d.groups.reduce((t, g) => t + g.keywords.length, 0), negatives: d.negatives.length, groups: d.groups.length },
  };
}

export const sum = (rows: Metrics[]): Metrics =>
  rows.reduce((t, w) => ({ impressions: t.impressions + w.impressions, clicks: t.clicks + w.clicks, cost: t.cost + w.cost, conversions: t.conversions + w.conversions, value: t.value + w.value }), { impressions: 0, clicks: 0, cost: 0, conversions: 0, value: 0 });

export interface Check {
  level: "error" | "warning";
  text: string;
  step: number;
}

export const STEPS = ["Scenario", "Goal & budget", "Keywords", "Negatives", "Ads", "Bidding", "Settings", "Review"] as const;

export function reviewGoogle(d: GoogleDraft): Check[] {
  const sc = getGoogleScenario(d.scenarioId);
  const out: Check[] = [];
  const err = (step: number, text: string) => out.push({ level: "error", text, step });
  const warn = (step: number, text: string) => out.push({ level: "warning", text, step });
  const kwCount = d.groups.reduce((t, g) => t + g.keywords.length, 0);
  if (!(d.budget >= 300)) err(1, "Set a monthly budget of at least RM300.");
  if (!d.groups.length) {
    err(2, "Create at least one ad group.");
    err(4, "Write at least one ad.");
  }
  for (const g of d.groups) {
    if (!g.keywords.length) err(2, `“${g.name}” has no keywords.`);
    if (adStrength(g).label === "Incomplete") err(4, `“${g.name}” needs at least 3 headlines and 2 descriptions.`);
    if (filled(g.headlines).some((h) => h.length > LIMITS.headline) || filled(g.descriptions).some((x) => x.length > LIMITS.description)) err(4, `“${g.name}” has text over the character limit.`);
    if (d.strategy === "manual_cpc" && !(g.maxCpc > 0)) err(5, `Set a maximum CPC for “${g.name}”.`);
    const themes = new Set(g.keywords.map((k) => sc.terms.find((t) => matches({ ...k, match: "exact" }, t.t))?.theme).filter(Boolean));
    if (themes.size > 1) warn(2, `“${g.name}” mixes ${themes.size} different needs. One ad can't fit them all.`);
    if (g.pageId === "home" && g.keywords.length) warn(4, `“${g.name}” sends people to the homepage. A matching page usually converts better.`);
  }
  if (d.strategy === "target_cpa" && !(d.targetCpa > 0)) err(5, "Enter a target CPA.");
  if (d.strategy === "target_roas" && !(d.targetRoas > 0)) err(5, "Enter a target ROAS.");
  if (d.strategy === "target_cpa" && d.targetCpa > 0 && d.targetCpa < sc.targetCpa * 0.45) warn(5, "Your target CPA is very low for this market. Expect few impressions.");
  if (STRATEGIES[d.strategy].needsTracking && !d.tracking) warn(6, "This bidding strategy needs conversion tracking, which is off.");
  else if (!d.tracking) warn(6, "Conversion tracking is off, so you won't know what worked.");
  if (d.objective !== "traffic" && d.strategy === "max_clicks") warn(5, "Maximise clicks doesn't optimise for the goal you chose.");
  if (!d.negatives.length) warn(3, "You have no negative keywords.");
  if (d.groups.some((g) => g.keywords.some((k) => k.match === "broad")) && !STRATEGIES[d.strategy].needsTracking) warn(5, "Broad match works best with conversion-based bidding.");
  if (d.displayNetwork) warn(6, "Display Network is on. It will take part of a search budget.");
  if (!d.presenceOnly) warn(6, "Ads can show to people who are only interested in your location.");
  if (sc.id === "sejukair" && d.location === "malaysia") warn(6, "SejukAir only serves the Klang Valley, but you're targeting all of Malaysia.");
  if (kwCount && d.budget / DAYS / kwCount < 2) warn(1, `Your budget is only RM${(d.budget / DAYS / kwCount).toFixed(2)} a day per keyword. Fewer keywords would teach you more.`);
  return out;
}

export interface Advice {
  id: string;
  title: string;
  detail: string;
  step: number;
  negatives?: Keyword[];
  keywords?: { groupId: string; text: string }[];
}

export function adviseGoogle(d: GoogleDraft, run: GoogleRun): Advice[] {
  const sc = getGoogleScenario(d.scenarioId);
  const out: Advice[] = [];
  const t = run.totals;
  const cpa = t.conversions ? t.cost / t.conversions : null;
  if (!run.tracked) out.push({ id: "tracking", title: "Turn on conversion tracking", detail: "You spent money and can't see what it produced. Fix this before anything else.", step: 6 });
  if (!t.clicks) out.push({ id: "none", title: "Your ads got no clicks", detail: "Bids or targets are too low for this market, or your keywords don't match any searches. Raise the target or add core keywords.", step: 5 });

  const wasted = run.rows.filter((w) => w.match !== "display" && w.match !== "partner" && w.conversions === 0 && w.clicks >= 8 && !d.negatives.some((n) => blocks(n, w.term)));
  const bad = wasted.filter((w) => sc.terms.find((x) => x.t === w.term)?.kind === "junk");
  if (run.tracked && bad.length) {
    const words = [...new Set(bad.map((w) => sc.terms.find((x) => x.t === w.term)!.hint!))];
    out.push({
      id: "negatives", title: `Exclude ${words.length === 1 ? `“${words[0]}”` : `${words.length} wrong-intent words`}`,
      detail: `${bad.length} search${bad.length > 1 ? "es" : ""} cost RM${bad.reduce((a, w) => a + w.cost, 0).toFixed(0)} with no conversions: ${bad.slice(0, 3).map((w) => `“${w.term}”`).join(", ")}. Suggested negatives: ${words.join(", ")}.`,
      step: 3, negatives: words.map((text) => ({ text, match: "broad" })),
    });
  }
  const winners = run.rows.filter((w) => w.conversions >= 2 && w.groupId && w.match !== "exact" && !d.groups.some((g) => g.keywords.some((k) => k.match === "exact" && matches(k, w.term))));
  if (winners.length)
    out.push({ id: "winners", title: `Add ${winners.length} converting search${winners.length > 1 ? "es" : ""} as exact match`, detail: `${winners.slice(0, 4).map((w) => `“${w.term}” (${w.conversions})`).join(", ")}. Exact match gives you control over how they're matched.`, step: 2, keywords: winners.map((w) => ({ groupId: w.groupId, text: w.term })) });

  for (const g of d.groups) {
    const own = run.rows.filter((w) => w.groupId === g.id);
    const imp = own.reduce((a, w) => a + w.impressions, 0);
    const qs = imp ? own.reduce((a, w) => a + w.quality * w.impressions, 0) / imp : 0;
    if (imp && qs < 5.5) out.push({ id: `q-${g.id}`, title: `Improve relevance in “${g.name}”`, detail: `Average quality is ${qs.toFixed(1)}/10. ${adStrength(g).tips[0] ?? "Check that the landing page matches the keywords."}`, step: 4 });
  }
  const display = run.rows.find((w) => w.match === "display");
  if (display && d.displayNetwork) out.push({ id: "display", title: "Turn off the Display Network", detail: `It took RM${display.cost.toFixed(0)} for ${display.conversions} conversion${display.conversions === 1 ? "" : "s"}.`, step: 6 });
  if (cpa !== null && cpa < sc.targetCpa && run.lostToBudget > 0.1) out.push({ id: "scale", title: "Increase the budget by about 20%", detail: `CPA is under the RM${sc.targetCpa} target, and you missed ${(run.lostToBudget * 100).toFixed(0)}% of impressions because of budget.`, step: 1 });
  if (cpa !== null && cpa > sc.targetCpa * 1.15 && d.strategy !== "target_cpa" && t.conversions >= 15) out.push({ id: "tcpa", title: "Consider Target CPA", detail: `You have ${t.conversions} conversions to learn from. Start near your actual CPA of RM${cpa.toFixed(0)} and lower it in small steps.`, step: 5 });
  if (run.lostToRank > 0.5 && t.cost < d.budget * 0.8 && t.clicks) out.push({ id: "rank", title: "You're losing auctions on rank", detail: `You spent RM${t.cost.toFixed(0)} of RM${d.budget}. Improve quality, or raise your bids or target.`, step: 5 });
  return out;
}

export function newGroup(id: string, name: string, pageId: string, maxCpc: number): AdGroup {
  return { id, name, pageId, maxCpc, keywords: [], headlines: ["", "", "", "", ""], descriptions: ["", ""] };
}

export function newGoogleDraft(scenarioId: string): GoogleDraft {
  const sc = getGoogleScenario(scenarioId);
  return {
    scenarioId: sc.id, objective: sc.id === "kasa" ? "sales" : "leads", budget: sc.suggestedBudget, groups: [], negatives: [],
    strategy: "max_clicks", targetCpa: sc.targetCpa, targetRoas: Number((1 / sc.margin + 0.5).toFixed(1)),
    location: "malaysia", presenceOnly: false, searchPartners: true, displayNetwork: true, schedule: "all", tracking: false, step: 0,
  };
}
