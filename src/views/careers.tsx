"use client";

import Link from "next/link";
import { useState } from "react";
import { LessonRow } from "@/components/learning";
import { Ready } from "@/components/ready";
import { Badge, Button, cx, PageHeader, Panel, Progress, Table } from "@/components/ui";
import { CAREERS } from "@/content/careers";
import { getMission } from "@/content/missions";
import { gapsFor, readiness } from "@/lib/progress";
import { update } from "@/lib/store";
import type { AppState } from "@/lib/store/state";

export function CareersView() {
  return (
    <>
      <PageHeader title="Career Pathways" intro="Compare six marketing roles with your current skill ratings, then choose the one that should steer your recommendations." />
      <Ready>{(s) => <Body s={s} />}</Ready>
    </>
  );
}

function Body({ s }: { s: AppState }) {
  const [id, setId] = useState(s.profile.targetRole);
  const c = CAREERS.find((x) => x.id === id) ?? CAREERS[0];
  const isTarget = s.profile.targetRole === c.id;
  const gaps = gapsFor(s, c.id);
  return (
    <div className="grid gap-5 xl:grid-cols-[320px_minmax(0,1fr)]">
      <div role="group" aria-label="Roles" className="grid content-start gap-2 sm:grid-cols-2 xl:grid-cols-1">
        {CAREERS.map((x) => {
          const v = readiness(s, x.id);
          return (
            <button key={x.id} type="button" aria-pressed={c.id === x.id} onClick={() => setId(x.id)} className={cx("rounded-xl border p-4 text-left", c.id === x.id ? "border-brand bg-brand-soft" : "border-line bg-surface hover:bg-sunken")}>
              <span className="flex items-start justify-between gap-2"><span className="font-bold">{x.title}</span>{s.profile.targetRole === x.id && <Badge tone="brand">Target</Badge>}</span>
              <span className="mt-2 flex items-center gap-3"><Progress value={v} label={`${x.title} skill match`} className="flex-1 !bg-line" /><span className="text-sm font-semibold tabular-nums">{Math.round(v * 100)}%</span></span>
            </button>
          );
        })}
      </div>
      <div className="min-w-0 space-y-5">
        <Panel title={c.title} action={isTarget ? <Badge tone="good">Your target role</Badge> : <Button size="sm" onClick={() => update((st) => ({ ...st, profile: { ...st.profile, targetRole: c.id } }))}>Set as my target role</Button>}>
          <p className="max-w-[65ch]">{c.summary}</p>
          <div className="mt-5 grid gap-6 md:grid-cols-2">
            <div><h3 className="font-bold">A normal week</h3><ul className="mt-1 list-disc space-y-1 pl-5 text-sm marker:text-brand">{c.day.map((d) => <li key={d}>{d}</li>)}</ul></div>
            <div><h3 className="font-bold">How your background fits</h3><p className="mt-1 text-sm">{c.fit}</p></div>
          </div>
        </Panel>
        <Panel title={`Skill match: ${Math.round(readiness(s, c.id) * 100)}%`} note="Your ratings against typical requirements for the role. It's a study guide, not a hiring prediction.">
          <Table caption={`Skills for ${c.title}`} rows={gaps} rowKey={(g) => g.skill.id} columns={[
            { key: "s", label: "Skill", render: (g) => <Link href={`/skills#${g.skill.id}`} className="font-medium hover:text-brand hover:underline">{g.skill.name}</Link> },
            { key: "y", label: "You", right: true, render: (g) => (g.level ? g.level.toFixed(1) : "Not assessed") },
            { key: "n", label: "Needed", right: true, render: (g) => g.target },
            { key: "g", label: "Gap", right: true, render: (g) => (g.gap > 0 ? <strong>{g.gap.toFixed(1)}</strong> : <Badge tone="good">Met</Badge>) },
          ]} />
        </Panel>
        <div className="grid gap-5 lg:grid-cols-2">
          <Panel title="Key lessons"><div className="-mx-2">{c.lessons.map((l) => <LessonRow key={l} id={l} s={s} />)}</div></Panel>
          <Panel title="Missions to complete"><ul className="space-y-3 text-sm">{c.missions.map((m) => <li key={m} className="flex items-start justify-between gap-3"><Link href={`/missions/${m}`} className="font-medium hover:text-brand hover:underline">{getMission(m)?.title}</Link>{s.missions[m]?.submittedAt && <Badge tone="good">Submitted</Badge>}</li>)}</ul></Panel>
        </div>
        <Panel title="Interview practice" note="Answer out loud in two minutes. Use a real example where you have one, and say so when it was a simulation."><ol className="list-decimal space-y-2 pl-5">{c.interview.map((q) => <li key={q}>{q}</li>)}</ol></Panel>
      </div>
    </div>
  );
}
