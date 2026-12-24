"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";
import { LessonRow, ScoreBadge } from "@/components/learning";
import { Ready } from "@/components/ready";
import { Badge, Button, Callout, Choice, Field, Input, PageHeader, Panel, Table, Textarea } from "@/components/ui";
import { AI_LESSONS, REVIEW_DRAFT, USE_CASES } from "@/content/ai-lab";
import { buildPrompt, EMPTY_BRIEF, EXAMPLE_BRIEF, scoreReview, type Brief } from "@/lib/ai";
import { addPortfolio, recordExercise } from "@/lib/store";
import type { AppState } from "@/lib/store/state";

const RISK = { Low: "good", Medium: "warn", High: "bad" } as const;

export function AiView() {
  return (
    <>
      <PageHeader title="AI Marketing" intro="Use AI to work faster without handing over your judgement. Nothing on this page sends data to an AI service." />
      <Ready>
        {(s) => (
          <div className="space-y-5">
            <Panel title="Lessons"><div className="-mx-2 grid lg:grid-cols-2">{AI_LESSONS.map((id) => <LessonRow key={id} id={id} s={s} />)}</div></Panel>
            <BriefBuilder />
            <Review s={s} />
            <Panel title="What to hand to AI, and what to check">
              <Table caption="AI use cases, risk and checks" rows={USE_CASES} rowKey={(r) => r.task} columns={[
                { key: "t", label: "Task", render: (r) => <span className="font-semibold">{r.task}</span> },
                { key: "r", label: "Risk", render: (r) => <Badge tone={RISK[r.risk]}>{r.risk}</Badge> },
                { key: "h", label: "How to use it", render: (r) => <span className="block min-w-48">{r.how}</span> },
                { key: "c", label: "What you check", render: (r) => <span className="block min-w-48">{r.check}</span> },
              ]} />
            </Panel>
          </div>
        )}
      </Ready>
    </>
  );
}

const FIELDS: { k: keyof Brief; label: string; hint: string; long?: boolean }[] = [
  { k: "task", label: "Task", hint: "What should it make, and how many versions?" },
  { k: "audience", label: "Audience", hint: "Behaviour and situation, not just age." },
  { k: "goal", label: "Goal", hint: "The one action you want." },
  { k: "facts", label: "Facts it may use", hint: "One on each line. Leave out personal or confidential data.", long: true },
  { k: "voice", label: "Voice", hint: "Describe it and include one example sentence.", long: true },
  { k: "avoid", label: "Avoid", hint: "Claims, words or offers that are off limits." },
  { k: "format", label: "Format", hint: "Length, structure, table or list." },
];

function BriefBuilder() {
  const [b, setB] = useState<Brief>(EMPTY_BRIEF);
  const [msg, setMsg] = useState("");
  const filled = FIELDS.filter((f) => b[f.k].trim()).length;
  const prompt = buildPrompt(b);
  const change = (next: Brief) => { setB(next); setMsg(""); };
  return (
    <Panel id="brief" title="Prompt brief builder" note="Fill in the brief, then copy the prompt into whichever AI tool you use." action={<div className="flex gap-2"><Button size="sm" variant="secondary" onClick={() => change(EXAMPLE_BRIEF)}>Load an example</Button>{filled > 0 && <Button size="sm" variant="ghost" onClick={() => change(EMPTY_BRIEF)}>Clear</Button>}</div>}>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">{FIELDS.map((f) => <Field key={f.k} label={f.label} hint={f.hint}>{(p) => f.long ? <Textarea {...p} rows={3} value={b[f.k]} onChange={(e) => change({ ...b, [f.k]: e.target.value })} /> : <Input {...p} value={b[f.k]} onChange={(e) => change({ ...b, [f.k]: e.target.value })} />}</Field>)}</div>
        <div>
          <div className="mb-1 flex justify-between text-sm"><h3 className="font-semibold">Your prompt</h3><span className="text-muted">{filled} of {FIELDS.length} parts filled in</span></div>
          <pre className="max-h-[560px] overflow-auto whitespace-pre-wrap rounded-lg bg-sunken p-4 font-sans text-sm">{prompt}</pre>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <Button disabled={!b.task.trim()} onClick={async () => {
              try { await navigator.clipboard.writeText(prompt); setMsg("Copied."); } catch { setMsg("Your browser blocked copying. Select the text and copy it yourself."); }
            }}>Copy prompt</Button>
            <Button variant="secondary" disabled={filled < 4} onClick={() => { addPortfolio({ title: `AI brief: ${b.task.trim()}`, kind: "practice", type: "AI workflow", skills: ["ai-marketing"], summary: b.goal.trim() || "A structured brief for an AI tool.", details: [{ label: "Prompt", value: prompt }], reflection: "" }); setMsg("Saved to your portfolio."); }}>Save to portfolio</Button>
            <span role="status" className="text-sm text-muted">{msg || (filled < 4 ? "Fill in at least four parts to save." : "")}</span>
          </div>
        </div>
      </div>
    </Panel>
  );
}

function Review({ s }: { s: AppState }) {
  const [flags, setFlags] = useState<string[]>([]);
  const [shown, setShown] = useState(false);
  const score = scoreReview(flags);
  return (
    <Panel id="review" title="Review an AI draft" note="Written for practice, to imitate common AI mistakes. Tick every line you would not publish." action={<ScoreBadge score={s.exercises["ai-review"]?.best} />}>
      <div className="mb-4"><Callout title="The brief">{REVIEW_DRAFT.brief}</Callout></div>
      <div className="grid gap-2">
        {REVIEW_DRAFT.parts.map((p) => {
          const on = flags.includes(p.id);
          const right = on === p.issue;
          return (
            <Choice key={p.id} type="checkbox" name={p.id} disabled={shown} reviewed={shown} checked={on} onChange={() => setFlags(on ? flags.filter((f) => f !== p.id) : [...flags, p.id])} title={p.text}>
              {shown && <span className="flex gap-1.5 text-ink">{right ? <Check size={16} className="mt-0.5 shrink-0 text-good" aria-label="Correct" /> : <X size={16} className="mt-0.5 shrink-0 text-bad" aria-label="Incorrect" />}<span><strong>{p.issue ? "Don't publish." : "Fine to publish."}</strong> {p.why}</span></span>}
            </Choice>
          );
        })}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        {shown ? <><strong role="status">You judged {Math.round(score * REVIEW_DRAFT.parts.length)} of {REVIEW_DRAFT.parts.length} lines correctly.</strong><Button size="sm" variant="secondary" onClick={() => { setShown(false); setFlags([]); }}>Try again</Button></>
          : <Button disabled={!flags.length} onClick={() => { setShown(true); recordExercise("ai-review", "Review an AI draft", score, "/ai-marketing#review"); }}>Check my review</Button>}
      </div>
    </Panel>
  );
}
