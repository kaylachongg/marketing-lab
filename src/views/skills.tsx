"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { TProfile } from "@/components/charts";
import { KindBadge } from "@/components/evidence";
import { Ready } from "@/components/ready";
import { Badge, Button, ButtonLink, Callout, cx, Field, PageHeader, Panel, Select, Table, Textarea } from "@/components/ui";
import { ACADEMIES } from "@/content/academies";
import { getCareer } from "@/content/careers";
import { LEVEL_GUIDE, SKILLS } from "@/content/skills";
import { evidenceFor } from "@/lib/evidence";
import { day } from "@/lib/format";
import { log, update } from "@/lib/store";
import { averageLevel, type AppState, type SkillRating } from "@/lib/store/state";
import { DIMENSION_NAMES, DIMENSIONS, LEVEL_NAMES, type Level, type Skill } from "@/lib/types";
import { T_ORDER, tColumns } from "@/views/dashboard";

const blank = (): SkillRating => ({ knowledge: 0, execution: 0, analysis: 0, decision: 0, note: "", updatedAt: "", source: "self" });

export function SkillsView() {
  return (
    <>
      <PageHeader title="My Skills" intro="Your honest record of what you know, what you can do, how you analyse and how you decide. Only you can change a level. Lessons, quizzes and missions add evidence, never proficiency." />
      <Ready>{(s) => <Body s={s} />}</Ready>
    </>
  );
}

function Body({ s }: { s: AppState }) {
  const [open, setOpen] = useState<string | null>(null);
  useEffect(() => {
    const read = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!SKILLS.some((k) => k.id === id)) return;
      setOpen(id);
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: "start" }));
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);
  const role = getCareer(s.profile.targetRole);
  return (
    <div className="space-y-5">
      <Panel title="T-shaped profile" note={`Each column averages the skills in one discipline. Markers show what a ${role?.title} needs.`} action={<ButtonLink href="/careers" size="sm" variant="secondary">Change target role</ButtonLink>}><TProfile columns={tColumns(s)} /></Panel>
      <details className="rounded-xl border border-line bg-surface p-5">
        <summary className="font-display text-lg font-bold">What each level means</summary>
        <div className="mt-4"><Table caption="Level guide" rows={[1, 2, 3, 4, 5]} rowKey={String} columns={[{ key: "l", label: "Level", render: (l) => <strong className="whitespace-nowrap">{l}. {LEVEL_NAMES[l]}</strong> }, ...DIMENSIONS.map((d) => ({ key: d, label: DIMENSION_NAMES[d], render: (l: number) => <span className="block min-w-36">{LEVEL_GUIDE[d][l]}</span> }))]} /></div>
      </details>
      {T_ORDER.map((slug) => ACADEMIES.find((a) => a.slug === slug)!).map((a) => (
        <Panel key={a.slug} title={a.title}>
          <ul className="divide-y divide-line">
            {SKILLS.filter((k) => k.academy === a.slug).map((k) => <Row key={k.id} k={k} s={s} open={open === k.id} toggle={() => setOpen(open === k.id ? null : k.id)} />)}
          </ul>
        </Panel>
      ))}
    </div>
  );
}

function Row({ k, s, open, toggle }: { k: Skill; s: AppState; open: boolean; toggle: () => void }) {
  const r = s.skills[k.id];
  const avg = averageLevel(r);
  return (
    <li id={k.id} className="scroll-mt-20 py-1">
      <button type="button" aria-expanded={open} aria-controls={`${k.id}-panel`} onClick={toggle} className="flex w-full flex-wrap items-center gap-x-5 gap-y-2 rounded-lg px-2 py-3 text-left hover:bg-sunken">
        <span className="min-w-0 flex-1 basis-56"><span className="block font-semibold">{k.name}</span><span className="block text-sm text-muted">{k.description}</span></span>
        <span className="flex gap-4" aria-hidden>
          {DIMENSIONS.map((d) => <span key={d} className="w-14"><span className="block text-xs text-muted">{DIMENSION_NAMES[d].split(/[ -]/)[0]}</span><span className="mt-1 flex gap-0.5">{[1, 2, 3, 4, 5].map((n) => <span key={n} className={cx("h-2 flex-1 rounded-sm", n <= (r?.[d] ?? 0) ? "bg-brand" : "bg-line")} />)}</span></span>)}
        </span>
        <span className="w-32 text-sm">{avg === null ? <span className="text-muted">Not assessed</span> : <><strong>{avg.toFixed(1)}</strong> <span className="text-muted">of 5</span></>}<span className="block text-xs text-muted">{r ? (r.source === "self" ? "Rated by you" : "Estimate") : ""}</span></span>
        <ChevronDown size={18} aria-hidden className={cx("text-muted transition-transform", open && "rotate-180")} />
      </button>
      {open && <div id={`${k.id}-panel`}><Editor key={r?.updatedAt} k={k} s={s} r={r} /></div>}
    </li>
  );
}

function Editor({ k, s, r }: { k: Skill; s: AppState; r?: SkillRating }) {
  const [d, setD] = useState<SkillRating>(r ?? blank());
  const evidence = evidenceFor(s, k.id);
  const fresh = r ? evidence.filter((e) => e.at > r.updatedAt).length : 0;
  const claims = d.execution >= 3 && !evidence.some((e) => e.kind === "professional");
  const dirty = DIMENSIONS.some((x) => d[x] !== (r?.[x] ?? 0)) || d.note !== (r?.note ?? "") || r?.source === "estimate";
  return (
    <div className="grid gap-6 rounded-lg bg-page p-4 lg:grid-cols-2">
      <div className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          {DIMENSIONS.map((x) => <Field key={x} label={DIMENSION_NAMES[x]} hint={LEVEL_GUIDE[x][d[x]]}>{(p) => <Select {...p} value={d[x]} onChange={(e) => setD({ ...d, [x]: Number(e.target.value) as Level })}>{LEVEL_NAMES.map((n, i) => <option key={n} value={i}>{i ? `${i}. ${n}` : n}</option>)}</Select>}</Field>)}
        </div>
        <Field label="Why this level?" hint="Name the work that supports it.">{(p) => <Textarea {...p} rows={3} value={d.note} onChange={(e) => setD({ ...d, note: e.target.value })} />}</Field>
        <div className="flex flex-wrap items-center gap-3">
          <Button disabled={!dirty} onClick={() => update((st) => log({ ...st, skills: { ...st.skills, [k.id]: { ...d, source: "self", updatedAt: new Date().toISOString() } } }, { kind: "skill", text: `Updated your ${k.name} rating`, href: `/skills#${k.id}` }))}>{r?.source === "estimate" ? "Confirm rating" : "Save rating"}</Button>
          {r?.source === "self" && !dirty && <span role="status" className="text-sm text-muted">Saved {day(r.updatedAt)}</span>}
        </div>
      </div>
      <div>
        <h3 className="font-bold">Evidence</h3>
        {fresh > 0 && <p className="mt-1 text-sm text-muted">{fresh} new {fresh === 1 ? "item" : "items"} since you last rated this. Does your rating still fit?</p>}
        {evidence.length ? (
          <ul className="mt-2 space-y-2">{evidence.slice(0, 8).map((e) => <li key={e.id} className="flex items-start justify-between gap-3 text-sm"><span><Link href={e.href} className="font-medium hover:text-brand hover:underline">{e.label}</Link><span className="block text-muted">{e.detail}, {day(e.at)}</span></span>{e.kind === "lesson" ? <Badge>Learning</Badge> : <KindBadge kind={e.kind} />}</li>)}</ul>
        ) : <p className="mt-1 text-sm text-muted">Nothing recorded in MarketingLab yet. <Link href={`/academies/${k.academy}`} className="font-semibold text-brand hover:underline">Open the academy</Link> or <Link href="/portfolio" className="font-semibold text-brand hover:underline">add professional work</Link>.</p>}
        {claims && <div className="mt-4"><Callout tone="warn">Level 3 or above in practical execution means routine work done without help. Add a professional example to your portfolio to back it up.</Callout></div>}
      </div>
    </div>
  );
}
