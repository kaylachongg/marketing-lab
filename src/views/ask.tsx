"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, ChevronRight, CircleQuestionMark, ExternalLink } from "lucide-react";
import { inline } from "@/components/markdown";
import { Button, Field, Input, Tabs } from "@/components/ui";
import { lessonHref } from "@/content/academies";
import { getQuestion, PLACE_QUESTIONS, QUESTIONS, type AskContext, type Place, type Question, type Topic } from "@/content/google-questions";
import { ALL_QUESTIONS, lessonQuestions } from "@/content/lesson-questions";
import { getLesson } from "@/content/lessons";
import { rm } from "@/lib/format";
import { askAll, findInLessons, makeAsk, type Match } from "@/lib/ask";
import { ownNumbers } from "@/lib/sim/own-numbers";

const byId = new Map([...ALL_QUESTIONS, ...QUESTIONS].map((x) => [x.id, x]));
const TOPICS = [...new Set(QUESTIONS.map((x) => x.topic))] as Topic[];

const askSimulator = makeAsk(QUESTIONS);

/** The box in the Google Ads simulator. Answers use the numbers of the campaign on screen. */
export const AskHelp = ({ place, context }: { place: Place; context?: AskContext }) => <AskBox list={PLACE_QUESTIONS[place].map(getQuestion)} ask={askSimulator} context={context} total={QUESTIONS.length} browse />;

/** The box in a lesson. It looks through the answers and the text of every lesson. */
export const LessonAsk = ({ lesson }: { lesson: string }) => <AskBox list={lessonQuestions(lesson)} ask={(q) => askAll(q, lesson)} lesson={lesson} total={ALL_QUESTIONS.length} />;

interface AskBoxProps {
  /** Likely questions, best first. */
  list: Question[];
  ask: (text: string) => Match[];
  /** How many answers it searches. */
  total: number;
  context?: AskContext;
  lesson?: string;
  /** Adds the full list of questions. */
  browse?: boolean;
}

/** A question box that sits open on the page, with the likeliest questions below it. */
function AskBox({ list, ask, total, context, lesson, browse }: AskBoxProps) {
  const [text, setText] = useState("");
  const [asked, setAsked] = useState("");
  const [picked, setPicked] = useState<string | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const found = asked ? ask(asked) : [];
  const question = picked ? byId.get(picked) : undefined;
  const inLessons = asked && lesson && !question ? findInLessons(asked) : [];
  const Title = lesson ? "h2" : "h3";

  // Move to the new answer. Nothing is picked at first, so the page never jumps on load.
  useEffect(() => { if (picked) heading.current?.focus(); }, [picked]);

  const submit = () => {
    const q = text.trim();
    if (!q) return;
    const [top] = ask(q);
    setAsked(q);
    setPicked(top?.sure ? top.question.id : null);
  };
  const clear = () => { setText(""); setAsked(""); setPicked(null); input.current?.focus(); };

  return (
    <section aria-labelledby={id} className="no-print my-5 rounded-lg border border-line-strong bg-surface p-4 text-sm">
      <Title id={id} className="flex items-center gap-2 text-base font-bold"><CircleQuestionMark size={17} className="text-brand" aria-hidden /> Ask a question</Title>
      <form className="mt-3 flex max-w-2xl gap-2" onSubmit={(e) => { e.preventDefault(); submit(); }}>
        <Input ref={input} aria-label="Your question" placeholder="What does CPA mean?" value={text} maxLength={200} onChange={(e) => setText(e.target.value)} />
        <Button type="submit" disabled={!text.trim()}>Ask</Button>
      </form>
      <p className="mt-2 text-[13px] text-muted">Finds the closest of {total} written answers. It isn&rsquo;t an AI chat.</p>
      {(question || asked) && (
        <div className="mt-4 rounded-lg border border-brand/30 p-4">
          {question ? (
            <>
              {found[0]?.question.id === question.id && <p className="mb-1 text-[13px] text-muted">Closest answer to “{asked}”</p>}
              <h4 ref={heading} tabIndex={-1} className="text-base font-bold !outline-none">{question.q}</h4>
              <Answer question={question} context={context} lesson={lesson} />
              <QuestionList title="Related questions" list={also(question, found.map((x) => x.question))} onPick={setPicked} />
            </>
          ) : (
            <>
              <div role="status">
                <p className="font-bold">{found.length ? `No exact answer for “${asked}”` : `No answer for “${asked}” yet`}</p>
                <p className="mt-1 text-muted">{found.length ? "One of these may help. Or try a single term, such as CPC or budget." : `These answers only cover ${lesson ? "what the lessons teach" : "the terms and numbers in this simulator"}. Try a single term, such as CPC or budget.`}</p>
              </div>
              {found.length > 0 && <QuestionList title="Closest questions" list={found.map((x) => x.question)} onPick={setPicked} />}
              {inLessons.length > 0 && (
                <div className="mt-5">
                  <h4 className="mb-1 font-bold">Lessons that cover this</h4>
                  <ul className="space-y-1.5">{inLessons.map((x) => <li key={x.lesson + x.anchor}><Link href={`${lessonHref(x.lesson)}#${x.anchor}`} className="font-semibold text-brand hover:underline">{x.heading}</Link><span className="text-muted">, in {x.lesson === lesson ? "this lesson" : getLesson(x.lesson)?.title}</span></li>)}</ul>
                </div>
              )}
              <p className="mt-4"><a href={`https://www.google.com/search?q=${encodeURIComponent(`${lesson ? "marketing" : "google ads"} ${asked}`)}`} target="_blank" rel="noreferrer" className="font-semibold text-brand hover:underline">Search Google for this<ExternalLink size={12} className="ml-1 inline" aria-label="(opens in a new tab)" /></a></p>
            </>
          )}
          <Button size="sm" variant="secondary" className="mt-4" onClick={clear}>Clear</Button>
        </div>
      )}
      {list.length > 0 && <h4 className="mb-1 mt-5 font-bold">You might be wondering</h4>}
      {list.length > 0 && <Accordion list={list.slice(0, 6)} context={context} lesson={lesson} />}
      {browse && <details className="mt-4">
        <summary className="font-semibold text-brand">See all {QUESTIONS.length} questions</summary>
        {TOPICS.map((t) => (
          <div key={t} className="mt-4">
            <h4 className="mb-1 font-bold">{t}</h4>
            <Accordion list={QUESTIONS.filter((x) => x.topic === t)} context={context} />
          </div>
        ))}
      </details>}
    </section>
  );
}

/** Questions that open in place, like “People also ask” in search results. */
function Accordion({ list, context, lesson }: { list: Question[]; context?: AskContext; lesson?: string }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {list.map((x) => (
        <details key={x.id} className="group">
          <summary className="flex min-h-11 list-none items-center justify-between gap-3 py-2 font-medium hover:text-brand [&::-webkit-details-marker]:hidden">{x.q}<ChevronDown size={16} className="shrink-0 text-muted transition-transform group-open:rotate-180" aria-hidden /></summary>
          <div className="pb-4"><Answer question={x} context={context} lesson={lesson} /></div>
        </details>
      ))}
    </div>
  );
}

const also = (question: Question, found: Question[]) => [...new Set([...question.related.flatMap((id) => byId.get(id) ?? []), ...found])].filter((x) => x.id !== question.id).slice(0, 5);

function QuestionList({ title, list, onPick }: { title: string; list: Question[]; onPick: (id: string) => void }) {
  return (
    <div className="mt-5">
      <h4 className="mb-1 font-bold">{title}</h4>
      <ul className="divide-y divide-line">
        {list.map((x) => (
          <li key={x.id}><button type="button" onClick={() => onPick(x.id)} className="flex min-h-10 w-full items-center justify-between gap-3 py-2 text-left hover:text-brand">{x.q}<ChevronRight size={16} className="shrink-0 text-muted" aria-hidden /></button></li>
        ))}
      </ul>
    </div>
  );
}

function Answer({ question, context, lesson }: { question: Question; context?: AskContext; lesson?: string }) {
  const here = context && question.here?.(context);
  return (
    <div className="mt-1 max-w-[68ch] space-y-3">
      {question.a.map((p) => <p key={p}>{inline(p)}</p>)}
      {question.calculator && <Calculator />}
      {here && <div className="rounded-lg bg-brand-soft px-3 py-2.5"><p className="font-bold text-brand-strong">In your {context.sc.name} campaign</p><p>{here}</p></div>}
      {question.email && <p><strong>Compared with email:</strong> {question.email}</p>}
      {question.lesson && question.lesson !== lesson && <p><Link href={lessonHref(question.lesson)} className="font-semibold text-brand hover:underline">Read the full lesson</Link></p>}
    </div>
  );
}

function Calculator() {
  const [kind, setKind] = useState<"lead" | "sale">("lead");
  const [v, setV] = useState({ value: "", margin: "", close: "", rate: "" });
  const n = ownNumbers({ value: Number(v.value), margin: Number(v.margin), close: kind === "sale" ? 100 : Number(v.close), rate: Number(v.rate) });
  const thing = kind === "sale" ? "sale" : "lead";
  const field = (key: keyof typeof v, label: string, hint: string, percent = true) => {
    const bad = v[key] !== "" && !(Number(v[key]) > 0 && (!percent || Number(v[key]) <= 100));
    return <Field label={label} hint={hint} error={bad ? (percent ? "Enter a number from 0.1 to 100." : "Enter an amount above 0.") : undefined}>{(p) => <Input {...p} type="number" inputMode="decimal" min={0} step="any" value={v[key]} onChange={(e) => setV({ ...v, [key]: e.target.value })} />}</Field>;
  };
  return (
    <div className="max-w-md space-y-3 rounded-lg border border-line p-3">
      <Tabs label="How customers buy" value={kind} onChange={setKind} items={[{ id: "lead", label: "They enquire first" }, { id: "sale", label: "They buy online" }]} />
      {field("value", kind === "sale" ? "Average order (RM)" : "Value of one customer (RM)", kind === "sale" ? "Typical spend in one order" : "What they spend in the first year", false)}
      {field("margin", "Gross margin (%)", "What's left after the cost of the product or service")}
      {kind === "lead" && field("close", "Leads that become customers (%)", "Your CRM should show this")}
      {field("rate", `Clicks that become a ${thing} (%)`, "Not sure? Try 3, then replace it with your real rate")}
      <div role="status">
        {n ? (
          <dl className="space-y-1.5 rounded-lg bg-brand-soft p-3">
            {[[`Most you could pay for a ${thing}`, n.most], ["Target CPA, keeping half as profit", n.target], ["Most to pay for a click", n.click], ["Careful first month", n.budget]].map(([k, x]) => <div key={k} className="flex justify-between gap-3"><dt>{k}</dt><dd className="font-bold tabular-nums">{rm(x as number)}</dd></div>)}
          </dl>
        ) : <p className="text-muted">Fill in every box to see your numbers. They aren&rsquo;t saved or sent anywhere.</p>}
      </div>
      {n && <p className="text-[13px] text-muted">The first month pays for 15 {thing}s at your target. Keeping half as profit is a starting rule, so adjust it to suit your business.</p>}
    </div>
  );
}
