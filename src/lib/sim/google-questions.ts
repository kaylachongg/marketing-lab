import { QUESTIONS, type Question } from "@/content/google-questions";
import { stem, tokens } from "./google";
import { ENOUGH_CONVERSIONS } from "./google-guide";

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
const INDEX = QUESTIONS.map((question) => ({ question, wording: plain(`${question.q} ${question.also}`), title: askWords(question.q), also: askWords(question.also) }));
const seen: Record<string, number> = {};
for (const x of INDEX) for (const w of new Set([...x.title, ...x.also])) seen[w] = (seen[w] ?? 0) + 1;
/** Rare words say more about the topic. A word no answer covers counts most, so it pulls the match down. */
const weight = (w: string) => Math.log(1 + QUESTIONS.length / (seen[w] ?? 0.5));

/** Best answers first. "sure" is false when the wording only partly matches. */
export function ask(text: string): { question: Question; sure: boolean }[] {
  const words = askWords(text).map((w) => (seen[w] ? w : (Object.keys(seen).find((k) => nearly(w, k)) ?? w)));
  const total = words.reduce((t, w) => t + weight(w), 0);
  if (!total) return [];
  return INDEX.map(({ question, wording, title, also }) => {
    const hit = words.filter((w) => title.includes(w) || also.includes(w));
    const covered = hit.reduce((t, w) => t + weight(w), 0) / total;
    // Prefer the question that is mainly about these words, or that lists this exact wording.
    const focus = title.length ? title.filter((w) => words.includes(w)).length / title.length : 0;
    return { question, covered, score: covered + 0.35 * focus + (wording.includes(plain(text)) ? 0.4 : 0) };
  })
    .filter((x) => x.covered >= 0.3)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map(({ question, covered }) => ({ question, sure: covered >= 0.6 }));
}

export interface OwnNumbers {
  /** RM from one customer. */
  value: number;
  /** Percentages, as typed. */
  margin: number;
  /** Share of leads that buy. 100 when people buy on the site. */
  close: number;
  /** Share of clicks that become a lead or sale. */
  rate: number;
}
/** Null until every number makes sense. Keeps half the gross profit, the rule used in the bidding lesson. */
export function ownNumbers({ value, margin, close, rate }: OwnNumbers) {
  const share = (v: number) => v > 0 && v <= 100;
  if (!(value > 0) || ![margin, close, rate].every(share)) return null;
  const most = value * (margin / 100) * (close / 100);
  const target = most / 2;
  return { most, target, click: target * (rate / 100), budget: target * ENOUGH_CONVERSIONS };
}
