"use client";

import Link from "next/link";
import { useState } from "react";
import { ICONS } from "@/components/icons";
import { LessonRow, Quiz, ScoreBadge, SortActivity } from "@/components/learning";
import { LessonBody } from "@/components/markdown";
import { Ready } from "@/components/ready";
import { ReadMarker, StudyPanel } from "@/components/study";
import { Badge, Button, ButtonLink, Callout, Empty, Input, PageHeader, Panel, Progress } from "@/components/ui";
import { ACADEMIES, academyLessons, academyNumber, getAcademy, homeAcademy, homeLessons, lessonHref, lessonNumber } from "@/content/academies";
import { getLesson, LESSONS } from "@/content/lessons";
import { getSkill } from "@/content/skills";
import { academyLevel, academyProgress, isDone, share, skillLevel } from "@/lib/progress";
import { completeLesson, recordLessonScore, reopenLesson, useStore } from "@/lib/store";
import { LessonAsk } from "./ask";

export function AcademiesView() {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const hits = q ? LESSONS.filter((l) => `${l.title} ${l.summary}`.toLowerCase().includes(q)) : [];
  return (
    <>
      <PageHeader title="Marketing Academies" intro={`Twelve disciplines and ${LESSONS.length} lessons. Google Ads, Meta Ads, SEO and SEM go the deepest, because that's where your biggest gaps are.`} />
      <Ready>
        {(s) => (
          <>
            <Input type="search" aria-label="Search lessons" placeholder="Search lessons, for example “negative keywords”" value={query} onChange={(e) => setQuery(e.target.value)} className="mb-5 max-w-md" />
            {q ? (
              hits.length ? (
                <Panel title={`${hits.length} lesson${hits.length === 1 ? "" : "s"} found`}><div className="-mx-2">{hits.map((l) => <LessonRow key={l.id} id={l.id} s={s} />)}</div></Panel>
              ) : (
                <Empty title="No lessons match" action={<Button size="sm" variant="secondary" onClick={() => setQuery("")}>Clear search</Button>}>Try a shorter word, such as “bidding” or “audit”.</Empty>
              )
            ) : (
              <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {ACADEMIES.map((a) => {
                  const Icon = ICONS[a.icon];
                  const n = academyLessons(a).length;
                  const lvl = academyLevel(s, a);
                  return (
                    <li key={a.slug}>
                      <Link href={`/academies/${a.slug}`} className="group flex h-full flex-col rounded-xl border border-line bg-surface p-5 transition-colors hover:border-brand">
                        <span className="flex items-start gap-3">
                          <Icon size={22} className="mt-0.5 shrink-0 text-brand" aria-hidden />
                          <span className="font-display text-[17px] font-bold leading-snug group-hover:text-brand">{academyNumber(a)}. {a.title}</span>
                        </span>
                        <span className="mt-2 flex-1 text-sm text-muted">{a.summary}</span>
                        <span className="mt-4 flex justify-between text-[13px] text-muted">
                          <span>{n} lessons, {a.paths.length} path{a.paths.length > 1 ? "s" : ""}</span>
                          <span>{lvl === null ? "Skill not assessed" : `Skill level ${lvl.toFixed(1)}`}</span>
                        </span>
                        <Progress value={academyProgress(s, a)} label={`${a.title} progress`} className="mt-2" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </>
        )}
      </Ready>
    </>
  );
}

export function AcademyView({ slug }: { slug: string }) {
  const a = getAcademy(slug)!;
  return (
    <>
      <PageHeader title={`${academyNumber(a)}. ${a.title}`} intro={a.summary} back={{ href: "/academies", label: "All academies" }} />
      <Ready>
        {(s) => {
          const next = academyLessons(a).find((id) => !isDone(s, id));
          return (
            <div className="grid gap-5 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
              <div className="space-y-5">
                {a.background && <Callout title="What you already bring">{a.background}</Callout>}
                {a.paths.map((p) => (
                  <Panel key={p.id} title={p.title} note={`Outcome: ${p.outcome}`} action={<Badge tone={share(s, p.lessons) === 1 ? "good" : "neutral"}>{p.lessons.filter((id) => isDone(s, id)).length} of {p.lessons.length} done</Badge>}>
                    <Progress value={share(s, p.lessons)} label={`${p.title} progress`} className="mb-3" />
                    <div className="-mx-2">{p.lessons.map((id) => <LessonRow key={id} id={id} s={s} />)}</div>
                  </Panel>
                ))}
              </div>
              <div className="space-y-5">
                <StudyPanel academy={a.slug} />
                <Panel title="Progress in this academy">
                  <p className="font-display text-3xl font-bold">{Math.round(academyProgress(s, a) * 100)}%</p>
                  <Progress value={academyProgress(s, a)} label="Academy progress" className="my-3" />
                  {next ? <ButtonLink href={lessonHref(next)} className="w-full">Continue: {lessonNumber(next)} {getLesson(next)?.title}</ButtonLink> : <p className="text-sm">You&rsquo;ve finished every lesson here. <Link href="/skills" className="font-semibold text-brand underline">Review your skill rating</Link> if you have evidence.</p>}
                </Panel>
                <Panel title="Topics">
                  <dl className="space-y-3">{a.topics.map((t) => <div key={t.title}><dt className="font-semibold">{t.title}</dt><dd className="text-sm text-muted">{t.text}</dd></div>)}</dl>
                </Panel>
                <Panel title="Competencies" note="What you should be able to do">
                  <ul className="list-disc space-y-1.5 pl-5 text-sm marker:text-brand">{a.competencies.map((c) => <li key={c}>{c}</li>)}</ul>
                </Panel>
                <Panel title="Related skills">
                  <ul className="space-y-2 text-sm">
                    {a.skills.map((id) => {
                      const lvl = skillLevel(s, id);
                      return <li key={id} className="flex justify-between gap-3"><Link href={`/skills#${id}`} className="hover:text-brand hover:underline">{getSkill(id)?.name}</Link><span className="shrink-0 text-muted">{lvl === null ? "Not assessed" : lvl.toFixed(1)}</span></li>;
                    })}
                  </ul>
                </Panel>
              </div>
            </div>
          );
        }}
      </Ready>
    </>
  );
}

export function LessonView({ id }: { id: string }) {
  const l = getLesson(id)!;
  const a = homeAcademy(id);
  const { state: s, ready } = useStore();
  const rec = s.lessons[id];
  const done = isDone(s, id);
  const path = a.paths.find((p) => p.lessons.includes(id));
  const siblings = homeLessons(a);
  const order = path?.lessons ?? [];
  const nextId = order[order.indexOf(id) + 1];
  return (
    <div className="mx-auto max-w-[760px]">
      <PageHeader title={`${lessonNumber(id)} ${l.title}`} intro={l.summary} back={{ href: `/academies/${a.slug}`, label: `${academyNumber(a)}. ${a.title}` }} />
      <p className="-mt-4 mb-4 text-sm font-medium text-muted">Academy {academyNumber(a)} of {ACADEMIES.length}, lesson {siblings.indexOf(id) + 1} of {siblings.length}{path && ` (${path.title})`}</p>
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <Badge>{l.minutes} min</Badge>
        <Badge>{l.level}</Badge>
        <Badge tone="brand">Skill: {getSkill(l.skill)?.name}</Badge>
        {ready && done && <Badge tone="good">Completed</Badge>}
      </div>
      <article className="rounded-xl border border-line bg-surface p-5 sm:p-8">
        <h2 className="text-lg font-bold">You&rsquo;ll be able to</h2>
        <ul className="mb-6 mt-2 list-disc space-y-1 pl-5 marker:text-brand">{l.objectives.map((o) => <li key={o}>{o}</li>)}</ul>
        {l.bridge && <div className="mb-7"><Callout tone="pro" title="From your CRM experience">{l.bridge}</Callout></div>}
        <LessonBody text={l.body} />
        <ReadMarker id={id} />
      </article>
      <LessonAsk lesson={id} />
      {l.practice && (
        <Panel className="mt-5" title={l.practice.title} action={<ScoreBadge score={rec?.practiceBest} />}>
          <SortActivity ex={l.practice} onScore={(v) => recordLessonScore(id, "practiceBest", v)} />
        </Panel>
      )}
      <Panel className="mt-5" title="Check your understanding" action={<ScoreBadge score={rec?.quizBest} />}>
        <Quiz lesson={id} questions={l.quiz} onScore={(v) => recordLessonScore(id, "quizBest", v)} />
      </Panel>
      {l.tool && (
        <Panel className="mt-5" title="Now use it">
          <p className="mb-3 text-muted">Reading builds knowledge. Practical execution needs you to do the work.</p>
          <ButtonLink href={l.tool.href} variant="secondary">{l.tool.label}</ButtonLink>
        </Panel>
      )}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          {done ? <Button variant="secondary" onClick={() => reopenLesson(id)}>Mark as not completed</Button> : <Button disabled={!ready} onClick={() => completeLesson(id, l.title, lessonHref(id))}>Mark lesson complete</Button>}
          {done && <span className="text-sm text-muted">Your skill level doesn&rsquo;t change. <Link href={`/skills#${l.skill}`} className="font-semibold text-brand underline">Rate it yourself</Link>.</span>}
        </div>
        {nextId && <ButtonLink href={lessonHref(nextId)} variant={done ? "primary" : "ghost"}>Next: {lessonNumber(nextId)} {getLesson(nextId)?.title}</ButtonLink>}
      </div>
    </div>
  );
}
