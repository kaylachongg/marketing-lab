import { describe, expect, it } from "vitest";
import { getLesson } from "@/content/lessons";
import { getQuestion, PLACE_QUESTIONS, QUESTIONS } from "@/content/google-questions";
import { newGoogleDraft, simulateGoogle, STEPS } from "@/lib/sim/google";
import { GOOGLE_SCENARIOS } from "@/lib/sim/google-data";
import { makeAsk, nearly } from "@/lib/ask";
import { ownNumbers } from "@/lib/sim/own-numbers";
import { goodDraft } from "./fixtures";

const ask = makeAsk(QUESTIONS);
const top = (text: string) => { const [x] = ask(text); return x?.sure ? x.question.id : null; };

describe("Google Ads questions", () => {
  it("has unique ids and working links between questions, places and lessons", () => {
    expect(new Set(QUESTIONS.map((x) => x.id)).size).toBe(QUESTIONS.length);
    const linked = [...QUESTIONS.flatMap((x) => x.related), ...Object.values(PLACE_QUESTIONS).flat()];
    expect(linked.filter((id) => !getQuestion(id))).toEqual([]);
    expect(QUESTIONS.filter((x) => x.related.includes(x.id) || (x.lesson && !getLesson(x.lesson)))).toEqual([]);
    expect(STEPS.every((_, i) => i in PLACE_QUESTIONS)).toBe(true);
  });
  it.each(GOOGLE_SCENARIOS)("fills in clean numbers for $name at every stage", (sc) => {
    const d = goodDraft(sc.id);
    const run = simulateGoogle(d);
    const none = { ...run, totals: { impressions: 0, clicks: 0, cost: 0, conversions: 0, value: 0 }, rows: [] };
    for (const c of [{ sc, d: newGoogleDraft(sc.id) }, { sc, d, run }, { sc, d, run: { ...run, tracked: false } }, { sc, d, run: none }])
      for (const x of QUESTIONS) expect(x.here?.(c) ?? "", x.id).not.toMatch(/NaN|Infinity|undefined|null|–/);
  });
  it("finds each question from its own wording", () => {
    expect(QUESTIONS.filter((x) => top(x.q) !== x.id).map((x) => `${x.id} -> ${top(x.q)}`)).toEqual([]);
  });
  it.each([
    ["what does cpa mean", "cpa"], ["CPA?", "cpa"], ["whats a good ctr", "ctr"], ["cost per click", "cpc"],
    ["how much should I spend", "budget"], ["what's roas", "roas"], ["what is phrase match", "match-types"],
    ["why is my cpa so high", "cpa-too-high"], ["what does lost to rank mean", "impression-share"],
    ["is this real money", "real-money"], ["how many keywords do i need", "how-many-keywords"],
    ["what is a landing page", "landing-page"], ["i got clicks but no sales", "clicks-no-conversions"],
    ["what is a negative keywrod", "negatives"], ["conversoin rate", "conversion-rate"], ["what is margin", "margin"],
    ["how do i lower my cost per click", "lower-cpc"], ["why isn't my ad showing", "no-clicks"], ["what does 2.5x mean", "roas"], ["is 3% ctr ok", "ctr"], ["what is ad rank", "auction"], ["what is conversion", "conversion"], ["what is a lead", "conversion"], ["what is a bid", "bidding-strategy"], ["where does RM105 target cpa come from", "target-cpa"],
  ])("answers “%s”", (text, id) => expect(top(text)).toBe(id));
  it.each(["how do I bake bread", "best tiktok influencers in penang", "what is it", "???", "", "refund my subscription", "how do I run shopee ads"])("admits it has no answer for “%s”", (text) => expect(top(text)).toBeNull());
  it("forgives one slip in a long word but not a different short one", () => {
    expect(nearly("budgte", "budget")).toBe(true);
    expect(nearly("keywrod", "keyword")).toBe(true);
    expect(nearly("cpa", "cpc")).toBe(false);
    expect(nearly("bread", "broad")).toBe(false);
  });
});

describe("Own numbers", () => {
  it("matches the worked example in the bidding lesson", () => {
    const n = ownNumbers({ value: 1200, margin: 60, close: 20, rate: 5 })!;
    expect(n.most).toBeCloseTo(144);
    expect(n.target).toBeCloseTo(72);
    expect(n.click).toBeCloseTo(3.6);
    expect(n.budget).toBeCloseTo(1080);
  });
  it("waits for sensible input", () => {
    expect(ownNumbers({ value: 0, margin: 60, close: 20, rate: 5 })).toBeNull();
    expect(ownNumbers({ value: 100, margin: 160, close: 20, rate: 5 })).toBeNull();
  });
});
