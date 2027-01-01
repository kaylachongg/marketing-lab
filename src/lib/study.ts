import { ACADEMIES, homeAcademy } from "@/content/academies";
import { LESSONS } from "@/content/lessons";
import type { Academy, Lesson } from "@/lib/types";
import { ownRecord } from "@/lib/store/seed";
import type { Activity, AppState, LessonRecord } from "@/lib/store/state";

/** Same calendar day on the reader's own clock, so "today" turns over at local midnight. */
export const sameDay = (iso: string | undefined, now: Date) => !!iso && new Date(iso).toDateString() === now.toDateString();

export interface Covered {
  lesson: Lesson;
  rec: LessonRecord;
  /** Best date known for the last time it was studied. Missing on quiz scores saved before dates were kept. */
  at?: string;
}

export interface StudySummary {
  /** Lessons read to the end, answered or completed today, newest first. */
  today: Covered[];
  /** Simulations, missions and exercises finished today, newest first. */
  todayOther: Activity[];
  completed: number;
  total: number;
  /** Everything studied so far in curriculum order, grouped by academy. */
  covered: { academy: Academy; lessons: Covered[] }[];
  /** Example completions from the first visit that are left out of these numbers. */
  samples: number;
}

/** What the person has really studied. Sample data is never counted. */
export function studySummary(s: AppState, now = new Date()): StudySummary {
  const all = LESSONS.flatMap((lesson): Covered[] => {
    const rec = s.lessons[lesson.id] && ownRecord(lesson.id, s.lessons[lesson.id]);
    if (!rec) return [];
    const at = [rec.studiedAt, rec.completedAt].filter((d) => d !== undefined).sort().at(-1);
    return at || rec.quizBest !== undefined || rec.practiceBest !== undefined ? [{ lesson, rec, at }] : [];
  });
  const seen = new Set<string>();
  return {
    today: all.filter((c) => sameDay(c.at, now)).sort((a, b) => b.at!.localeCompare(a.at!)),
    todayOther: s.activity.filter((a) => {
      if (a.sample || !["simulation", "mission", "exercise"].includes(a.kind) || !sameDay(a.at, now) || seen.has(a.text)) return false;
      seen.add(a.text);
      return true;
    }),
    completed: all.filter((c) => c.rec.completedAt).length,
    total: LESSONS.length,
    covered: ACADEMIES.map((academy) => ({ academy, lessons: all.filter((c) => homeAcademy(c.lesson.id).slug === academy.slug) })).filter((g) => g.lessons.length),
    samples: LESSONS.filter((l) => s.lessons[l.id]?.sample).length,
  };
}
