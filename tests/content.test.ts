import { existsSync } from "node:fs";
import { expect, test } from "vitest";
import { AI_LESSONS } from "@/content/ai-lab";
import { AI_AUDIT_FINDINGS, AI_TRAFFIC, BOT_LOG, PROMPT_CHECKS, presence } from "@/content/ai-visibility";
import { ACADEMIES, academyLessons } from "@/content/academies";
import { CAREERS } from "@/content/careers";
import { ANALYTICS_MODULES, ANALYTICS_TOOLS } from "@/content/datasets";
import { getLesson, LESSONS } from "@/content/lessons";
import { getMission, MISSIONS } from "@/content/missions";
import { AUDIT_FINDINGS, INTENT_EXERCISE, CRAWL_EXERCISE, GSC_EXERCISE, SEO_EXERCISES, SEO_MODULES } from "@/content/seo-exercises";
import { getSkill, SKILLS } from "@/content/skills";

const unique = (v: string[]) => expect(new Set(v).size).toBe(v.length);
const ROUTES: Record<string, string[]> = {
  "/ads-lab": ["", "google", "meta"], "/missions": ["", ...MISSIONS.map((m) => m.id)], "/seo-lab": ["", ...SEO_EXERCISES.map((e) => e.id)], "/analytics": ["", ...ANALYTICS_TOOLS.map((t) => t.id)], "/academies": ["", ...ACADEMIES.map((a) => a.slug)],
};
function route(href: string) {
  const [, top, sub = ""] = href.split("#")[0].split("/");
  if (ROUTES[`/${top}`]) expect(ROUTES[`/${top}`], href).toContain(sub);
  else expect(existsSync(`src/app/${top}/page.tsx`), href).toBe(true);
}

test("ids are unique", () => {
  for (const list of [LESSONS, MISSIONS, CAREERS, SKILLS]) unique(list.map((x) => x.id));
  unique(ACADEMIES.map((a) => a.slug));
  expect(ACADEMIES).toHaveLength(12);
});

test("every lesson is complete, reachable and has valid questions", () => {
  const inPaths = new Set(ACADEMIES.flatMap(academyLessons));
  for (const l of LESSONS) {
    expect(inPaths.has(l.id), `${l.id} is in a path`).toBe(true);
    expect(getSkill(l.skill), l.id).toBeDefined();
    expect(l.body.length, l.id).toBeGreaterThan(600);
    expect(l.quiz.length, l.id).toBeGreaterThanOrEqual(2);
    for (const q of l.quiz) expect(q.options[q.answer], l.id).toBeDefined();
    if (l.tool) route(l.tool.href);
  }
});

test("sort exercises point to real categories", () => {
  for (const ex of [...LESSONS.flatMap((l) => (l.practice ? [l.practice] : [])), INTENT_EXERCISE, CRAWL_EXERCISE, GSC_EXERCISE]) for (const [text, c] of ex.items) expect(ex.categories[c], text).toBeDefined();
});

test("all references resolve", () => {
  const lessons = [...ACADEMIES.flatMap(academyLessons), ...CAREERS.flatMap((c) => c.lessons), ...SEO_MODULES.map((m) => m.lesson), ...ANALYTICS_MODULES.map((m) => m.lesson), ...AI_LESSONS];
  for (const id of lessons) expect(getLesson(id), id).toBeDefined();
  for (const id of CAREERS.flatMap((c) => c.missions)) expect(getMission(id), id).toBeDefined();
  for (const id of [...CAREERS.flatMap((c) => Object.keys(c.skills)), ...MISSIONS.flatMap((m) => m.skills), ...ACADEMIES.flatMap((a) => a.skills)]) expect(getSkill(id), id).toBeDefined();
  for (const m of MISSIONS) if (m.tool) route(m.tool.href);
  expect(SEO_MODULES).toHaveLength(16);
  expect(ANALYTICS_MODULES).toHaveLength(11);
  unique(AUDIT_FINDINGS.map((f) => f.id));
});

test("AI visibility audit data is consistent", () => {
  unique(AI_AUDIT_FINDINGS.map((f) => f.id));
  for (const f of AI_AUDIT_FINDINGS) expect(f.fix === "", f.id).toBe(f.answer === "none");
  for (const b of BOT_LOG) expect(b.ok + b.blocked, b.bot).toBe(b.requests);
  for (const t of AI_TRAFFIC) expect(t.trials, t.source).toBeLessThanOrEqual(t.sessions);
  expect(presence(true).total + presence(false).total).toBe(PROMPT_CHECKS.length * 4);
});
