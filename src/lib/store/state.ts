import type { Dimension, Level } from "@/lib/types";
import type { GoogleDraft, GoogleRun } from "@/lib/sim/google";
import type { MetaDraft, MetaRun } from "@/lib/sim/meta";

export const STATE_VERSION = 1;

export interface SkillRating {
  knowledge: Level;
  execution: Level;
  analysis: Level;
  decision: Level;
  note: string;
  updatedAt: string;
  /** "estimate" = pre-filled from the background Kayla described; "self" = rated by her. */
  source: "estimate" | "self";
}

export interface LessonRecord {
  completedAt?: string;
  /** Last time it was read to the end, answered or completed. Missing on records saved before Jan 2027. */
  studiedAt?: string;
  quizBest?: number;
  practiceBest?: number;
  sample?: boolean;
}

export interface MissionRecord {
  decisions: Record<string, number>;
  allocation: Record<string, number>;
  answers: Record<string, string>;
  submittedAt?: string;
  score?: number;
  attempts: number;
}

export interface Goal {
  id: string;
  text: string;
  due: string;
  done: boolean;
  sample?: boolean;
}

/**
 * simulated    – made inside a MarketingLab simulator or mission with invented data
 * practice     – a real skill applied to sample data (audits, reports, SQL)
 * professional – real work for a real employer or client, added by hand
 */
export type EvidenceKind = "simulated" | "practice" | "professional";

export interface PortfolioItem {
  id: string;
  title: string;
  kind: EvidenceKind;
  type: string;
  skills: string[];
  summary: string;
  details: { label: string; value: string }[];
  reflection: string;
  link?: string;
  createdAt: string;
  sample?: boolean;
}

export interface Activity {
  id: string;
  at: string;
  kind: "lesson" | "simulation" | "mission" | "exercise" | "portfolio" | "skill";
  text: string;
  href?: string;
  sample?: boolean;
}

export interface SavedGoogle {
  id: string;
  name: string;
  draft: GoogleDraft;
  runs: GoogleRun[];
  /** The beginner guide shows unless this is set. */
  hideGuide?: boolean;
}
export interface SavedMeta {
  id: string;
  name: string;
  draft: MetaDraft;
  runs: MetaRun[];
}

export interface AppState {
  version: number;
  profile: { name: string; targetRole: string };
  lessons: Record<string, LessonRecord>;
  exercises: Record<string, { best: number; at: string }>;
  skills: Record<string, SkillRating>;
  missions: Record<string, MissionRecord>;
  google: SavedGoogle | null;
  meta: SavedMeta | null;
  goals: Goal[];
  portfolio: PortfolioItem[];
  activity: Activity[];
}

export const emptyState = (): AppState => ({
  version: STATE_VERSION,
  profile: { name: "Kayla", targetRole: "performance-marketer" },
  lessons: {},
  exercises: {},
  skills: {},
  missions: {},
  google: null,
  meta: null,
  goals: [],
  portfolio: [],
  activity: [],
});

/** Accepts anything read from storage or an import file. Returns null when it isn't MarketingLab data. */
export function parseState(raw: unknown): AppState | null {
  if (typeof raw !== "object" || raw === null) return null;
  const r = raw as Record<string, unknown>;
  if (r.version !== STATE_VERSION) return null;
  const base = emptyState();
  const isObj = (v: unknown) => typeof v === "object" && v !== null && !Array.isArray(v);
  for (const key of ["profile", "lessons", "exercises", "skills", "missions"] as const) if (!isObj(r[key])) return null;
  for (const key of ["goals", "portfolio", "activity"] as const) if (!Array.isArray(r[key])) return null;
  for (const key of ["google", "meta"] as const) if (r[key] !== null && r[key] !== undefined && !isObj(r[key])) return null;
  return { ...base, ...(r as unknown as AppState), profile: { ...base.profile, ...(r.profile as object) } };
}

export const averageLevel = (r: SkillRating | undefined): number | null => {
  if (!r) return null;
  const rated = (["knowledge", "execution", "analysis", "decision"] as Dimension[]).map((d) => r[d]);
  if (rated.every((v) => v === 0)) return null;
  // Not-assessed dimensions count as 0, so a skill that is only understood in theory scores low.
  return rated.reduce<number>((a, b) => a + b, 0) / rated.length;
};
