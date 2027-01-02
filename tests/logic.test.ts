import { expect, test } from "vitest";
import { AI_AUDIT_FINDINGS } from "@/content/ai-visibility";
import { AUDIT_FINDINGS, scoreAudit } from "@/content/seo-exercises";
import { REVIEW_DRAFT } from "@/content/ai-lab";
import { MISSIONS, type Mission } from "@/content/missions";
import { buildPrompt, EMPTY_BRIEF, EXAMPLE_BRIEF, scoreReview } from "@/lib/ai";
import { abTest, sampleSize, weights } from "@/lib/analytics";
import { emptyRecord, lineScore, missing, scoreMission } from "@/lib/missions";
import { portfolioMarkdown, safeLink } from "@/lib/portfolio";
import { readiness, recommended } from "@/lib/progress";
import { hasSamples, seedState, withoutSamples } from "@/lib/store/seed";
import { parseState, type MissionRecord, type PortfolioItem } from "@/lib/store/state";

const model = (m: Mission): MissionRecord => ({
  ...emptyRecord(),
  decisions: Object.fromEntries(m.decisions.map((d) => [d.id, d.options.findIndex((o) => o.score === 1)])),
  answers: Object.fromEntries(m.tasks.map((t) => [t.id, t.model])),
  allocation: Object.fromEntries((m.allocation?.lines ?? []).map((l) => [l.id, (l.min + l.max) / 2])),
});

test.each(MISSIONS.map((m) => [m.id, m] as const))("%s: the model answer passes its own checks", (_, m) => {
  const r = scoreMission(m, model(m));
  m.tasks.forEach((t, i) => t.checks.forEach((c, j) => expect(r.covered[i][j], `${t.id}: ${c.label}`).toBe(true)));
  expect(r.total).toBeCloseTo(1);
  for (const d of m.decisions) expect(d.options.filter((o) => o.score === 1), d.id).toHaveLength(1);
  if (m.allocation) {
    const sum = (k: "min" | "max") => m.allocation!.lines.reduce((t, l) => t + l[k], 0);
    expect(sum("min")).toBeLessThanOrEqual(m.allocation.total);
    expect(sum("max")).toBeGreaterThanOrEqual(m.allocation.total);
  }
  expect(scoreMission(m, emptyRecord()).decisions).toBe(0);
  expect(missing(m, emptyRecord()).length).toBeGreaterThan(1);
});

test("budget lines lose points gradually, and a zero line allows nothing", () => {
  expect(lineScore(500, 400, 600)).toBe(1);
  expect(lineScore(750, 400, 600)).toBe(0.5);
  expect(lineScore(5000, 400, 600)).toBe(0);
  expect(lineScore(1, 0, 0)).toBe(0);
});

test("attribution weights add up to 1", () => {
  for (const m of ["last", "first", "linear", "decay", "position"] as const) for (const n of [1, 2, 3, 6]) expect(weights(n, m).reduce((a, b) => a + b, 0)).toBeCloseTo(1);
});

test("A/B maths matches known values", () => {
  const r = abTest(1000, 100, 1000, 130);
  expect(r.p).toBeCloseTo(0.0355, 3);
  expect(abTest(1000, 100, 1000, 100).p).toBeCloseTo(1, 5);
  expect(abTest(1000, 100, 2000, 200).badSplit).toBe(true);
  expect(sampleSize(0.1, 0.2)).toBeGreaterThan(3800);
  expect(sampleSize(0.1, 0.2)).toBeLessThan(3900);
});

test("audit and AI review scoring", () => {
  expect(scoreAudit(Object.fromEntries(AUDIT_FINDINGS.map((f) => [f.id, f.answer])))).toBe(1);
  expect(scoreAudit(Object.fromEntries(AI_AUDIT_FINDINGS.map((f) => [f.id, f.answer])), AI_AUDIT_FINDINGS)).toBe(1);
  expect(scoreReview(REVIEW_DRAFT.parts.filter((p) => p.issue).map((p) => p.id))).toBe(1);
  expect(scoreReview([])).toBe(0.5);
});

test("prompt builder leaves out empty parts and keeps the guardrails", () => {
  expect(buildPrompt(EMPTY_BRIEF)).not.toContain("AUDIENCE");
  const p = buildPrompt(EXAMPLE_BRIEF);
  expect(p).toContain("- A 150 g bag costs RM35");
  expect(p).toContain("[NEEDS INPUT]");
});

test("finishing every recommended lesson never changes a skill rating or readiness", () => {
  const s = seedState();
  const before = readiness(s, "performance-marketer");
  const next = { ...s, lessons: { ...s.lessons, ...Object.fromEntries(recommended(s, 10).map((r) => [r.id, { completedAt: "2026-12-01", quizBest: 1 }])) } };
  expect(next.skills).toEqual(s.skills);
  expect(readiness(next, "performance-marketer")).toBe(before);
});

test("clearing samples keeps the person's own work", () => {
  const s = seedState();
  s.lessons.mine = { completedAt: "2026-12-01" };
  const c = withoutSamples(s);
  expect(hasSamples(c)).toBe(false);
  expect(c.lessons.mine).toBeDefined();
  expect(c.skills).toEqual(s.skills);
});

test("backups round-trip and anything else is rejected", () => {
  const s = seedState();
  expect(parseState(JSON.parse(JSON.stringify(s)))).toEqual(s);
  for (const bad of [null, 3, {}, { version: 1 }, { ...s, version: 99 }, { ...s, goals: {} }]) expect(parseState(bad)).toBeNull();
});

test("portfolio export separates and labels simulated work", () => {
  const item = (kind: PortfolioItem["kind"], title: string): PortfolioItem => ({ id: title, title, kind, type: "Campaign", skills: ["email"], summary: "", details: [], reflection: "", createdAt: "2026-12-01T00:00:00Z" });
  const md = portfolioMarkdown("K", [item("simulated", "Sim"), item("professional", "Real")]);
  expect(md.indexOf("### Real")).toBeLessThan(md.indexOf("## Simulated exercise"));
  expect(md.split("### Sim")[1]).toContain("**Simulated exercise**");
  expect(safeLink("javascript:alert(1)")).toBe(false);
  expect(safeLink("https://example.com/a")).toBe(true);
});
