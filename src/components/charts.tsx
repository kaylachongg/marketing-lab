"use client";

import { useState } from "react";
import { cx } from "./ui";

const SERIES = ["var(--color-s1)", "var(--color-s2)", "var(--color-s3)", "var(--color-s4)", "var(--color-s5)"];

function niceMax(v: number) {
  if (v <= 0) return 1;
  const p = 10 ** Math.floor(Math.log10(v));
  return [1, 2, 2.5, 5, 10].map((m) => m * p).find((m) => m >= v) ?? 10 * p;
}

export function LineChart({ title, labels, series, format }: { title: string; labels: string[]; series: { name: string; values: number[] }[]; format: (v: number) => string }) {
  const [hover, setHover] = useState<number | null>(null);
  const W = 640, H = 220, L = 58, R = 12, T = 12, B = 26;
  const max = niceMax(Math.max(...series.flatMap((s) => s.values), 0));
  const x = (i: number) => L + (labels.length < 2 ? 0 : (i * (W - L - R)) / (labels.length - 1));
  const y = (v: number) => T + (1 - v / max) * (H - T - B);
  const step = Math.max(1, Math.ceil(labels.length / 6));
  return (
    <figure>
      <figcaption className="mb-2 flex flex-wrap items-center justify-between gap-2 text-sm">
        <span className="font-semibold">{title}</span>
        {series.length > 1 && (
          <span className="flex flex-wrap gap-3 text-[13px] text-muted">
            {series.map((s, i) => (
              <span key={s.name} className="inline-flex items-center gap-1.5">
                <span className="h-0.5 w-4 rounded" style={{ background: SERIES[i] }} /> {s.name}
              </span>
            ))}
          </span>
        )}
      </figcaption>
      <div className="relative">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full touch-pan-y"
          role="img"
          tabIndex={0}
          aria-label={`${title}. ${series.map((s) => `${s.name}: from ${format(s.values[0] ?? 0)} to ${format(s.values.at(-1) ?? 0)}`).join(". ")}. Use arrow keys to read each point.`}
          onPointerMove={(e) => {
            const box = e.currentTarget.getBoundingClientRect();
            const px = ((e.clientX - box.left) / box.width) * W;
            setHover(Math.min(labels.length - 1, Math.max(0, Math.round(((px - L) / (W - L - R)) * (labels.length - 1)))));
          }}
          onPointerLeave={() => setHover(null)}
          onBlur={() => setHover(null)}
          onKeyDown={(e) => {
            const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
            if (!d) return;
            e.preventDefault();
            setHover((h) => Math.min(labels.length - 1, Math.max(0, (h ?? -1) + d)));
          }}
        >
          {[0, 0.5, 1].map((f) => (
            <g key={f}>
              <line x1={L} x2={W - R} y1={y(max * f)} y2={y(max * f)} stroke="var(--color-line)" />
              <text x={L - 8} y={y(max * f) + 4} textAnchor="end" fontSize="12" fill="var(--color-muted)">
                {format(max * f)}
              </text>
            </g>
          ))}
          {labels.map((l, i) =>
            i % step === 0 ? (
              <text key={i} x={x(i)} y={H - 6} textAnchor={i === 0 ? "start" : "middle"} fontSize="12" fill="var(--color-muted)">
                {l}
              </text>
            ) : null,
          )}
          {hover !== null && <line x1={x(hover)} x2={x(hover)} y1={T} y2={H - B} stroke="var(--color-line-strong)" />}
          {series.map((s, i) => (
            <polyline key={s.name} fill="none" stroke={SERIES[i]} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" points={s.values.map((v, j) => `${x(j)},${y(v)}`).join(" ")} />
          ))}
          {hover !== null && series.map((s, i) => <circle key={s.name} cx={x(hover)} cy={y(s.values[hover] ?? 0)} r="4.5" fill={SERIES[i]} stroke="var(--color-surface)" strokeWidth="2" />)}
        </svg>
        {hover !== null && (
          <div
            className="pointer-events-none absolute top-0 z-10 rounded-lg bg-rail px-3 py-2 text-[13px] text-white shadow-lg"
            style={{ left: `${(x(hover) / W) * 100}%`, transform: hover > labels.length / 2 ? "translateX(calc(-100% - 10px))" : "translateX(10px)" }}
          >
            <div className="text-rail-text">{labels[hover]}</div>
            {series.map((s) => (
              <div key={s.name} className="whitespace-nowrap">
                {s.name}: <strong>{format(s.values[hover] ?? 0)}</strong>
              </div>
            ))}
          </div>
        )}
      </div>
    </figure>
  );
}

/** Horizontal bars with every value labelled, so no axis or legend is needed. */
export function BarList({ title, rows, format, max }: { title?: string; rows: { label: string; value: number; note?: string }[]; format: (v: number) => string; max?: number }) {
  const top = max ?? Math.max(...rows.map((r) => r.value), 0);
  return (
    <figure>
      {title && <figcaption className="mb-3 text-sm font-semibold">{title}</figcaption>}
      <ul className="space-y-2.5">
        {rows.map((r) => (
          <li key={r.label} title={r.note ? `${r.label}: ${format(r.value)} (${r.note})` : undefined}>
            <div className="flex justify-between gap-3 text-sm">
              <span className="min-w-0 truncate">{r.label}</span>
              <span className="shrink-0 font-semibold tabular-nums">{format(r.value)}</span>
            </div>
            <div className="mt-1 h-3">
              <div className="h-full rounded-r bg-s1 transition-[width]" style={{ width: `${top > 0 ? Math.max(r.value > 0 ? 1 : 0, (r.value / top) * 100) : 0}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </figure>
  );
}

export interface TColumn {
  id: string;
  label: string;
  level: number | null;
  target?: number;
  href?: string;
}

/**
 * The T-shaped profile: a crossbar of disciplines with a column hanging from each.
 * Filled cells are the current level; outlined cells are what the target role still asks for.
 */
export function TProfile({ columns }: { columns: TColumn[] }) {
  return (
    <div>
      <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))` }}>
        {columns.map((c, i) => {
          const lvl = c.level ?? 0;
          const summary = `${c.label}: ${c.level === null ? "not assessed" : `level ${lvl.toFixed(1)} of 5`}${c.target ? `, target ${c.target}` : ""}`;
          return (
            <a key={c.id} href={c.href} title={summary} aria-label={summary} className="group block min-w-0">
              <span className={cx("flex h-24 items-center justify-center bg-rail text-center text-xs font-semibold text-white group-hover:bg-rail-raised lg:h-10", i === 0 && "rounded-l-lg", i === columns.length - 1 && "rounded-r-lg", "-mx-0.5")}>
                <span className="[writing-mode:vertical-rl] lg:[writing-mode:horizontal-tb]">{c.label}</span>
              </span>
              <span className="mt-1 block space-y-1">
                {[1, 2, 3, 4, 5].map((n) => {
                  const fill = Math.min(1, Math.max(0, lvl - (n - 1)));
                  const wanted = !!c.target && n <= c.target;
                  return (
                    <span key={n} className={cx("relative block h-6 overflow-hidden", n === 5 && "rounded-b-md", wanted && fill < 1 ? "border border-dashed border-brand/60 bg-surface" : "bg-sunken")}>
                      <span className="absolute inset-x-0 top-0 bg-s1" style={{ height: `${fill * 100}%` }} />
                    </span>
                  );
                })}
              </span>
            </a>
          );
        })}
      </div>
      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[13px] text-muted">
        <span className="inline-flex items-center gap-2"><span className="size-3 bg-s1" /> Your level (1 to 5, top to bottom)</span>
        <span className="inline-flex items-center gap-2"><span className="size-3 border border-dashed border-brand" /> Still needed for your target role</span>
      </div>
    </div>
  );
}
