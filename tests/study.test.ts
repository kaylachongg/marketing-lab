import { expect, test } from "vitest";
import { LESSONS } from "@/content/lessons";
import { hasSamples, seedState, withoutSamples } from "@/lib/store/seed";
import { emptyState, parseState } from "@/lib/store/state";
import { studySummary } from "@/lib/study";

const now = new Date(2027, 0, 2, 9);
const at = (d: number, h: number) => new Date(2027, 0, d, h).toISOString();

test("sample lessons are never counted as studied", () => {
  const r = studySummary(seedState());
  expect([r.today.length, r.todayOther.length, r.completed, r.covered.length, r.samples]).toEqual([0, 0, 0, 0, 5]);
});

test("today follows the local day, and progress saved before dates were kept still shows", () => {
  const s = emptyState();
  s.lessons = {
    "gads-auction": { completedAt: at(1, 23), studiedAt: at(1, 23), quizBest: 1 },
    "gads-structure": { completedAt: at(1, 10), studiedAt: at(2, 0) },
    "seo-intent": { completedAt: at(2, 8) },
    "seo-fundamentals": { quizBest: 1 / 3 },
    "removed-lesson": { completedAt: at(2, 8) },
    "crm-lifecycle-map": { completedAt: undefined },
  };
  s.activity = [
    { id: "1", at: at(2, 8), kind: "simulation", text: "Ran" },
    { id: "2", at: at(2, 7), kind: "simulation", text: "Ran" },
    { id: "3", at: at(2, 8), kind: "lesson", text: "Completed" },
    { id: "4", at: at(1, 8), kind: "mission", text: "Old" },
  ];
  const r = studySummary(parseState(JSON.parse(JSON.stringify(s)))!, now);
  expect(r.today.map((c) => c.lesson.id)).toEqual(["seo-intent", "gads-structure"]);
  expect(r.todayOther.map((a) => a.id)).toEqual(["1"]);
  expect([r.completed, r.total]).toEqual([3, LESSONS.length]);
  expect(r.covered.flatMap((g) => g.lessons.map((c) => c.lesson.id)).sort()).toEqual(["gads-auction", "gads-structure", "seo-fundamentals", "seo-intent"]);
});

test("own scores on a sample lesson survive clearing the samples", () => {
  const s = seedState();
  s.lessons["gads-structure"] = { ...s.lessons["gads-structure"], quizBest: 1, practiceBest: 0.5 };
  expect(studySummary(s).covered[0].lessons[0].rec).toEqual({ quizBest: 1, practiceBest: 0.5 });
  const cleared = withoutSamples(s);
  expect(cleared.lessons).toEqual({ "gads-structure": { quizBest: 1, practiceBest: 0.5 } });
  expect(hasSamples(cleared)).toBe(false);
});
