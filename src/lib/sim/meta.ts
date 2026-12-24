import { normal, poisson, rng } from "./random";

export type MetaObjective = "awareness" | "traffic" | "engagement" | "leads" | "sales";
export type AudienceType = "advantage" | "interests" | "lookalike" | "custom";
export type Angle = "problem" | "demo" | "proof" | "comparison" | "offer" | "brand";
export type Format = "image" | "carousel" | "reel" | "video";

export const META_OBJECTIVES: Record<MetaObjective, { label: string; text: string; result: string }> = {
  awareness: { label: "Awareness", text: "Show ads to people likely to remember them.", result: "Reach" },
  traffic: { label: "Traffic", text: "Send people to a page. Finds clickers, not buyers.", result: "Link clicks" },
  engagement: { label: "Engagement", text: "Get messages, reactions and video views.", result: "Engagements" },
  leads: { label: "Leads", text: "Collect enquiries through a form.", result: "Leads" },
  sales: { label: "Sales", text: "Find people likely to buy.", result: "Purchases" },
};

export const EVENTS: Record<string, { label: string; text: string; objective: MetaObjective }> = {
  purchase: { label: "Purchase", text: "Closest to revenue. Needs the most volume.", objective: "sales" },
  add_to_cart: { label: "Add to cart", text: "More events to learn from, weaker intent.", objective: "sales" },
  website_lead: { label: "Website form", text: "Fewer, more serious leads.", objective: "leads" },
  instant_form: { label: "Instant form", text: "Cheap and easy, but quality is usually lower.", objective: "leads" },
};

export const PLACEMENTS = [
  { id: "fb_feed", label: "Facebook Feed", share: 0.27, cpm: 1.05, ctr: 1.15, cvr: 1.1, vertical: false },
  { id: "ig_feed", label: "Instagram Feed", share: 0.18, cpm: 1.15, ctr: 0.95, cvr: 1.1, vertical: false },
  { id: "ig_reels", label: "Instagram Reels", share: 0.2, cpm: 0.85, ctr: 0.9, cvr: 0.9, vertical: true },
  { id: "fb_reels", label: "Facebook Reels", share: 0.12, cpm: 0.75, ctr: 0.85, cvr: 0.85, vertical: true },
  { id: "stories", label: "Stories", share: 0.13, cpm: 0.9, ctr: 0.9, cvr: 0.95, vertical: true },
  { id: "threads", label: "Threads", share: 0.05, cpm: 0.7, ctr: 0.7, cvr: 0.75, vertical: false },
  { id: "audience_network", label: "Audience Network", share: 0.05, cpm: 0.45, ctr: 1.9, cvr: 0.1, vertical: false },
] as const;
export type PlacementId = (typeof PLACEMENTS)[number]["id"];

export const ANGLES: Record<Angle, { label: string; text: string }> = {
  problem: { label: "Problem", text: "Names a frustration they recognise" },
  demo: { label: "Demonstration", text: "Shows the product working" },
  proof: { label: "Customer proof", text: "A real customer or review" },
  comparison: { label: "Comparison", text: "Shows what's different" },
  offer: { label: "Offer", text: "A price, bundle or deadline" },
  brand: { label: "Brand statement", text: "Who we are" },
};
export const FORMATS: Record<Format, { label: string; vertical: boolean }> = {
  image: { label: "Single image", vertical: false },
  carousel: { label: "Carousel", vertical: false },
  reel: { label: "Vertical video (9:16)", vertical: true },
  video: { label: "Square video (1:1)", vertical: false },
};
export const CTAS = ["Learn more", "Shop now", "Sign up", "Get quote", "Book now", "Send message"];
export const REGIONS = {
  malaysia: { label: "All of Malaysia", size: 21_000_000 },
  klang: { label: "Klang Valley", size: 6_200_000 },
  penang: { label: "Penang", size: 1_300_000 },
  johor: { label: "Johor Bahru", size: 1_500_000 },
} as const;

export interface MetaScenario {
  id: string;
  name: string;
  sector: string;
  background: string;
  objective: MetaObjective;
  baseCpm: number;
  baseCtr: number;
  baseCvr: number;
  value: number;
  valueNote: string;
  margin: number;
  targetCpa: number;
  suggestedBudget: number;
  idealAge: [number, number];
  /** Share of buyers who are women. */
  women: number;
  interests: { id: string; label: string; share: number; fit: number }[];
  seeds: { id: string; label: string; size: number; quality: number }[];
  customs: { id: string; label: string; size: number; lift: number }[];
  angles: Record<Angle, number>;
}

export const META_SCENARIOS: MetaScenario[] = [
  {
    id: "lumi", name: "Lumi Skin", sector: "Skincare (e-commerce)",
    background: "A halal-certified sunscreen and serum brand made for humid weather. Average order is RM98 with a 65% gross margin, so break-even ROAS is about 1.5x. The site gets around 40 purchases a week.",
    objective: "sales", baseCpm: 15, baseCtr: 0.0105, baseCvr: 0.019, value: 98, valueNote: "Average order value", margin: 0.65, targetCpa: 40, suggestedBudget: 3000, idealAge: [20, 39], women: 0.86,
    interests: [
      { id: "skincare", label: "Skincare", share: 0.16, fit: 1.15 },
      { id: "kbeauty", label: "K-beauty", share: 0.07, fit: 1.3 },
      { id: "halal", label: "Halal lifestyle", share: 0.12, fit: 1.1 },
      { id: "luxury", label: "Luxury goods", share: 0.09, fit: 0.65 },
      { id: "running", label: "Running and outdoors", share: 0.06, fit: 1.05 },
    ],
    seeds: [
      { id: "vip", label: "Repeat customers, top 25% by value", size: 1400, quality: 1.4 },
      { id: "all", label: "All customers", size: 5600, quality: 1.2 },
      { id: "news", label: "Newsletter subscribers", size: 18000, quality: 0.95 },
    ],
    customs: [
      { id: "cart", label: "Added to cart, last 30 days", size: 1900, lift: 3.6 },
      { id: "visit", label: "Website visitors, last 30 days", size: 14000, lift: 2 },
      { id: "engage", label: "Instagram engagers, last 90 days", size: 26000, lift: 1.5 },
    ],
    angles: { problem: 1.2, demo: 1.35, proof: 1.25, comparison: 1.05, offer: 1.05, brand: 0.6 },
  },
  {
    id: "teratak", name: "Teratak Homes", sector: "Property (lead generation)",
    background: "New townhouses in Seremban from RM520,000, aimed at young families priced out of the Klang Valley. A viewing appointment is worth about RM400 to the developer. The sales team can follow up around 60 leads a week.",
    objective: "leads", baseCpm: 22, baseCtr: 0.0095, baseCvr: 0.04, value: 60, valueNote: "15% of leads attend a viewing × RM400", margin: 1, targetCpa: 40, suggestedBudget: 5000, idealAge: [27, 44], women: 0.5,
    interests: [
      { id: "property", label: "Property and home buying", share: 0.08, fit: 1.35 },
      { id: "parents", label: "Parents of young children", share: 0.13, fit: 1.25 },
      { id: "interior", label: "Interior design", share: 0.11, fit: 1 },
      { id: "investing", label: "Investing", share: 0.09, fit: 0.9 },
      { id: "travel", label: "Travel", share: 0.3, fit: 0.7 },
    ],
    seeds: [
      { id: "vip", label: "Past buyers", size: 900, quality: 1.45 },
      { id: "all", label: "People who attended a viewing", size: 3200, quality: 1.3 },
      { id: "news", label: "All past enquiries", size: 21000, quality: 0.95 },
    ],
    customs: [
      { id: "cart", label: "Opened the lead form but didn't submit", size: 1200, lift: 3 },
      { id: "visit", label: "Project page visitors, last 60 days", size: 9500, lift: 1.9 },
      { id: "engage", label: "Watched 50% of the tour video", size: 17000, lift: 1.6 },
    ],
    angles: { problem: 1.25, demo: 1.35, proof: 1.05, comparison: 1.3, offer: 1.1, brand: 0.55 },
  },
  {
    id: "gerak", name: "Gerak Activewear", sector: "Modest sportswear (e-commerce)",
    background: "Breathable modest activewear, sold online. Average order is RM165 with a 50% margin, so break-even ROAS is 2x. The brand is new and gets about 12 purchases a week.",
    objective: "sales", baseCpm: 14, baseCtr: 0.011, baseCvr: 0.0145, value: 165, valueNote: "Average order value", margin: 0.5, targetCpa: 55, suggestedBudget: 4000, idealAge: [18, 37], women: 0.9,
    interests: [
      { id: "modest", label: "Modest fashion", share: 0.1, fit: 1.35 },
      { id: "fitness", label: "Gym and fitness", share: 0.17, fit: 1.05 },
      { id: "yoga", label: "Yoga and Pilates", share: 0.05, fit: 1.2 },
      { id: "badminton", label: "Badminton", share: 0.12, fit: 1.1 },
      { id: "fashion", label: "Fashion", share: 0.33, fit: 0.8 },
    ],
    seeds: [
      { id: "vip", label: "Customers with 2+ orders", size: 420, quality: 1.3 },
      { id: "all", label: "All customers", size: 2100, quality: 1.2 },
      { id: "news", label: "Giveaway entrants", size: 12000, quality: 0.75 },
    ],
    customs: [
      { id: "cart", label: "Added to cart, last 30 days", size: 700, lift: 3.4 },
      { id: "visit", label: "Website visitors, last 30 days", size: 6200, lift: 1.9 },
      { id: "engage", label: "Instagram engagers, last 90 days", size: 19000, lift: 1.5 },
    ],
    angles: { problem: 1.15, demo: 1.4, proof: 1.3, comparison: 1.1, offer: 1, brand: 0.65 },
  },
];
export const getMetaScenario = (id: string) => META_SCENARIOS.find((s) => s.id === id) ?? META_SCENARIOS[0];

export interface MetaAd {
  id: string;
  name: string;
  format: Format;
  angle: Angle;
  primary: string;
  headline: string;
  cta: string;
}
export interface AdSet {
  id: string;
  name: string;
  type: AudienceType;
  interests: string[];
  seed: string;
  /** Lookalike size, 1 to 10 percent of the country. */
  lookalike: number;
  custom: string;
  region: keyof typeof REGIONS;
  ageMin: number;
  ageMax: number;
  gender: "all" | "women" | "men";
  excludeCustomers: boolean;
  /** Share of the budget when the budget is set per ad set. */
  weight: number;
  ads: MetaAd[];
}
export interface MetaDraft {
  scenarioId: string;
  objective: MetaObjective;
  event: string;
  budget: number;
  days: number;
  budgetMode: "campaign" | "adset";
  adSets: AdSet[];
  excluded: PlacementId[];
  /** Bid adjustment per placement, -90 to +100 percent. */
  valueRules: Partial<Record<PlacementId, number>>;
  step: number;
}

export interface MetaMetrics {
  spend: number;
  impressions: number;
  clicks: number;
  results: number;
  value: number;
}
export interface MetaRun {
  period: number;
  at: string;
  objective: MetaObjective;
  resultLabel: string;
  totals: MetaMetrics & { reach: number; frequency: number };
  adSets: (MetaMetrics & { id: string; name: string; reach: number; frequency: number; size: number; status: "Active" | "Learning" | "Learning limited"; eventsPerWeek: number })[];
  ads: (MetaMetrics & { id: string; setId: string; name: string; angle: Angle; format: Format })[];
  placements: (MetaMetrics & { id: PlacementId; label: string })[];
  daily: { spend: number; results: number; frequency: number; ctr: number }[];
  /** What a last-click analytics tool might report for the same results. */
  analyticsResults: number;
  qualified: number | null;
  used: { budget: number; days: number; adSets: number; ads: number };
  /** Impressions already served per ad set and creative mix, so fatigue carries over. */
  carry: Record<string, number>;
}

/** Manual placement choice still exists for these objectives (reported position in late 2026). */
export const manualPlacements = (o: MetaObjective) => o === "awareness" || o === "traffic";

export function audienceSize(a: AdSet, sc: MetaScenario): number {
  if (a.type === "custom") return sc.customs.find((c) => c.id === a.custom)?.size ?? 0;
  const region = REGIONS[a.region].size;
  const age = Math.max(0, Math.min(65, a.ageMax) - a.ageMin + 1) / 48;
  const gender = a.gender === "all" ? 1 : 0.5;
  let share = 1;
  if (a.type === "interests") share = 1 - sc.interests.filter((i) => a.interests.includes(i.id)).reduce((p, i) => p * (1 - i.share), 1);
  if (a.type === "lookalike") share = a.lookalike / 100;
  return Math.round(region * age * gender * share);
}

/** How well the people reached match likely buyers. 1 is an average relevant audience. */
export function audienceFit(a: AdSet, sc: MetaScenario, weeklyEvents: number): number {
  if (a.type === "custom") return sc.customs.find((c) => c.id === a.custom)?.lift ?? 1;
  const [lo, hi] = sc.idealAge;
  const span = Math.max(1, a.ageMax - a.ageMin + 1);
  const overlap = Math.max(0, Math.min(hi, a.ageMax) - Math.max(lo, a.ageMin) + 1);
  const ageFit = 0.45 + 0.7 * (overlap / span);
  const genderFit = a.gender === "all" ? 1 : a.gender === "women" ? 0.4 + 1.2 * sc.women : 0.4 + 1.2 * (1 - sc.women);
  const demo = ageFit * genderFit;
  // Advantage+ treats demographics as suggestions: it finds buyers itself once it has data.
  if (a.type === "advantage") return 1.02 * 0.75 + demo * 0.25 + Math.min(0.45, weeklyEvents / 90);
  if (a.type === "interests") {
    const chosen = sc.interests.filter((i) => a.interests.includes(i.id));
    return chosen.length ? (demo * chosen.reduce((t, i) => t + i.fit * i.share, 0)) / chosen.reduce((t, i) => t + i.share, 0) : demo * 0.8;
  }
  const seed = sc.seeds.find((s) => s.id === a.seed);
  return demo * (seed?.quality ?? 1) * (1.08 - a.lookalike * 0.025);
}

export function creativeScore(ad: MetaAd, a: AdSet, sc: MetaScenario): { score: number; tips: string[] } {
  const tips: string[] = [];
  let s = sc.angles[ad.angle];
  if (a.type === "custom") s *= ad.angle === "offer" || ad.angle === "proof" ? 1.2 : 0.95;
  else if (ad.angle === "offer") s *= 0.9;
  if (ad.format === "reel") s *= 1.1;
  if (ad.format === "image") s *= 0.95;
  const text = ad.primary.trim();
  if (text.length < 40) { s *= 0.8; tips.push("The primary text is too short to give a reason to care."); }
  else if (text.length > 125) { s *= 0.95; tips.push("Text beyond about 125 characters may be hidden behind “See more”."); }
  if (!ad.headline.trim()) { s *= 0.88; tips.push("Add a headline."); }
  if (!/\d/.test(text + ad.headline)) tips.push("A specific number would make it more believable.");
  if (/\b(best|amazing|innovative|premium quality|world-class)\b/i.test(text + ad.headline)) { s *= 0.93; tips.push("Swap general praise for a specific fact."); }
  const fits: Record<MetaObjective, string[]> = { sales: ["Shop now"], leads: ["Sign up", "Get quote", "Book now"], engagement: ["Send message"], traffic: ["Learn more"], awareness: ["Learn more"] };
  if (!fits[sc.objective].includes(ad.cta) && ad.cta !== "Learn more") { s *= 0.94; tips.push(`“${ad.cta}” doesn't fit this goal well.`); }
  return { score: s, tips };
}

const MODE: Record<MetaObjective, { cpm: number; ctr: number; cvr: number }> = {
  awareness: { cpm: 0.4, ctr: 0.3, cvr: 0.35 },
  traffic: { cpm: 0.65, ctr: 1.6, cvr: 0.18 },
  engagement: { cpm: 0.6, ctr: 0.45, cvr: 0.3 },
  leads: { cpm: 1.1, ctr: 1, cvr: 1 },
  sales: { cpm: 1.2, ctr: 1, cvr: 1 },
};

export const signature = (a: AdSet) => `${a.id}|${[...a.ads].map((x) => `${x.angle}:${x.format}:${x.primary.trim()}`).sort().join("|")}`;

export function simulateMeta(d: MetaDraft, previous: MetaRun[] = []): MetaRun {
  const sc = getMetaScenario(d.scenarioId);
  const period = (previous[0]?.period ?? 0) + 1;
  const r = rng(`${sc.id}:meta:${period}`);
  const mode = MODE[d.objective];
  const isForm = d.event === "instant_form" && d.objective === "leads";
  const isCart = d.event === "add_to_cart" && d.objective === "sales";
  const dailyBudget = d.budget / d.days;

  const active = PLACEMENTS.filter((p) => !d.excluded.includes(p.id));
  const usable = active.length ? active : [...PLACEMENTS];
  // Fewer places to show means more competition for each one.
  const narrow = 1 + 0.35 * (1 - usable.reduce((t, p) => t + p.share, 0));
  const pw = usable.map((p) => p.share * Math.max(0.1, 1 + (d.valueRules[p.id] ?? 0) / 100) ** 1.5);
  const pwSum = pw.reduce((a, b) => a + b, 0);
  const placementMix = usable.map((p, i) => ({ p, w: pw[i] / pwSum }));

  const sets = d.adSets.map((a) => {
    const size = Math.max(1, audienceSize(a, sc));
    const creatives = a.ads.map((ad) => {
      const { score } = creativeScore(ad, a, sc);
      const luck = Math.exp(0.12 * normal(r));
      return { ad, score: score * luck };
    });
    const best = Math.max(...creatives.map((c) => c.score), 0.1);
    const mix = creatives.map((c) => (c.score / best) ** 4);
    const mixSum = mix.reduce((x, y) => x + y, 0) || 1;
    const quality = creatives.reduce((t, c, i) => t + (c.score * mix[i]) / mixSum, 0) || 0.5;
    const angles = new Set(a.ads.map((x) => x.angle)).size;
    return { a, size, creatives: creatives.map((c, i) => ({ ...c, w: mix[i] / mixSum })), quality, angles, imp: (previous[0]?.carry[signature(a)] ?? 0) * 0.5, events: [] as number[], spend: 0, impressions: 0, clicks: 0, results: 0, value: 0 };
  });
  const adTotals = new Map<string, MetaMetrics>();
  const plTotals = new Map<PlacementId, MetaMetrics>();
  const zero = (): MetaMetrics => ({ spend: 0, impressions: 0, clicks: 0, results: 0, value: 0 });
  const daily: MetaRun["daily"] = [];
  const weightSum = d.adSets.reduce((t, a) => t + a.weight, 0) || 1;
  const past = previous.reduce((t, p) => t + p.totals.results, 0);

  for (let day = 0; day < d.days; day++) {
    // Under a campaign budget, money drifts toward the ad set with the best expected return.
    const fitness = sets.map((s) => {
      const freq = s.imp / (s.size * (1 - Math.exp(-s.imp / s.size)) || 1);
      return (audienceFit(s.a, sc, 0) * s.quality) / (1 + Math.max(0, freq - 2) * 0.3);
    });
    const fsum = fitness.reduce((t, f) => t + f ** 1.6, 0) || 1;
    const today = { spend: 0, results: 0, imp: 0, clicks: 0, freq: 0 };
    sets.forEach((s, i) => {
      const spend = dailyBudget * (d.budgetMode === "campaign" ? fitness[i] ** 1.6 / fsum : s.a.weight / weightSum) * (0.93 + 0.14 * r());
      const weekly = s.events.slice(-7).reduce((x, y) => x + y, 0) + (day < 7 ? past / 12 : 0);
      const learning = 0.78 + 0.27 * Math.min(1, weekly / 50);
      const fit = audienceFit(s.a, sc, weekly);
      const reachNow = s.size * (1 - Math.exp(-s.imp / s.size));
      const freq = reachNow > 1 ? s.imp / reachNow : 1;
      // More distinct angles delay fatigue.
      const tired = 1 / (1 + Math.max(0, freq / Math.sqrt(Math.max(1, s.angles)) - 1.8) * 0.28);
      const small = s.a.type === "custom" ? 1.7 : s.size < 200_000 ? 1.3 : s.size < 800_000 ? 1.1 : 1;
      const crowd = 1 + 0.25 * Math.max(0, freq - 3);
      for (const c of s.creatives)
        for (const { p, w } of placementMix) {
          const part = spend * c.w * w;
          const cropped = p.vertical !== FORMATS[c.ad.format].vertical && p.vertical ? 0.72 : 1;
          const cpm = sc.baseCpm * mode.cpm * p.cpm * small * crowd * narrow * (0.93 + 0.14 * r()) / Math.max(0.4, c.score) ** 0.3;
          const imp = (part / cpm) * 1000;
          const ctr = Math.min(0.12, sc.baseCtr * mode.ctr * p.ctr * Math.max(0.6, c.score) ** 0.75 * cropped * tired * fit ** 0.3);
          const clicks = imp * ctr;
          const cvr = Math.min(0.45, sc.baseCvr * mode.cvr * p.cvr * fit ** 0.75 * learning * (0.7 + 0.3 * tired) * (isForm ? 2.3 : 1) * (isCart ? 0.8 : 1) * (s.a.excludeCustomers || s.a.type === "custom" ? 1 : 1.06));
          let results = 0;
          if (d.objective === "sales" || d.objective === "leads") results = Math.min(Math.round(clicks), poisson(clicks * cvr, r));
          const value = results * sc.value;
          for (const [map, key] of [[adTotals, c.ad.id], [plTotals, p.id]] as [Map<string, MetaMetrics>, string][]) {
            const t = map.get(key) ?? zero();
            map.set(key, { spend: t.spend + part, impressions: t.impressions + imp, clicks: t.clicks + clicks, results: t.results + results, value: t.value + value });
          }
          s.spend += part; s.impressions += imp; s.clicks += clicks; s.results += results; s.value += value;
          s.imp += imp;
          today.spend += part; today.imp += imp; today.clicks += clicks; today.results += results;
          s.events[day] = (s.events[day] ?? 0) + (isCart ? clicks * cvr * 4.5 : d.objective === "sales" || d.objective === "leads" ? results : clicks);
        }
    });
    const allImp = sets.reduce((t, s) => t + s.imp, 0);
    const allReach = sets.reduce((t, s) => t + s.size * (1 - Math.exp(-s.imp / s.size)), 0);
    daily.push({ spend: today.spend, results: today.results, frequency: allReach ? allImp / allReach : 0, ctr: today.imp ? today.clicks / today.imp : 0 });
  }

  const rawSpend = sets.reduce((t, s) => t + s.spend, 0) || 1;
  const k = d.budget / rawSpend;
  const isConversion = d.objective === "sales" || d.objective === "leads";
  const finish = <T extends MetaMetrics>(m: T): T => {
    const impressions = Math.round(m.impressions);
    const clicks = Math.round(m.clicks);
    return { ...m, spend: m.spend * k, impressions, clicks, results: isConversion ? m.results : d.objective === "traffic" ? clicks : d.objective === "engagement" ? Math.round(impressions * 0.035) : impressions, value: m.value };
  };
  const setRows = sets.map((s) => {
    const periodReach = Math.round(s.size * (1 - Math.exp(-s.impressions / s.size)));
    const perWeek = s.events.slice(-7).reduce((a, b) => a + b, 0);
    const out = finish({ id: s.a.id, name: s.a.name, spend: s.spend, impressions: s.impressions, clicks: s.clicks, results: s.results, value: s.value, reach: periodReach, frequency: periodReach ? s.impressions / periodReach : 0, size: s.size, eventsPerWeek: Math.round(perWeek), status: (perWeek >= 50 ? "Active" : d.days < 7 ? "Learning" : "Learning limited") as MetaRun["adSets"][number]["status"] });
    if (d.objective === "awareness") out.results = out.reach;
    return out;
  });
  const t = setRows.reduce((x, s) => ({ spend: x.spend + s.spend, impressions: x.impressions + s.impressions, clicks: x.clicks + s.clicks, results: x.results + s.results, value: x.value + s.value, reach: x.reach + s.reach }), { spend: 0, impressions: 0, clicks: 0, results: 0, value: 0, reach: 0 });
  const retargetShare = t.results && isConversion ? setRows.filter((s) => d.adSets.find((a) => a.id === s.id)?.type === "custom").reduce((x, s) => x + s.results, 0) / t.results : 0;
  return {
    period, at: new Date().toISOString(), objective: d.objective, resultLabel: META_OBJECTIVES[d.objective].result,
    totals: { ...t, frequency: t.reach ? t.impressions / t.reach : 0 },
    adSets: setRows,
    ads: d.adSets.flatMap((a) => a.ads.map((ad) => ({ ...finish(adTotals.get(ad.id) ?? zero()), id: ad.id, setId: a.id, name: ad.name, angle: ad.angle, format: ad.format }))),
    placements: usable.map((p) => ({ ...finish(plTotals.get(p.id) ?? zero()), id: p.id, label: p.label })).sort((a, b) => b.spend - a.spend),
    daily: daily.map((x) => ({ ...x, spend: x.spend * k })),
    analyticsResults: isConversion ? Math.round(t.results * (0.68 - 0.2 * retargetShare)) : 0,
    qualified: d.objective === "leads" ? Math.round(t.results * (isForm ? 0.12 : 0.32)) : null,
    used: { budget: d.budget, days: d.days, adSets: d.adSets.length, ads: d.adSets.reduce((x, a) => x + a.ads.length, 0) },
    carry: Object.fromEntries(sets.map((s) => [signature(s.a), s.imp])),
  };
}

export const META_STEPS = ["Scenario", "Objective", "Budget", "Audiences", "Placements", "Creative", "Review"] as const;
export interface MetaCheck {
  level: "error" | "warning";
  text: string;
  step: number;
}

export function reviewMeta(d: MetaDraft): MetaCheck[] {
  const sc = getMetaScenario(d.scenarioId);
  const out: MetaCheck[] = [];
  const err = (step: number, text: string) => out.push({ level: "error", text, step });
  const warn = (step: number, text: string) => out.push({ level: "warning", text, step });
  if (!(d.budget >= 200)) err(2, "Set a total budget of at least RM200.");
  if (!d.adSets.length) {
    err(3, "Create at least one ad set.");
    err(5, "Create at least one ad.");
  }
  if (d.excluded.length >= PLACEMENTS.length) err(4, "Leave at least one placement on.");
  if (d.budgetMode === "adset" && d.adSets.length && d.adSets.every((a) => a.weight <= 0)) err(2, "Give at least one ad set a share of the budget.");
  const weekly = (d.budget / d.days) * 7;
  for (const a of d.adSets) {
    if (!a.ads.length) err(5, `“${a.name}” has no ads.`);
    if (a.ads.some((x) => !x.primary.trim())) err(5, `“${a.name}” has an ad without primary text.`);
    if (a.ageMin > a.ageMax) err(3, `“${a.name}” has a minimum age above its maximum.`);
    if (a.type === "interests" && !a.interests.length) err(3, `Choose at least one interest for “${a.name}”.`);
    const size = audienceSize(a, sc);
    const share = d.budgetMode === "campaign" ? 1 / Math.max(1, d.adSets.length) : a.weight / (d.adSets.reduce((t, x) => t + x.weight, 0) || 1);
    const freq = ((d.budget * share) / (sc.baseCpm * 1.5)) * 1000 / Math.max(1, size);
    if (freq > 5) warn(3, `“${a.name}” reaches only ${size.toLocaleString("en-MY")} people. This budget may show them the same ads too often.`);
    if (a.ads.length > 1 && new Set(a.ads.map((x) => x.angle)).size === 1) warn(5, `All ads in “${a.name}” use the same angle. You won't learn much.`);
    if (a.type !== "custom" && !a.excludeCustomers) warn(3, `“${a.name}” doesn't exclude existing customers.`);
  }
  if (d.objective !== sc.objective) warn(1, `${sc.name} needs ${META_OBJECTIVES[sc.objective].label.toLowerCase()}. ${META_OBJECTIVES[d.objective].label} will optimise for something else.`);
  else if (d.adSets.length) {
    const cost = d.event === "add_to_cart" ? sc.targetCpa / 4 : d.event === "instant_form" ? sc.targetCpa / 2 : sc.targetCpa;
    const events = weekly / d.adSets.length / cost;
    if (events < 50) warn(2, `At about RM${cost.toFixed(0)} per result, each ad set would get around ${Math.round(events)} events a week. The usual guide for leaving the learning phase is 50.`);
  }
  if (!d.excluded.includes("audience_network") && (d.objective === "sales" || d.objective === "leads")) warn(4, "Audience Network is on. Check its conversion quality after launch.");
  return out;
}

export interface MetaAdvice {
  title: string;
  detail: string;
  step: number;
}
export function adviseMeta(d: MetaDraft, run: MetaRun): MetaAdvice[] {
  const sc = getMetaScenario(d.scenarioId);
  const out: MetaAdvice[] = [];
  const cpa = (m: MetaMetrics) => (m.results ? m.spend / m.results : Infinity);
  const conv = run.objective === "sales" || run.objective === "leads";
  if (run.objective !== sc.objective) out.push({ title: `Switch the objective to ${META_OBJECTIVES[sc.objective].label}`, detail: `You bought ${run.resultLabel.toLowerCase()}, but ${sc.name} needs ${META_OBJECTIVES[sc.objective].result.toLowerCase()}.`, step: 1 });
  for (const s of run.adSets) if (s.frequency > 4) out.push({ title: `“${s.name}” is saturated`, detail: `Each person saw your ads ${s.frequency.toFixed(1)} times on average. Widen the audience, lower its budget or add new angles.`, step: s.size < 50_000 ? 3 : 5 });
  if (conv && run.adSets.length > 1 && run.adSets.every((s) => s.status !== "Active")) out.push({ title: "Combine ad sets", detail: `No ad set reached 50 events a week (highest: ${Math.max(...run.adSets.map((s) => s.eventsPerWeek))}). Fewer ad sets would each learn faster.`, step: 3 });
  if (conv && run.adSets.length === 1 && run.adSets[0].status !== "Active" && d.event === "purchase") out.push({ title: "Test optimising for add to cart", detail: `You're getting about ${run.adSets[0].eventsPerWeek} purchases a week. An earlier event gives the system more to learn from. Watch the cost per purchase.`, step: 1 });
  const an = run.placements.find((p) => p.id === "audience_network");
  if (conv && an && an.clicks > 20 && cpa(an) > cpa(run.totals) * 2) out.push({ title: "Exclude Audience Network", detail: `${an.clicks} clicks for RM${an.spend.toFixed(0)}, and ${an.results} ${run.resultLabel.toLowerCase()}.`, step: 4 });
  if (conv) {
    const spent = run.ads.filter((a) => a.spend > sc.targetCpa * 1.5);
    const worst = [...spent].sort((a, b) => cpa(b) - cpa(a))[0];
    if (spent.length > 1 && worst && cpa(worst) > cpa(run.totals) * 1.3) out.push({ title: `Replace “${worst.name}”`, detail: `${worst.results ? `It cost RM${cpa(worst).toFixed(0)} per result` : "It produced no results"}, against RM${cpa(run.totals).toFixed(0)} overall. Try a different angle.`, step: 5 });
  }
  if (new Set(run.ads.map((a) => a.angle)).size < 3) out.push({ title: "Test more angles", detail: "You ran fewer than three different ideas. Add a new reason to care, not a new colour.", step: 5 });
  if (run.qualified !== null && d.event === "instant_form") out.push({ title: "Compare lead quality", detail: `About ${run.qualified} of ${run.totals.results} leads look qualified, so each qualified lead cost RM${(run.totals.spend / Math.max(1, run.qualified)).toFixed(0)}. Try the website form and compare.`, step: 1 });
  if (conv && cpa(run.totals) < sc.targetCpa * 0.85 && run.totals.frequency < 3) out.push({ title: "Scale the budget by about 20%", detail: `Cost per result is under the RM${sc.targetCpa} target and frequency is healthy at ${run.totals.frequency.toFixed(1)}.`, step: 2 });
  return out;
}

export const newAdSet = (id: string, n: number, sc: MetaScenario): AdSet => ({
  id, name: `Ad set ${n}`, type: "advantage", interests: [], seed: sc.seeds[0].id, lookalike: 2, custom: sc.customs[0].id,
  region: "malaysia", ageMin: 18, ageMax: 65, gender: "all", excludeCustomers: false, weight: 50, ads: [],
});
export const newAd = (id: string, n: number): MetaAd => ({ id, name: `Ad ${n}`, format: "image", angle: "problem", primary: "", headline: "", cta: "Learn more" });

export function newMetaDraft(scenarioId: string): MetaDraft {
  const sc = getMetaScenario(scenarioId);
  return { scenarioId: sc.id, objective: sc.objective, event: sc.objective === "leads" ? "website_lead" : "purchase", budget: sc.suggestedBudget, days: 30, budgetMode: "campaign", adSets: [], excluded: [], valueRules: {}, step: 0 };
}
