import type { Level } from "@/lib/types";
import { emptyState, type AppState, type SkillRating } from "./state";

const ago = (days: number) => new Date(Date.now() - days * 864e5).toISOString();
const ahead = (days: number) => new Date(Date.now() + days * 864e5).toISOString().slice(0, 10);

const rating = (k: Level, e: Level, a: Level, d: Level, note: string): SkillRating => ({
  knowledge: k, execution: e, analysis: a, decision: d, note, updatedAt: ago(0), source: "estimate",
});

const CRM_NOTE = "Starting estimate from your 5+ years in CRM and lifecycle marketing. Adjust it if it's off.";
const GAP_NOTE = "Starting estimate: you listed this as a learning gap. Rate it once you have evidence.";

/** First-run workspace: estimates from Kayla's stated background plus clearly flagged sample activity. */
export function seedState(): AppState {
  const s = emptyState();
  s.skills = {
    lifecycle: rating(4, 4, 4, 4, CRM_NOTE),
    email: rating(5, 4, 4, 4, CRM_NOTE),
    segmentation: rating(4, 4, 4, 4, CRM_NOTE),
    automation: rating(4, 4, 3, 4, CRM_NOTE),
    "martech-ops": rating(4, 4, 3, 3, "Starting estimate from your work with Salesforce, HubSpot, ActiveCampaign, Mailchimp, Higher Logic and iMIS."),
    strategy: rating(3, 3, 3, 3, "Starting estimate from your marketing degree and campaign work."),
    brand: rating(3, 2, 2, 2, "Starting estimate from your marketing degree."),
    copywriting: rating(3, 3, 2, 3, "Starting estimate from writing email campaigns."),
    reporting: rating(3, 3, 3, 3, "Starting estimate from your campaign reporting."),
    commercial: rating(3, 2, 2, 2, "Starting estimate from your management major."),
    "google-ads": rating(1, 0, 0, 0, GAP_NOTE),
    "meta-ads": rating(1, 0, 0, 0, GAP_NOTE),
    "keyword-research": rating(1, 0, 0, 0, GAP_NOTE),
    "ga4-gtm": rating(1, 1, 0, 0, GAP_NOTE),
    cro: rating(1, 1, 0, 0, GAP_NOTE),
    "ai-marketing": rating(1, 1, 0, 0, GAP_NOTE),
  };
  const done = (id: string, days: number, quiz: number) => (s.lessons[id] = { completedAt: ago(days), quizBest: quiz, sample: true });
  done("gads-auction", 6, 1);
  done("gads-structure", 4, 2 / 3);
  done("seo-fundamentals", 9, 1);
  done("seo-intent", 2, 1);
  done("crm-lifecycle-map", 12, 1);
  s.goals = [
    { id: "g1", text: "Launch a first simulated Google Ads campaign", due: ahead(5), done: false, sample: true },
    { id: "g2", text: "Finish the SEO audit exercise", due: ahead(12), done: false, sample: true },
    { id: "g3", text: "Submit the RM3,000 Meta Ads mission", due: ahead(21), done: false, sample: true },
  ];
  s.activity = [
    { id: "a1", at: ago(2), kind: "lesson", text: "Completed “Search intent”", href: "/academies/seo-sem/seo-intent", sample: true },
    { id: "a2", at: ago(4), kind: "lesson", text: "Completed “Account and campaign structure”", href: "/academies/performance-advertising/gads-structure", sample: true },
    { id: "a3", at: ago(6), kind: "lesson", text: "Scored 100% on “How the Google Ads auction works”", href: "/academies/performance-advertising/gads-auction", sample: true },
  ];
  return s;
}

export function withoutSamples(s: AppState): AppState {
  return {
    ...s,
    lessons: Object.fromEntries(Object.entries(s.lessons).filter(([, r]) => !r.sample)),
    goals: s.goals.filter((g) => !g.sample),
    activity: s.activity.filter((a) => !a.sample),
    portfolio: s.portfolio.filter((p) => !p.sample),
  };
}

export const hasSamples = (s: AppState) =>
  Object.values(s.lessons).some((r) => r.sample) || s.goals.some((g) => g.sample) || s.activity.some((a) => a.sample) || s.portfolio.some((p) => p.sample);
