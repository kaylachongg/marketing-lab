import type { Mission } from "@/content/missions";
import type { MissionRecord } from "@/lib/store/state";

export const MIN_ANSWER = 150;
export const emptyRecord = (): MissionRecord => ({ decisions: {}, allocation: {}, answers: {}, attempts: 0 });

export const allocated = (m: Mission, r: MissionRecord) => (m.allocation?.lines ?? []).reduce((t, l) => t + (r.allocation[l.id] || 0), 0);

/** What's still missing before the mission can be submitted. */
export function missing(m: Mission, r: MissionRecord): string[] {
  const out: string[] = [];
  const open = m.decisions.filter((d) => r.decisions[d.id] === undefined).length;
  if (open) out.push(`${open} decision${open > 1 ? "s" : ""} to make`);
  if (m.allocation && allocated(m, r) !== m.allocation.total) out.push("the budget must add up to the total");
  const short = m.tasks.filter((t) => (r.answers[t.id] ?? "").trim().length < MIN_ANSWER).length;
  if (short) out.push(`${short} written task${short > 1 ? "s" : ""} under ${MIN_ANSWER} characters`);
  return out;
}

/** 1 inside the sensible range, falling to 0 as the amount drifts away by up to half of the range's upper end. */
export function lineScore(v: number, min: number, max: number): number {
  if (v >= min && v <= max) return 1;
  const off = v < min ? min - v : v - max;
  const room = max * 0.5;
  return room > 0 ? Math.max(0, 1 - off / room) : 0;
}

export function scoreMission(m: Mission, r: MissionRecord) {
  const mean = (v: number[]) => (v.length ? v.reduce((a, b) => a + b, 0) / v.length : 0);
  const decisions = mean(m.decisions.map((d) => d.options[r.decisions[d.id]]?.score ?? 0));
  const budget = m.allocation ? mean(m.allocation.lines.map((l) => lineScore(r.allocation[l.id] || 0, l.min, l.max))) : null;
  const covered = m.tasks.map((t) => t.checks.map((c) => new RegExp(c.re, "i").test(r.answers[t.id] ?? "")));
  const written = mean(covered.map((c) => mean(c.map(Number))));
  const total = budget === null ? 0.5 * decisions + 0.5 * written : 0.4 * decisions + 0.2 * budget + 0.4 * written;
  return { decisions, budget, written, covered, total };
}
