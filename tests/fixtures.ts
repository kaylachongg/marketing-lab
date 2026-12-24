import { newGoogleDraft, newGroup, type GoogleDraft } from "@/lib/sim/google";
import { getGoogleScenario } from "@/lib/sim/google-data";

/** A competent campaign: one group per theme, matching pages, relevant ads, sensible settings. */
export function goodDraft(id: string): GoogleDraft {
  const sc = getGoogleScenario(id);
  const d = newGoogleDraft(id);
  d.groups = sc.themes.map((t) => {
    const terms = sc.terms.filter((x) => x.theme === t.id && x.kind === "core");
    const g = newGroup(t.id, t.label, t.id, terms[0].cpc);
    g.keywords = terms.map((x) => ({ text: x.t, match: "phrase" as const }));
    g.headlines = [...terms.map((x) => x.t.slice(0, 30)), "Book a Free Demo Today", "Rated 4.8 by 300 Customers", "Prices From RM49"];
    g.descriptions = ["Clear pricing and quick replies.", "Local support in BM and English.", "Trusted across Malaysia.", "Start today in minutes."];
    return g;
  });
  d.negatives = sc.terms.filter((x) => x.hint).map((x) => ({ text: x.hint!, match: "broad" as const }));
  return { ...d, strategy: "max_conversions", tracking: true, presenceOnly: true, displayNetwork: false, searchPartners: false, location: id === "sejukair" ? "klang" : "malaysia" };
}

/** A typical first attempt: broad keywords, one ad group, homepage, default settings. */
export function naiveDraft(id: string): GoogleDraft {
  const sc = getGoogleScenario(id);
  const d = newGoogleDraft(id);
  const g = newGroup("all", "Everything", "home", 3);
  g.keywords = sc.themes.map((t) => ({ text: sc.terms.find((x) => x.theme === t.id)!.t, match: "broad" as const }));
  g.headlines = ["Welcome to Our Website", "Quality You Can Trust", "Best Service"];
  g.descriptions = ["We are the best.", "Contact us today."];
  return { ...d, groups: [g], tracking: true };
}
