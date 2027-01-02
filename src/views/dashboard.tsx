"use client";

import Link from "next/link";
import { useState } from "react";
import { BookOpen, Dumbbell, FlaskConical, FolderOpen, Plus, Target, Trash2, TrendingUp } from "lucide-react";
import { TProfile } from "@/components/charts";
import { LessonRow } from "@/components/learning";
import { Ready } from "@/components/ready";
import { Badge, Button, ButtonLink, Empty, Field, Input, Panel, Progress, Stat } from "@/components/ui";
import { ACADEMIES, lessonHref, lessonNumber } from "@/content/academies";
import { CAREERS, getCareer } from "@/content/careers";
import { getLesson, LESSONS } from "@/content/lessons";
import { getSkill } from "@/content/skills";
import { day, uid } from "@/lib/format";
import { academyLevel, activePaths, gapsFor, isDone, overall, recommended, strengths } from "@/lib/progress";
import { update } from "@/lib/store";
import { studySummary } from "@/lib/study";
import { hasSamples, withoutSamples } from "@/lib/store/seed";
import type { AppState } from "@/lib/store/state";

/** CRM sits in the middle so the profile actually reads as a T. */
export const T_ORDER = ["foundations", "brand", "content", "commercial", "leadership", "crm-lifecycle", "martech", "analytics", "performance-advertising", "seo-sem", "growth", "ai"];

export function tColumns(s: AppState) {
  const need: Record<string, number> = {};
  for (const [id, lvl] of Object.entries(getCareer(s.profile.targetRole)?.skills ?? {})) {
    const a = getSkill(id)?.academy;
    if (a) need[a] = Math.max(need[a] ?? 0, lvl);
  }
  return T_ORDER.map((slug) => {
    const a = ACADEMIES.find((x) => x.slug === slug)!;
    return { id: slug, label: a.short, level: academyLevel(s, a), target: need[slug], href: `/academies/${slug}` };
  });
}

const ACTIVITY_ICON = { lesson: BookOpen, simulation: FlaskConical, mission: Target, exercise: Dumbbell, portfolio: FolderOpen, skill: TrendingUp };

export function DashboardView() {
  return <Ready>{(s) => <Dashboard s={s} />}</Ready>;
}

function Dashboard({ s }: { s: AppState }) {
  const role = getCareer(s.profile.targetRole) ?? CAREERS[0];
  const paths = activePaths(s).slice(0, 4);
  const gaps = gapsFor(s).filter((g) => g.gap > 0).slice(0, 5);
  const recs = recommended(s);
  const done = LESSONS.filter((l) => isDone(s, l.id)).length;
  const next = recs[0] && getLesson(recs[0].id);
  const study = studySummary(s);
  const missionsDone = Object.values(s.missions).filter((m) => m.submittedAt).length;
  return (
    <div className="space-y-5">
      <section className="grid gap-8 rounded-xl bg-rail p-6 text-white sm:p-8 xl:grid-cols-[1.4fr_1fr]">
        <div>
          <h1 className="text-[28px] font-bold sm:text-[34px]">Welcome back, {s.profile.name}</h1>
          <p className="mt-2 max-w-[58ch] text-rail-text">
            Your CRM and lifecycle experience is the deep column of your T. You&rsquo;re working toward <strong className="text-white">{role.title}</strong>, so the fastest gains now are in {gaps.slice(0, 2).map((g) => g.skill.name).join(" and ") || "keeping your skills current"}.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            {next && <ButtonLink href={lessonHref(next.id)} className="!bg-white !text-rail hover:!bg-brand-soft">Continue: {lessonNumber(next.id)} {next.title}</ButtonLink>}
            <ButtonLink href="/ads-lab" className="!bg-rail-raised hover:!bg-brand">Open the ads simulators</ButtonLink>
          </div>
        </div>
        <div className="self-center">
          <div className="flex items-end justify-between">
            <span className="text-sm text-rail-text">Overall learning progress</span>
            <span className="font-display text-3xl font-bold">{Math.round(overall(s) * 100)}%</span>
          </div>
          <Progress value={overall(s)} label="Overall learning progress" className="mt-2 !bg-rail-raised [&>div]:!bg-[#2fc49a]" />
          <dl className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4 xl:grid-cols-2 [&_dt]:text-rail-text">
            <Stat label="Studied today" value={study.today.length + study.todayOther.length} />
            <Stat label="Lessons" value={`${done}/${LESSONS.length}`} />
            <Stat label="Missions" value={missionsDone} />
            <Stat label="Portfolio items" value={s.portfolio.length} />
          </dl>
        </div>
      </section>

      {hasSamples(s) && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-line bg-surface px-4 py-3 text-sm">
          <span>Some progress, goals and achievements here are sample data, so you can see how everything looks when it&rsquo;s in use.</span>
          <Button size="sm" variant="secondary" onClick={() => update(withoutSamples)}>Clear sample data</Button>
        </div>
      )}

      <Panel title="My marketing skill profile" note={`Compared with what a ${role.title} needs. Levels come from your own ratings, never from finishing lessons.`} action={<ButtonLink href="/skills" variant="secondary" size="sm">Update my skills</ButtonLink>}>
        <TProfile columns={tColumns(s)} />
      </Panel>

      <div className="grid gap-5 lg:grid-cols-2">
        <Panel title="Strongest existing skills">
          <ul className="space-y-3">
            {strengths(s).slice(0, 5).map(({ skill, level }) => (
              <li key={skill.id}>
                <div className="flex justify-between text-sm"><span className="font-medium">{skill.name}</span><span className="tabular-nums text-muted">{level.toFixed(1)} of 5</span></div>
                <Progress value={level / 5} label={`${skill.name} level`} className="mt-1" />
              </li>
            ))}
            {!strengths(s).length && <li className="text-sm text-muted">Rate your skills at Intermediate or above to see strengths here.</li>}
          </ul>
        </Panel>
        <Panel title="Biggest skill gaps" note={`Against ${role.title} requirements`} action={<Link href="/careers" className="text-sm font-semibold text-brand hover:underline">Change target role</Link>}>
          <ul className="divide-y divide-line">
            {gaps.map((g) => (
              <li key={g.skill.id} className="flex items-center justify-between gap-3 py-2 text-sm first:pt-0">
                <Link href={`/skills#${g.skill.id}`} className="font-medium hover:text-brand hover:underline">{g.skill.name}</Link>
                <span className="whitespace-nowrap tabular-nums text-muted">{g.level ? g.level.toFixed(1) : "Not assessed"} → {g.target}</span>
              </li>
            ))}
            {!gaps.length && <li className="text-sm text-muted">You meet every requirement for this role. Choose a new target in Career Pathways.</li>}
          </ul>
        </Panel>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Panel title="Recommended next lessons">
          <div className="-mx-2">{recs.map((r) => <LessonRow key={r.id} id={r.id} s={s} note={r.reason} />)}</div>
        </Panel>
        <Panel title="Active learning paths">
          {paths.length ? (
            <ul className="space-y-4">
              {paths.map((p) => (
                <li key={p.path.id}>
                  <div className="flex items-baseline justify-between gap-3">
                    <Link href={`/academies/${p.academy.slug}`} className="font-semibold hover:text-brand hover:underline">{p.path.title}</Link>
                    <span className="text-sm tabular-nums text-muted">{Math.round(p.done * p.path.lessons.length)} of {p.path.lessons.length}</span>
                  </div>
                  <Progress value={p.done} label={`${p.path.title} progress`} className="mt-1.5" />
                  <p className="mt-1 text-sm text-muted">Next: <Link href={lessonHref(p.next)} className="text-brand hover:underline">{lessonNumber(p.next)} {getLesson(p.next)?.title}</Link></p>
                </li>
              ))}
            </ul>
          ) : (
            <Empty title="No paths in progress" action={<ButtonLink href="/academies" size="sm">Browse academies</ButtonLink>}>Finish one lesson in any path and it will appear here.</Empty>
          )}
        </Panel>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Panel title="Recent achievements">
          {s.activity.length ? (
            <ul className="space-y-3">
              {s.activity.slice(0, 6).map((a) => {
                const Icon = ACTIVITY_ICON[a.kind];
                return (
                  <li key={a.id} className="flex items-start gap-3 text-sm">
                    <Icon size={18} className="mt-0.5 shrink-0 text-brand" aria-hidden />
                    <span className="min-w-0 flex-1">{a.href ? <Link href={a.href} className="hover:text-brand hover:underline">{a.text}</Link> : a.text}{a.sample && <> <Badge>Sample</Badge></>}</span>
                    <span className="shrink-0 text-muted">{day(a.at)}</span>
                  </li>
                );
              })}
            </ul>
          ) : (
            <Empty title="Nothing yet">Finish a lesson, run a simulation or submit a mission, and it will show up here.</Empty>
          )}
        </Panel>
        <Goals s={s} />
      </div>
    </div>
  );
}

function Goals({ s }: { s: AppState }) {
  const [text, setText] = useState("");
  const [due, setDue] = useState("");
  const [open, setOpen] = useState(false);
  const goals = [...s.goals].sort((a, b) => Number(a.done) - Number(b.done) || a.due.localeCompare(b.due));
  const today = new Date().toISOString().slice(0, 10);
  return (
    <Panel title="Upcoming learning goals" action={<Button size="sm" variant="secondary" aria-expanded={open} onClick={() => setOpen(!open)}><Plus size={15} aria-hidden /> Add goal</Button>}>
      {open && (
        <form className="mb-4 grid gap-3 rounded-lg bg-sunken p-3 sm:grid-cols-[1fr_150px_auto] sm:items-end" onSubmit={(e) => {
          e.preventDefault();
          update((st) => ({ ...st, goals: [...st.goals, { id: uid(), text: text.trim(), due, done: false }] }));
          setText(""); setDue(""); setOpen(false);
        }}>
          <Field label="Goal">{(p) => <Input {...p} required value={text} onChange={(e) => setText(e.target.value)} placeholder="Finish the technical SEO path" />}</Field>
          <Field label="Due">{(p) => <Input {...p} type="date" required min={today} value={due} onChange={(e) => setDue(e.target.value)} />}</Field>
          <Button type="submit" disabled={!text.trim() || !due}>Save goal</Button>
        </form>
      )}
      {goals.length ? (
        <ul className="space-y-2">
          {goals.map((g) => (
            <li key={g.id} className="flex items-start gap-3 text-sm">
              <label className="flex flex-1 items-start gap-3">
                <input type="checkbox" checked={g.done} onChange={() => update((st) => ({ ...st, goals: st.goals.map((x) => (x.id === g.id ? { ...x, done: !x.done } : x)) }))} className="mt-0.5 size-4 accent-brand" />
                <span className={g.done ? "text-muted line-through" : ""}>{g.text}{g.sample && <> <Badge>Sample</Badge></>}<span className={`block text-[13px] ${!g.done && g.due < today ? "font-semibold text-bad" : "text-muted"}`}>{!g.done && g.due < today ? "Overdue: " : "Due "}{day(g.due)}</span></span>
              </label>
              <button type="button" aria-label={`Delete goal: ${g.text}`} onClick={() => update((st) => ({ ...st, goals: st.goals.filter((x) => x.id !== g.id) }))} className="rounded p-1 text-muted hover:bg-sunken hover:text-bad"><Trash2 size={16} /></button>
            </li>
          ))}
        </ul>
      ) : (
        <Empty title="No goals yet">Add one small goal with a date.</Empty>
      )}
    </Panel>
  );
}
