"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { ArrowLeft, ChevronRight, CircleQuestionMark, ExternalLink, X } from "lucide-react";
import { inline } from "@/components/markdown";
import { Button, Field, Input, Tabs } from "@/components/ui";
import { lessonHref } from "@/content/academies";
import { getQuestion, PLACE_QUESTIONS, QUESTIONS, type AskContext, type Place, type Question, type Topic } from "@/content/google-questions";
import { rm } from "@/lib/format";
import { ask, ownNumbers } from "@/lib/sim/google-questions";

const TOPICS = [...new Set(QUESTIONS.map((x) => x.topic))] as Topic[];

/** Likely questions for this step, plus a panel that stays open beside the work. */
export function AskHelp({ place, context }: { place: Place; context?: AskContext }) {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const list = PLACE_QUESTIONS[place].map(getQuestion);
  const show = (id: string | null) => {
    opener.current = document.activeElement as HTMLElement | null;
    setPicked(id);
    setOpen(true);
  };
  const close = () => {
    setOpen(false);
    opener.current?.focus();
  };
  return (
    <>
      <section aria-label="Common questions" className="no-print">
        <h2 className="mb-2 text-sm font-bold">You might be wondering</h2>
        <div className="flex flex-wrap gap-2">
          {list.slice(0, 3).map((x) => <Button key={x.id} size="sm" variant="secondary" className="text-left" onClick={() => show(x.id)}>{x.q}</Button>)}
          <Button size="sm" onClick={() => show(null)}><CircleQuestionMark size={15} aria-hidden /> Ask a question</Button>
        </div>
      </section>
      {open ? <AskPanel list={list} context={context} picked={picked} onPick={setPicked} onClose={close} /> : (
        <Button className="no-print fixed bottom-4 right-4 z-20 shadow-lg" aria-label="Open question help" onClick={() => show(null)}><CircleQuestionMark size={18} aria-hidden /> Ask</Button>
      )}
    </>
  );
}

function AskPanel({ list, context, picked, onPick, onClose }: { list: Question[]; context?: AskContext; picked: string | null; onPick: (id: string | null) => void; onClose: () => void }) {
  const [text, setText] = useState("");
  const [asked, setAsked] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const found = asked ? ask(asked) : [];
  const question = picked ? getQuestion(picked) : null;

  useEffect(() => {
    body.current?.scrollTo({ top: 0 });
    (picked ? heading.current : input.current)?.focus();
  }, [picked]);

  const submit = () => {
    const q = text.trim();
    if (!q) return;
    const [top] = ask(q);
    setAsked(q);
    onPick(top?.sure ? top.question.id : null);
  };
  const reset = () => { setText(""); setAsked(""); onPick(null); };

  return (
    <aside aria-labelledby={id} onKeyDown={(e) => e.key === "Escape" && onClose()} className="no-print fixed inset-x-0 bottom-0 z-40 flex max-h-[85dvh] flex-col rounded-t-xl border border-line-strong bg-surface shadow-2xl sm:inset-x-auto sm:bottom-4 sm:right-4 sm:top-4 sm:max-h-none sm:w-[400px] sm:rounded-xl">
      <div className="border-b border-line p-4">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 id={id} className="text-lg font-bold">Ask a question</h2>
          <button type="button" aria-label="Close question help" onClick={onClose} className="rounded-md p-1 text-muted hover:bg-sunken"><X size={20} /></button>
        </div>
        <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); submit(); }}>
          <Input ref={input} aria-label="Your question" placeholder="What does CPA mean?" value={text} maxLength={200} onChange={(e) => setText(e.target.value)} />
          <Button type="submit" disabled={!text.trim()}>Ask</Button>
        </form>
        <p className="mt-2 text-[13px] text-muted">Finds the closest of {QUESTIONS.length} written answers. It isn&rsquo;t an AI chat.</p>
      </div>
      <div ref={body} className="min-h-0 flex-1 overflow-y-auto p-4 text-sm">
        {question ? (
          <>
            <button type="button" onClick={reset} className="mb-3 inline-flex items-center gap-1 font-semibold text-brand hover:underline"><ArrowLeft size={14} aria-hidden /> All questions</button>
            {found[0]?.question.id === question.id && <p className="mb-1 text-[13px] text-muted">Closest answer to “{asked}”</p>}
            <h3 ref={heading} tabIndex={-1} className="text-lg font-bold outline-none">{question.q}</h3>
            <Answer question={question} context={context} />
            <QuestionList title="Related questions" list={also(question, found.map((x) => x.question))} onPick={onPick} />
          </>
        ) : asked ? (
          <>
            <div role="status">
              <p className="font-bold">{found.length ? `No exact answer for “${asked}”` : `No answer for “${asked}” yet`}</p>
              <p className="mt-1 text-muted">{found.length ? "One of these may help. Or try a single term, such as CPC or budget." : "These answers only cover the terms and numbers in this simulator. Try a single term, such as CPC or budget."}</p>
            </div>
            {found.length > 0 && <QuestionList title="Closest questions" list={found.map((x) => x.question)} onPick={onPick} />}
            <p className="mt-4"><a href={`https://www.google.com/search?q=${encodeURIComponent(`google ads ${asked}`)}`} target="_blank" rel="noreferrer" className="font-semibold text-brand hover:underline">Search Google for this<ExternalLink size={12} className="ml-1 inline" aria-label="(opens in a new tab)" /></a></p>
            <Button size="sm" variant="secondary" className="mt-4" onClick={() => { reset(); input.current?.focus(); }}>See all questions</Button>
          </>
        ) : (
          <>
            <QuestionList title="Common questions here" list={list} onPick={onPick} />
            <h3 className="mb-1 mt-6 font-bold">All questions</h3>
            {TOPICS.map((t) => (
              <details key={t} className="border-b border-line">
                <summary className="py-2.5 font-semibold">{t}</summary>
                <QuestionList list={QUESTIONS.filter((x) => x.topic === t)} onPick={onPick} />
              </details>
            ))}
          </>
        )}
      </div>
    </aside>
  );
}

const also = (question: Question, found: Question[]) => [...new Set([...question.related.map(getQuestion), ...found])].filter((x) => x.id !== question.id).slice(0, 5);

function QuestionList({ title, list, onPick }: { title?: string; list: Question[]; onPick: (id: string) => void }) {
  return (
    <div className={title ? "mt-5 first:mt-0" : "pb-2"}>
      {title && <h3 className="mb-1 font-bold">{title}</h3>}
      <ul className="divide-y divide-line">
        {list.map((x) => (
          <li key={x.id}><button type="button" onClick={() => onPick(x.id)} className="flex min-h-10 w-full items-center justify-between gap-3 py-2 text-left hover:text-brand">{x.q}<ChevronRight size={16} className="shrink-0 text-muted" aria-hidden /></button></li>
        ))}
      </ul>
    </div>
  );
}

function Answer({ question, context }: { question: Question; context?: AskContext }) {
  const here = context && question.here?.(context);
  return (
    <div className="mt-2 space-y-3">
      {question.a.map((p) => <p key={p}>{inline(p)}</p>)}
      {question.calculator && <Calculator />}
      {here && <div className="rounded-lg bg-brand-soft px-3 py-2.5"><p className="font-bold text-brand-strong">In your {context.sc.name} campaign</p><p>{here}</p></div>}
      {question.email && <p><strong>Compared with email:</strong> {question.email}</p>}
      {question.lesson && <p><Link href={lessonHref(question.lesson)} className="font-semibold text-brand hover:underline">Read the full lesson</Link></p>}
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
    <div className="space-y-3 rounded-lg border border-line p-3">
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
