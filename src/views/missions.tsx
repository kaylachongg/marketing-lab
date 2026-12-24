"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, Circle } from "lucide-react";
import { ScoreBadge } from "@/components/learning";
import { Ready } from "@/components/ready";
import { Badge, Button, ButtonLink, Callout, Choice, Field, Input, PageHeader, Panel, SimulatedBadge, Stat, Table, Textarea } from "@/components/ui";
import { getMission, MISSIONS, type Mission } from "@/content/missions";
import { getSkill } from "@/content/skills";
import { num, pct } from "@/lib/format";
import { allocated, emptyRecord, MIN_ANSWER, missing, scoreMission } from "@/lib/missions";
import { addPortfolio, log, update } from "@/lib/store";
import type { AppState, MissionRecord } from "@/lib/store/state";

export function MissionsView() {
  return (
    <>
      <PageHeader title="Marketing Missions" intro="Realistic assignments with a brief, data and constraints. You make the decisions, write the work and get scored feedback." actions={<SimulatedBadge />} />
      <Ready>
        {(s) => (
          <ul className="grid gap-4 lg:grid-cols-2">
            {MISSIONS.map((m) => {
              const r = s.missions[m.id];
              return (
                <li key={m.id} className="flex flex-col rounded-xl border border-line bg-surface p-5">
                  <div className="flex items-start justify-between gap-3"><h2 className="text-lg font-bold">{m.title}</h2>{r?.submittedAt ? <ScoreBadge score={r.score} /> : r ? <Badge tone="brand">In progress</Badge> : null}</div>
                  <p className="text-sm font-medium text-brand">{m.company}, {m.sector}</p>
                  <p className="mt-2 flex-1 text-sm text-muted">{m.summary}</p>
                  <dl className="my-4 grid grid-cols-3 gap-3 text-sm"><div><dt className="text-muted">Budget</dt><dd className="font-semibold">{m.budget.split(/ (?:for|in|over|a|including)/)[0]}</dd></div><div><dt className="text-muted">Time</dt><dd className="font-semibold">About {m.minutes} min</dd></div><div><dt className="text-muted">Level</dt><dd className="font-semibold">{m.level}</dd></div></dl>
                  <p className="mb-4 text-[13px] text-muted">Skills: {m.skills.map((k) => getSkill(k)?.name).join(", ")}</p>
                  <div><ButtonLink href={`/missions/${m.id}`} variant={r?.submittedAt ? "secondary" : "primary"}>{r?.submittedAt ? "Review feedback" : r ? "Continue mission" : "Start mission"}</ButtonLink></div>
                </li>
              );
            })}
          </ul>
        )}
      </Ready>
    </>
  );
}

export function MissionView({ id }: { id: string }) {
  const m = getMission(id)!;
  return (
    <>
      <PageHeader title={m.title} intro={`${m.company}, ${m.sector}`} back={{ href: "/missions", label: "All missions" }} actions={<SimulatedBadge />} />
      <Ready>{(s) => <Work m={m} s={s} />}</Ready>
    </>
  );
}

function Work({ m, s }: { m: Mission; s: AppState }) {
  const r = s.missions[m.id] ?? emptyRecord();
  const done = !!r.submittedAt;
  const [savedTo, setSavedTo] = useState(false);
  const [reflection, setReflection] = useState("");
  const set = (p: (x: MissionRecord) => Partial<MissionRecord>) => update((st) => { const x = st.missions[m.id] ?? emptyRecord(); return { ...st, missions: { ...st.missions, [m.id]: { ...x, ...p(x) } } }; });
  const gaps = missing(m, r);
  const result = scoreMission(m, r);
  const sum = allocated(m, r);
  const submit = () => {
    set((x) => ({ submittedAt: new Date().toISOString(), score: Math.max(result.total, x.score ?? 0), attempts: x.attempts + 1 }));
    update((st) => log(st, { kind: "mission", text: `Submitted “${m.title}” and scored ${Math.round(result.total * 100)}%`, href: `/missions/${m.id}` }));
    setSavedTo(false);
    window.scrollTo({ top: 0 });
  };
  return (
    <div className="grid gap-5 xl:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
      <div className="min-w-0 space-y-5 xl:order-1">
        {done && (
          <Panel title={`Feedback: ${Math.round(result.total * 100)}%`} action={<Button size="sm" variant="secondary" onClick={() => set(() => ({ submittedAt: undefined }))}>Revise and resubmit</Button>}>
            <dl className="mb-4 grid grid-cols-3 gap-4"><Stat label="Decisions" value={pct(result.decisions, 0)} />{result.budget !== null && <Stat label="Budget" value={pct(result.budget, 0)} />}<Stat label="Written coverage" value={pct(result.written, 0)} /></dl>
            <Callout tone="warn" title="What this score can and can't tell you">Decisions and budget are compared with a model answer. Written work is checked only for whether it covers key points, not for how good it is. Compare yours with the model answers below, and judge the quality yourself.</Callout>
            <div className="mt-5 border-t border-line pt-5">
              <Field label="Reflection" hint="What would you do differently next time?">{(p) => <Textarea {...p} rows={3} value={reflection} onChange={(e) => { setReflection(e.target.value); setSavedTo(false); }} />}</Field>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <Button disabled={savedTo} onClick={() => {
                  addPortfolio({ title: `Mission: ${m.title}`, kind: "simulated", type: "Completed mission", skills: m.skills, summary: m.summary, reflection: reflection.trim(),
                    details: [{ label: "Brief", value: `${m.company}, ${m.sector}. Budget: ${m.budget}` }, ...m.decisions.map((d) => ({ label: d.q, value: d.options[r.decisions[d.id]]?.t ?? "" })), ...(m.allocation ? [{ label: "Budget split", value: m.allocation.lines.map((l) => `${l.label}: RM${num(r.allocation[l.id] || 0)}`).join("\n") }] : []), ...m.tasks.map((t) => ({ label: t.title, value: r.answers[t.id] ?? "" })), { label: "Score", value: `${Math.round(result.total * 100)}%` }] });
                  setSavedTo(true);
                }}>Save to portfolio</Button>
                {savedTo && <span role="status" className="text-sm text-good">Saved. <Link href="/portfolio" className="font-semibold underline">Open my portfolio</Link></span>}
              </div>
            </div>
          </Panel>
        )}

        <Panel title="Business background"><div className="max-w-[70ch] space-y-3">{m.background.map((b) => <p key={b}>{b}</p>)}</div></Panel>
        <Panel title="Data" note="Sample data, invented for this mission">
          <div className="space-y-7">{m.data.map((t) => <div key={t.title}><h3 className="mb-2 font-bold">{t.title}</h3><Table caption={t.title} rows={t.rows} rowKey={(_, i) => String(i)} columns={t.columns.map((c, i) => ({ key: c, label: c, right: typeof t.rows[0][i] === "number", render: (row: (string | number)[]) => (typeof row[i] === "number" ? (Number.isInteger(row[i]) ? num(row[i]) : row[i]) : row[i]) }))} /></div>)}</div>
        </Panel>

        <Panel title="1. Make the decisions">
          <div className="space-y-7">
            {m.decisions.map((d) => {
              const pick = r.decisions[d.id];
              const best = d.options.findIndex((o) => o.score === 1);
              return (
                <fieldset key={d.id}>
                  <legend className="mb-2 font-semibold">{d.q}</legend>
                  <div className="grid gap-2">{d.options.map((o, i) => <Choice key={o.t} type="radio" name={d.id} disabled={done} reviewed={done} checked={pick === i} onChange={() => set((x) => ({ decisions: { ...x.decisions, [d.id]: i } }))} title={o.t}>{done && (pick === i || i === best) ? <>{i === best && <strong className="text-good">Strongest choice. </strong>}{o.why}</> : undefined}</Choice>)}</div>
                </fieldset>
              );
            })}
          </div>
        </Panel>

        {m.allocation && (
          <Panel title="2. Split the budget" action={<Badge tone={sum === m.allocation.total ? "good" : "warn"}>RM{num(sum)} of RM{num(m.allocation.total)}</Badge>}>
            <div className="space-y-4">
              {m.allocation.lines.map((l) => (
                <div key={l.id}>
                  <div className="grid items-end gap-3 sm:grid-cols-[1fr_150px]">
                    <Field label={l.label}>{(p) => <input {...p} type="range" disabled={done} min={0} max={m.allocation!.total} step={50} value={r.allocation[l.id] || 0} onChange={(e) => set((x) => ({ allocation: { ...x.allocation, [l.id]: Number(e.target.value) } }))} className="w-full accent-brand" />}</Field>
                    <Input type="number" aria-label={`${l.label} in RM`} disabled={done} min={0} step={50} value={r.allocation[l.id] ?? ""} placeholder="0" onChange={(e) => set((x) => ({ allocation: { ...x.allocation, [l.id]: Math.max(0, Number(e.target.value)) } }))} />
                  </div>
                  {done && <p className="mt-1 text-sm text-muted"><strong className="text-ink">Sensible range: {l.max === 0 ? "RM0" : `RM${num(l.min)} to RM${num(l.max)}`}.</strong> {l.why}</p>}
                </div>
              ))}
            </div>
            {!done && sum !== m.allocation.total && <p className="mt-4 text-sm" role="status">{sum < m.allocation.total ? `RM${num(m.allocation.total - sum)} left to allocate.` : `RM${num(sum - m.allocation.total)} over budget.`}</p>}
          </Panel>
        )}

        <Panel title={`${m.allocation ? 3 : 2}. Write the work`} note={`At least ${MIN_ANSWER} characters each. Your draft saves as you type.`}>
          <div className="space-y-8">
            {m.tasks.map((t, ti) => {
              const v = r.answers[t.id] ?? "";
              return (
                <div key={t.id}>
                  <Field label={t.title} hint={!done && `${v.trim().length} characters`}>{(p) => <><p className="mb-2 text-sm text-muted">{t.prompt}</p><Textarea {...p} rows={7} readOnly={done} value={v} onChange={(e) => set((x) => ({ answers: { ...x.answers, [t.id]: e.target.value } }))} /></>}</Field>
                  {done && (
                    <div className="mt-3 grid gap-3 md:grid-cols-2">
                      <div className="rounded-lg bg-sunken p-3 text-sm"><p className="font-bold">Coverage check</p><ul className="mt-1 space-y-1">{t.checks.map((c, i) => <li key={c.label} className="flex gap-2">{result.covered[ti][i] ? <Check size={16} className="mt-0.5 shrink-0 text-good" aria-label="Found" /> : <Circle size={16} className="mt-0.5 shrink-0 text-line-strong" aria-label="Not found" />}{c.label}</li>)}</ul></div>
                      <details className="rounded-lg bg-brand-soft p-3 text-sm"><summary className="font-bold">Compare with a model answer</summary><p className="mt-2">{t.model}</p></details>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Panel>
        {!done && <div className="flex flex-wrap items-center gap-3"><Button disabled={gaps.length > 0} onClick={submit}>Submit for feedback</Button>{gaps.length > 0 && <span className="text-sm text-muted">Still to do: {gaps.join(", ")}.</span>}</div>}
      </div>

      <aside className="order-first min-w-0 space-y-5 xl:order-2 xl:sticky xl:top-6 xl:self-start">
        <Panel title="The brief">
          <h3 className="font-bold">Objectives</h3><ul className="mb-4 mt-1 list-disc space-y-1 pl-5 text-sm marker:text-brand">{m.objectives.map((o) => <li key={o}>{o}</li>)}</ul>
          <h3 className="font-bold">Budget</h3><p className="mb-4 mt-1 text-sm">{m.budget}</p>
          <h3 className="font-bold">Constraints</h3><ul className="mt-1 list-disc space-y-1 pl-5 text-sm marker:text-brand">{m.constraints.map((o) => <li key={o}>{o}</li>)}</ul>
          {m.tool && <ButtonLink href={m.tool.href} variant="secondary" size="sm" className="mt-5 w-full">{m.tool.label}</ButtonLink>}
        </Panel>
      </aside>
    </div>
  );
}
