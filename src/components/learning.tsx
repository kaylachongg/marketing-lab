"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, CircleCheck, Circle, X } from "lucide-react";
import { getLesson } from "@/content/lessons";
import { QUIZ_NOTES } from "@/content/lessons/quiz-notes";
import { lessonHref, lessonNumber } from "@/content/academies";
import { isDone } from "@/lib/progress";
import type { AppState } from "@/lib/store/state";
import type { QuizQuestion, SortExercise } from "@/lib/types";
import { Badge, Button, cx, Select } from "./ui";

export function LessonRow({ id, s, note }: { id: string; s: AppState; note?: string }) {
  const l = getLesson(id);
  if (!l) return null;
  const done = isDone(s, id);
  return (
    <Link href={lessonHref(id)} className="group flex items-start gap-3 rounded-lg px-2 py-2.5 hover:bg-sunken">
      {done ? <CircleCheck size={20} className="mt-0.5 shrink-0 text-brand" aria-label="Completed" /> : <Circle size={20} className="mt-0.5 shrink-0 text-line-strong" aria-label="Not completed" />}
      <span className="min-w-0 flex-1">
        <span className="block font-semibold group-hover:text-brand"><span className="tabular-nums text-muted">{lessonNumber(id)}</span> {l.title}</span>
        <span className="block text-sm text-muted">{note ?? l.summary}</span>
      </span>
      <span className="shrink-0 text-[13px] text-muted">{l.minutes} min</span>
    </Link>
  );
}

function Verdict({ ok, children }: { ok: boolean; children: React.ReactNode }) {
  return (
    <p className={cx("mt-2 flex gap-2 rounded-md px-3 py-2 text-sm", ok ? "bg-good-soft" : "bg-bad-soft")}>
      {ok ? <Check size={17} className="mt-0.5 shrink-0 text-good" aria-hidden /> : <X size={17} className="mt-0.5 shrink-0 text-bad" aria-hidden />}
      <span><strong>{ok ? "Correct. " : "Not quite. "}</strong>{children}</span>
    </p>
  );
}

/** "lesson" finds the notes that explain each wrong option. */
export function Quiz({ lesson, questions, onScore }: { lesson: string; questions: QuizQuestion[]; onScore: (score: number) => void }) {
  const [picked, setPicked] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState(false);
  const right = questions.filter((x, i) => picked[i] === x.answer).length;
  return (
    <div className="space-y-6">
      {questions.map((x, i) => (
        <fieldset key={x.q} disabled={checked}>
          <legend className="mb-2 font-semibold">{i + 1}. {x.q}</legend>
          <div className="grid gap-2">
            {x.options.map((o, j) => (
              <label key={o} className={cx("flex items-start gap-3 rounded-lg border px-3 py-2 text-[15px]", picked[i] === j ? "border-brand bg-brand-soft" : "border-line-strong", !checked && "hover:bg-sunken")}>
                <input type="radio" name={`${x.q}-${i}`} checked={picked[i] === j} onChange={() => setPicked({ ...picked, [i]: j })} className="mt-1 size-4 accent-brand" />
                <span>{o}{checked && j === x.answer && <strong className="text-good"> (correct answer)</strong>}</span>
              </label>
            ))}
          </div>
          {checked && <Explained x={x} picked={picked[i]} notes={QUIZ_NOTES[lesson]?.[i]} />}
        </fieldset>
      ))}
      <div className="flex flex-wrap items-center gap-3" aria-live="polite">
        {checked ? (
          <>
            <strong>You got {right} of {questions.length}.</strong>
            <Button variant="secondary" size="sm" onClick={() => { setPicked({}); setChecked(false); }}>Try again</Button>
          </>
        ) : (
          <>
            <Button disabled={Object.keys(picked).length < questions.length} onClick={() => { setChecked(true); onScore(right / questions.length); }}>Check answers</Button>
            {Object.keys(picked).length < questions.length && <span className="text-sm text-muted">Answer every question first.</span>}
          </>
        )}
      </div>
    </div>
  );
}

/** Why the right answer is right, why the picked one isn't, and the rest on request. */
function Explained({ x, picked, notes = [] }: { x: QuizQuestion; picked: number; notes?: string[] }) {
  const ok = picked === x.answer;
  const wrong = x.options.flatMap((option, j) => (j === x.answer ? [] : [{ option, j }])).map((o, n) => ({ ...o, note: notes[n] })).filter((o) => o.note);
  const mine = wrong.find((o) => o.j === picked);
  const rest = wrong.filter((o) => o !== mine);
  return (
    <>
      <Verdict ok={ok}>
        {ok ? x.why : (
          <>
            {mine && <span className="block"><strong>Why not “{mine.option}”:</strong> {mine.note}</span>}
            <span className={mine ? "mt-1.5 block" : undefined}><strong>Why “{x.options[x.answer]}” is right:</strong> {x.why}</span>
          </>
        )}
      </Verdict>
      {rest.length > 0 && (
        <details className="mt-2 text-sm">
          <summary className="w-fit font-semibold text-brand">Why not the other options?</summary>
          <ul className="mt-1.5 list-disc space-y-1 pl-5">{rest.map((o) => <li key={o.j}><strong>{o.option}:</strong> {o.note}</li>)}</ul>
        </details>
      )}
    </>
  );
}

export function SortActivity({ ex, onScore }: { ex: SortExercise; onScore: (score: number) => void }) {
  const [picked, setPicked] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState(false);
  const right = ex.items.filter(([, a], i) => picked[i] === a).length;
  const all = Object.keys(picked).length === ex.items.length;
  return (
    <div>
      <p className="mb-4 text-muted">{ex.prompt}</p>
      <ul className="divide-y divide-line border-y border-line">
        {ex.items.map(([text, answer, why], i) => (
          <li key={text} className="py-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="min-w-0 flex-[1_1_18rem]">{text}</span>
              <Select aria-label={`Group for: ${text}`} disabled={checked} value={picked[i] ?? ""} onChange={(e) => setPicked({ ...picked, [i]: Number(e.target.value) })} className="w-full sm:w-56">
                <option value="" disabled>Choose…</option>
                {ex.categories.map((c, j) => <option key={c} value={j}>{c}</option>)}
              </Select>
            </div>
            {checked && <Verdict ok={picked[i] === answer}>{picked[i] !== answer && <><strong>{ex.categories[answer]}.</strong> </>}{why}</Verdict>}
          </li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap items-center gap-3" aria-live="polite">
        {checked ? (
          <>
            <strong>You got {right} of {ex.items.length}.</strong>
            <Button variant="secondary" size="sm" onClick={() => { setPicked({}); setChecked(false); }}>Try again</Button>
          </>
        ) : (
          <>
            <Button disabled={!all} onClick={() => { setChecked(true); onScore(right / ex.items.length); }}>Check my sorting</Button>
            {!all && <span className="text-sm text-muted">{Object.keys(picked).length} of {ex.items.length} sorted</span>}
          </>
        )}
      </div>
    </div>
  );
}

export const ScoreBadge = ({ score }: { score?: number }) => (score === undefined ? null : <Badge tone={score >= 0.7 ? "good" : "warn"}>Best {Math.round(score * 100)}%</Badge>);
