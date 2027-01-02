import type { Question } from "@/content/google-questions";
import { LESSONS } from "@/content/lessons";
import { ALL_QUESTIONS } from "@/content/lesson-questions";
import { slug } from "./format";
import { stem, tokens } from "./sim/google";

/** Words that carry no topic, so they can't decide a match. */
const FILLER = new Set("a about add am an and any are as at be been but by can cant could did do does doesnt dont explain for from get give go google ads ad had has have help how i if im in into is isnt it its just know like many mean meaning means me much my need not of ok on one or our per please really should so some tell than that the their them then there these they thing this those to understand up us use want was we were what whats when where which who why will with work would you your".split(" ").map(stem));

/** Topic words only. Numbers are dropped, except “2.5x”, which always means a return. */
export const askWords = (text: string) => [...new Set(tokens(text.replace(/['’]/g, "")).map((w) => (/^\d+x$/.test(w) ? "roas" : w)).filter((w) => !/^(rm)?\d+$/.test(w)).map(stem).filter((w) => !FILLER.has(w)))];

/** One slip in a longer word, such as a missing, extra, wrong or swapped letter. */
export function nearly(a: string, b: string): boolean {
  if (a === b) return true;
  if (Math.min(a.length, b.length) < 6 || Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  const [x, y] = [a.slice(i), b.slice(i)];
  return x.slice(1) === y || x === y.slice(1) || x.slice(1) === y.slice(1) || (x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2));
}

const plain = (s: string) => ` ${tokens(s.replace(/['’]/g, "")).join(" ")} `;

/** Rare words say more about the topic. A word that appears nowhere counts most, so it pulls a match down. */
function vocabulary(docs: string[][]) {
  const seen = new Map<string, number>();
  for (const d of docs) for (const w of new Set(d)) seen.set(w, (seen.get(w) ?? 0) + 1);
  return {
    weight: (w: string) => Math.log(1 + docs.length / (seen.get(w) ?? 0.5)),
    read: (text: string) => [...new Set(askWords(text).map((w) => (seen.has(w) ? w : ([...seen.keys()].find((k) => nearly(w, k)) ?? w))))],
  };
}

export interface Match { question: Question; sure: boolean }

/** Searches a list of questions, best first. "sure" is false when the wording only partly matches. */
export function makeAsk(questions: Question[]) {
  const index = questions.map((question) => ({ question, wording: plain(`${question.q} ${question.also}`), title: askWords(question.q), also: askWords(question.also) }));
  const { weight, read } = vocabulary(index.map((x) => [...x.title, ...x.also]));
  return (text: string, lesson?: string): Match[] => {
    const words = read(text);
    const total = words.reduce((t, w) => t + weight(w), 0);
    if (!total) return [];
    return index.map(({ question, wording, title, also }) => {
      const hit = words.filter((w) => title.includes(w) || also.includes(w));
      const covered = hit.reduce((t, w) => t + weight(w), 0) / total;
      // Prefer the question that is mainly about these words, lists this exact wording, or belongs to the lesson on screen.
      const focus = title.length ? title.filter((w) => words.includes(w)).length / title.length : 0;
      return { question, covered, score: covered + 0.35 * focus + (wording.includes(plain(text)) ? 0.4 : 0) + (lesson && question.lesson === lesson ? 0.2 : 0) };
    })
      .filter((x) => x.covered >= 0.3)
      .sort((a, b) => b.score - a.score)
      .slice(0, 5)
      .map(({ question, covered }) => ({ question, sure: covered >= 0.6 }));
  };
}
export const askAll = makeAsk(ALL_QUESTIONS);

export interface LessonPart { lesson: string; heading: string; anchor: string }
const PARTS = LESSONS.flatMap((l) => l.body.split(/^\s*## /m).filter((x) => x.trim()).map((x) => {
  const heading = x.split("\n")[0].trim();
  return { lesson: l.id, heading, anchor: slug(heading), title: askWords(`${l.title} ${heading}`), words: new Set(askWords(x)) };
}));
const parts = vocabulary(PARTS.map((x) => [...x.title, ...x.words]));

/** Parts of lessons that cover most of the question, for when no written answer fits. */
export function findInLessons(text: string): LessonPart[] {
  const words = parts.read(text);
  const total = words.reduce((t, w) => t + parts.weight(w), 0);
  if (!total) return [];
  const share = (has: (w: string) => boolean) => words.filter(has).reduce((t, w) => t + parts.weight(w), 0) / total;
  return PARTS.map((x) => ({ ...x, covered: share((w) => x.words.has(w) || x.title.includes(w)), named: share((w) => x.title.includes(w)) }))
    .filter((x) => x.covered >= 0.7)
    .sort((a, b) => b.covered + b.named - a.covered - a.named)
    .slice(0, 3)
    .map(({ lesson, heading, anchor }) => ({ lesson, heading, anchor }));
}
