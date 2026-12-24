import { lessonHref } from "@/content/academies";
import { LESSONS } from "@/content/lessons";
import { MISSIONS } from "@/content/missions";
import type { AppState, EvidenceKind } from "@/lib/store/state";

export interface Evidence { id: string; label: string; detail: string; at: string; href: string; kind: EvidenceKind | "lesson" }

/** Everything recorded for one skill. Shown beside the self-rating, and never used to change it. */
export function evidenceFor(s: AppState, skill: string): Evidence[] {
  const pc = (v?: number) => (v === undefined ? "" : `, best quiz ${Math.round(v * 100)}%`);
  return [
    ...LESSONS.filter((l) => l.skill === skill && s.lessons[l.id]?.completedAt).map((l) => ({ id: l.id, label: l.title, detail: `Lesson completed${pc(s.lessons[l.id].quizBest)}${s.lessons[l.id].sample ? " (sample data)" : ""}`, at: s.lessons[l.id].completedAt!, href: lessonHref(l.id), kind: "lesson" as const })),
    ...MISSIONS.filter((m) => m.skills.includes(skill) && s.missions[m.id]?.submittedAt).map((m) => ({ id: m.id, label: m.title, detail: `Mission scored ${Math.round((s.missions[m.id].score ?? 0) * 100)}%`, at: s.missions[m.id].submittedAt!, href: `/missions/${m.id}`, kind: "simulated" as const })),
    ...s.portfolio.filter((p) => p.skills.includes(skill)).map((p) => ({ id: p.id, label: p.title, detail: p.type, at: p.createdAt, href: "/portfolio", kind: p.kind })),
  ].sort((a, b) => b.at.localeCompare(a.at));
}
