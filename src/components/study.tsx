"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronDown, CircleCheck, CircleDashed } from "lucide-react";
import { academyNumber, lessonHref, lessonNumber } from "@/content/academies";
import { day } from "@/lib/format";
import { recordStudied, useStore } from "@/lib/store";
import { studySummary, type Covered } from "@/lib/study";
import { cx, Progress } from "./ui";

function CoveredRow({ c, current, date }: { c: Covered; current?: string; date?: boolean }) {
  const done = !!c.rec.completedAt;
  const here = c.lesson.id === current;
  const Icon = done ? CircleCheck : CircleDashed;
  const facts = [done ? "Completed" : "In progress", date && c.at && day(c.at), c.rec.quizBest !== undefined && `quiz ${Math.round(c.rec.quizBest * 100)}%`];
  return (
    <li>
      <Link href={lessonHref(c.lesson.id)} aria-current={here ? "page" : undefined} className={cx("group flex items-start gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-sunken", here && "bg-brand-soft")}>
        <Icon size={16} className={cx("mt-0.5 shrink-0", done ? "text-brand" : "text-muted")} aria-hidden />
        <span className="min-w-0">
          <span className="block font-medium group-hover:text-brand"><span className="tabular-nums text-muted">{lessonNumber(c.lesson.id)}</span> {c.lesson.title}</span>
          <span className="block text-[13px] text-muted">{facts.filter(Boolean).join(", ")}</span>
        </span>
      </Link>
    </li>
  );
}

/** Done today, done in total, and links back to everything covered. Folds to one line below `xl` when `compact`. */
export function StudyPanel({ academy, current, compact }: { academy: string; current?: string; compact?: boolean }) {
  const { ready, state } = useStore();
  const [open, setOpen] = useState(false);
  if (!ready) return <div aria-hidden className={cx("animate-pulse rounded-xl bg-sunken", compact ? "h-16 xl:h-80" : "h-80")} />;
  const sum = studySummary(state);
  const n = sum.today.length + sum.todayOther.length;
  const groups = [...sum.covered].sort((a, b) => Number(b.academy.slug === academy) - Number(a.academy.slug === academy));
  return (
    <section aria-label="Study progress" className="rounded-xl border border-line bg-surface p-4">
      {compact && (
        <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex w-full items-center justify-between gap-3 text-left text-sm xl:hidden">
          <span><strong>{n} studied today</strong>, {sum.completed} of {sum.total} lessons in total</span>
          <span className="flex shrink-0 items-center gap-1 font-semibold text-brand">Covered so far <ChevronDown size={16} aria-hidden className={cx("transition-transform", open && "rotate-180")} /></span>
        </button>
      )}
      <div className={cx("space-y-5", compact && "xl:mt-0 xl:block", compact && (open ? "mt-4" : "hidden"))}>
        <div>
          <h2 className="flex items-baseline justify-between text-base font-bold">Today <span className="text-sm font-semibold text-muted">{n} studied</span></h2>
          {n ? (
            <ul className="-mx-2 mt-1">
              {sum.today.map((c) => <CoveredRow key={c.lesson.id} c={c} current={current} />)}
              {sum.todayOther.map((a) => (
                <li key={a.id} className="flex items-start gap-2 px-2 py-1.5 text-sm">
                  <CircleCheck size={16} className="mt-0.5 shrink-0 text-brand" aria-hidden />
                  {a.href ? <Link href={a.href} className="hover:text-brand hover:underline">{a.text}</Link> : a.text}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-1 text-sm text-muted">Nothing yet. A lesson appears here once you read to the end or check your answers.</p>
          )}
        </div>
        <div>
          <h2 className="flex items-baseline justify-between text-base font-bold">In total <span className="text-sm font-semibold text-muted">{sum.completed} of {sum.total} lessons</span></h2>
          <Progress value={sum.completed / sum.total} label="Lessons completed in total" className="mt-2" />
          {sum.samples > 0 && <p className="mt-1.5 text-[13px] text-muted">Doesn&rsquo;t count {sum.samples} sample lesson{sum.samples === 1 ? "" : "s"} from your first visit.</p>}
        </div>
        <div>
          <h2 className="text-base font-bold">Covered so far</h2>
          {groups.length ? (
            <div className="mt-1 divide-y divide-line">
              {groups.map((g) => (
                <details key={g.academy.slug} open={g.academy.slug === academy || groups.length === 1} className="group/acad py-1.5">
                  <summary className="flex list-none items-center justify-between gap-2 py-1 text-sm font-semibold [&::-webkit-details-marker]:hidden">
                    {academyNumber(g.academy)}. {g.academy.short}
                    <span className="flex items-center gap-1 font-normal text-muted">{g.lessons.length} <ChevronDown size={15} aria-hidden className="transition-transform group-open/acad:rotate-180" /></span>
                  </summary>
                  <ul className="-mx-2">{g.lessons.map((c) => <CoveredRow key={c.lesson.id} c={c} current={current} date />)}</ul>
                </details>
              ))}
            </div>
          ) : (
            <p className="mt-1 text-sm text-muted">Lessons you study will be listed here, so you can come back to them.</p>
          )}
        </div>
      </div>
    </section>
  );
}

/** Lesson page frame: the lesson with the study panel beside it, or above it on small screens. */
export function StudyLayout({ academy, current, children }: { academy: string; current: string; children: ReactNode }) {
  return (
    <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_288px] xl:gap-7">
      <aside className="no-print min-w-0 xl:sticky xl:top-6 xl:order-last xl:max-h-[calc(100dvh-3rem)] xl:self-start xl:overflow-y-auto">
        <StudyPanel academy={academy} current={current} compact />
      </aside>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

/** Put this after a lesson's text. Scrolling to it counts as having read the lesson. */
export function ReadMarker({ id }: { id: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { ready } = useStore();
  useEffect(() => {
    if (!ready || !ref.current) return;
    const seen = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      recordStudied(id);
      seen.disconnect();
    });
    seen.observe(ref.current);
    return () => seen.disconnect();
  }, [id, ready]);
  return <div ref={ref} aria-hidden className="h-px" />;
}
