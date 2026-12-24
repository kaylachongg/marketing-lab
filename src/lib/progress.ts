import { ACADEMIES, academyLessons } from "@/content/academies";
import { getCareer } from "@/content/careers";
import { LESSONS } from "@/content/lessons";
import { SKILLS } from "@/content/skills";
import type { Academy, LearningPath, Skill } from "@/lib/types";
import { averageLevel, type AppState } from "@/lib/store/state";

export const isDone = (s: AppState, id: string) => !!s.lessons[id]?.completedAt;
export const share = (s: AppState, ids: string[]) => (ids.length ? ids.filter((id) => isDone(s, id)).length / ids.length : 0);
export const overall = (s: AppState) => share(s, LESSONS.map((l) => l.id));
export const academyProgress = (s: AppState, a: Academy) => share(s, academyLessons(a));

export interface PathProgress {
  academy: Academy;
  path: LearningPath;
  done: number;
  next: string;
}

/** Paths that are started but not finished, most complete first. */
export function activePaths(s: AppState): PathProgress[] {
  return ACADEMIES.flatMap((academy) =>
    academy.paths.map((path) => ({ academy, path, done: share(s, path.lessons), next: path.lessons.find((id) => !isDone(s, id)) ?? "" })),
  )
    .filter((p) => p.done > 0 && p.done < 1)
    .sort((a, b) => b.done - a.done);
}

export const skillLevel = (s: AppState, id: string) => averageLevel(s.skills[id]);

/** Mean of the skills in a discipline. Skills not yet assessed count as 0 once at least one is assessed. */
export function academyLevel(s: AppState, a: Academy): number | null {
  const own = SKILLS.filter((k) => k.academy === a.slug).map((k) => skillLevel(s, k.id));
  if (own.every((v) => v === null)) return null;
  return own.reduce<number>((sum, v) => sum + (v ?? 0), 0) / own.length;
}

export interface Gap {
  skill: Skill;
  level: number;
  target: number;
  gap: number;
}

export function gapsFor(s: AppState, roleId = s.profile.targetRole): Gap[] {
  const role = getCareer(roleId);
  if (!role) return [];
  return Object.entries(role.skills)
    .map(([id, target]) => {
      const level = skillLevel(s, id) ?? 0;
      return { skill: SKILLS.find((k) => k.id === id)!, level, target, gap: Math.max(0, target - level) };
    })
    .sort((a, b) => b.gap - a.gap);
}

/** Share of the target role's required levels that are met, capped per skill. */
export function readiness(s: AppState, roleId: string): number {
  const gaps = gapsFor(s, roleId);
  const need = gaps.reduce((t, g) => t + g.target, 0);
  return need ? gaps.reduce((t, g) => t + Math.min(g.level, g.target), 0) / need : 0;
}

export function strengths(s: AppState) {
  return SKILLS.map((skill) => ({ skill, level: skillLevel(s, skill.id) ?? 0 }))
    .filter((x) => x.level >= 3)
    .sort((a, b) => b.level - a.level);
}

/** Next lessons: one for each of the biggest gaps in the target role, then the next step of active paths. */
export function recommended(s: AppState, limit = 4): { id: string; reason: string }[] {
  const out: { id: string; reason: string }[] = [];
  const add = (id: string | undefined, reason: string) => {
    if (id && out.length < limit && !out.some((o) => o.id === id)) out.push({ id, reason });
  };
  const active = activePaths(s);
  for (const g of gapsFor(s)) {
    if (g.gap <= 0) continue;
    const inPath = active.find((p) => LESSONS.find((l) => l.id === p.next)?.skill === g.skill.id);
    add(inPath?.next ?? LESSONS.find((l) => l.skill === g.skill.id && !isDone(s, l.id))?.id, `Closes your ${g.skill.name} gap`);
  }
  for (const p of active) add(p.next, `Next in ${p.path.title}`);
  for (const l of LESSONS) if (!isDone(s, l.id)) add(l.id, "Not started yet");
  return out;
}
