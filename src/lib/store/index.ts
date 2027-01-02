"use client";

import { useSyncExternalStore } from "react";
import { uid } from "@/lib/format";
import { getRepository, type ProgressRepository } from "./repository";
import { ownRecord, seedState } from "./seed";
import { emptyState, type Activity, type AppState, type PortfolioItem } from "./state";

interface Snapshot {
  ready: boolean;
  state: AppState;
  error: string | null;
}

const initial: Snapshot = { ready: false, state: emptyState(), error: null };
let snapshot = initial;
let repo: ProgressRepository | null = null;
const listeners = new Set<() => void>();

function set(next: Partial<Snapshot>) {
  snapshot = { ...snapshot, ...next };
  listeners.forEach((l) => l());
}

async function persist() {
  try {
    await repo?.save(snapshot.state);
    if (snapshot.error?.startsWith("Changes")) set({ error: null });
  } catch {
    set({ error: "Changes aren't being saved: this browser's storage is full or blocked. Export a copy from Settings so you don't lose work." });
  }
}

function start() {
  if (repo) return;
  repo = getRepository();
  repo.onExternalChange((state) => set({ state, ready: true }));
  repo.load().then(
    (state) => {
      set({ state: state ?? seedState(), ready: true });
      if (!state) void persist();
    },
    (e: Error) => {
      set({ state: seedState(), ready: true, error: e.message || "Saved progress could not be opened, so a fresh workspace was started." });
    },
  );
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  start();
  return () => listeners.delete(cb);
}

/** `ready` is false on the server and until storage has been read, so pages can show a loading state. */
export const useStore = () => useSyncExternalStore(subscribe, () => snapshot, () => initial);

export function update(fn: (s: AppState) => AppState) {
  if (!snapshot.ready) return;
  set({ state: fn(snapshot.state) });
  void persist();
}

export const dismissError = () => set({ error: null });
export const storageLabel = () => repo?.label ?? "This browser";

export const log = (s: AppState, entry: Omit<Activity, "id" | "at">): AppState => ({
  ...s,
  activity: [{ ...entry, id: uid(), at: new Date().toISOString() }, ...s.activity].slice(0, 100),
});

export function completeLesson(id: string, title: string, href: string) {
  update((s) => {
    const prev = s.lessons[id];
    if (prev?.completedAt) return s;
    const now = new Date().toISOString();
    const next = { ...s, lessons: { ...s.lessons, [id]: { ...prev, completedAt: now, studiedAt: now } } };
    return log(next, { kind: "lesson", text: `Completed “${title}”`, href });
  });
}

export function reopenLesson(id: string) {
  update((s) => ({ ...s, lessons: { ...s.lessons, [id]: { ...s.lessons[id], completedAt: undefined, sample: undefined } } }));
}

/** Real study on a sample lesson replaces the example data, so the record is the person's own from then on. */
const own = (s: AppState, id: string) => (s.lessons[id] && ownRecord(id, s.lessons[id])) ?? {};

export function recordStudied(id: string) {
  update((s) => ({ ...s, lessons: { ...s.lessons, [id]: { ...own(s, id), studiedAt: new Date().toISOString() } } }));
}

export function recordLessonScore(id: string, field: "quizBest" | "practiceBest", score: number) {
  update((s) => {
    const prev = own(s, id);
    return { ...s, lessons: { ...s.lessons, [id]: { ...prev, studiedAt: new Date().toISOString(), [field]: Math.max(prev[field] ?? 0, score) } } };
  });
}

export function recordExercise(id: string, title: string, score: number, href: string) {
  update((s) => {
    const prev = s.exercises[id];
    const next = { ...s, exercises: { ...s.exercises, [id]: { best: Math.max(prev?.best ?? 0, score), at: new Date().toISOString() } } };
    return log(next, { kind: "exercise", text: `Scored ${Math.round(score * 100)}% on “${title}”`, href });
  });
}

export function addPortfolio(item: Omit<PortfolioItem, "id" | "createdAt">): string {
  const id = uid();
  update((s) =>
    log(
      { ...s, portfolio: [{ ...item, id, createdAt: new Date().toISOString() }, ...s.portfolio] },
      { kind: "portfolio", text: `Saved “${item.title}” to your portfolio`, href: "/portfolio" },
    ),
  );
  return id;
}
