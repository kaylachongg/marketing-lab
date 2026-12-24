"use client";

import { Check, CircleAlert, TriangleAlert } from "lucide-react";
import type { ReactNode } from "react";
import { cx } from "./ui";

export function Stepper({ steps, current, onGo, issues }: { steps: readonly string[]; current: number; onGo: (i: number) => void; issues: Set<number> }) {
  return (
    <ol className="flex gap-1 overflow-x-auto pb-1 lg:flex-col">
      {steps.map((s, i) => (
        <li key={s} className="shrink-0">
          <button type="button" onClick={() => onGo(i)} aria-current={current === i ? "step" : undefined} className={cx("flex min-h-10 w-full items-center gap-2.5 whitespace-nowrap rounded-lg px-3 text-left text-sm font-semibold", current === i ? "bg-brand-soft text-brand-strong" : "text-muted hover:bg-sunken")}>
            <span className={cx("grid size-6 shrink-0 place-items-center rounded-full text-xs", current === i ? "bg-brand text-white" : "bg-sunken text-ink")}>
              {i < current && !issues.has(i) ? <Check size={13} aria-label="Done" /> : i + 1}
            </span>
            {s}
            {issues.has(i) && i < steps.length - 1 && <span className="size-2 rounded-full bg-bad" role="img" aria-label="Needs attention" />}
          </button>
        </li>
      ))}
    </ol>
  );
}

export function Checks({ items, steps, onGo }: { items: { level: "error" | "warning"; text: string; step: number }[]; steps: readonly string[]; onGo: (i: number) => void }) {
  if (!items.length) return <p className="flex items-center gap-2 rounded-lg bg-good-soft px-4 py-3 text-sm"><Check size={18} className="text-good" aria-hidden /> No problems found. You&rsquo;re ready to launch.</p>;
  const sorted = [...items].sort((a, b) => a.level.localeCompare(b.level));
  return (
    <ul className="space-y-2">
      {sorted.map((c) => (
        <li key={c.text} className={cx("flex items-start gap-3 rounded-lg px-4 py-2.5 text-sm", c.level === "error" ? "bg-bad-soft" : "bg-warn-soft")}>
          {c.level === "error" ? <CircleAlert size={18} className="mt-0.5 shrink-0 text-bad" aria-hidden /> : <TriangleAlert size={18} className="mt-0.5 shrink-0 text-warn" aria-hidden />}
          <span className="flex-1"><strong>{c.level === "error" ? "Fix before launch: " : "Consider: "}</strong>{c.text}</span>
          <button type="button" onClick={() => onGo(c.step)} className="shrink-0 font-semibold text-brand hover:underline">Go to {steps[c.step]}</button>
        </li>
      ))}
    </ul>
  );
}

export const CharCount = ({ value, max }: { value: string; max: number }) => (
  <span className={cx("shrink-0 text-xs tabular-nums", value.length > max ? "font-bold text-bad" : "text-muted")}>{value.length}/{max}{value.length > max && " too long"}</span>
);

export function Delta({ now, before, lowerIsBetter, neutral }: { now: number | null; before: number | null | undefined; lowerIsBetter?: boolean; neutral?: boolean }) {
  if (now === null || before === null || before === undefined || !before) return null;
  const d = (now - before) / before;
  if (Math.abs(d) < 0.005) return <span className="text-muted">No change</span>;
  const good = lowerIsBetter ? d < 0 : d > 0;
  return <span className={neutral ? "text-muted" : good ? "text-good" : "text-bad"}>{d > 0 ? "▲" : "▼"} {Math.abs(d * 100).toFixed(0)}% vs last period</span>;
}

export const Section = ({ title, children, note }: { title: string; note?: ReactNode; children: ReactNode }) => (
  <div>
    <h2 className="text-xl font-bold">{title}</h2>
    {note && <p className="mb-4 mt-1 max-w-[68ch] text-muted">{note}</p>}
    {children}
  </div>
);
