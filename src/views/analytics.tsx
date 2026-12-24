"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, CircleAlert, Copy } from "lucide-react";
import { BarList } from "@/components/charts";
import { LessonRow, ScoreBadge } from "@/components/learning";
import { Ready } from "@/components/ready";
import { Badge, Button, ButtonLink, Callout, Empty, Field, Input, PageHeader, Panel, Progress, Select, Stat, Table, Tabs, Textarea } from "@/components/ui";
import { ANALYTICS_MODULES, ANALYTICS_TOOLS, CAMPAIGNS, getAnalyticsTool, PATHS, SQL_TASKS } from "@/content/datasets";
import { abTest, addUp, attribute, buildUtm, groupBy, METRIC_FN, MODELS, sampleSize, utmProblems, type Dim, type MetricId, type Model } from "@/lib/analytics";
import { mult, num, pct, rm } from "@/lib/format";
import { share, isDone } from "@/lib/progress";
import { runSql, sameResult, type SqlResult } from "@/lib/sql";
import { addPortfolio, recordExercise } from "@/lib/store";

export function AnalyticsView() {
  return (
    <>
      <PageHeader title="Marketing Analytics" intro="Learn how to collect, analyse and explain marketing data, then practise on sample datasets." />
      <Ready>
        {(s) => (
          <div className="space-y-5">
            <Panel title="Tools and exercises" note="Everything runs in your browser on sample data. No analytics account is connected.">
              <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {ANALYTICS_TOOLS.map((t) => (
                  <li key={t.id} className="flex flex-col rounded-lg border border-line p-4">
                    <h3 className="font-bold">{t.title}</h3><p className="mt-1 flex-1 text-sm text-muted">{t.text}</p>
                    <div className="mt-3 flex items-center justify-between"><ButtonLink size="sm" variant={t.id === "dashboard" ? "primary" : "secondary"} href={`/analytics/${t.id}`}>Open</ButtonLink><ScoreBadge score={s.exercises[`an-${t.id}`]?.best} /></div>
                  </li>
                ))}
              </ul>
            </Panel>
            <Panel title="Learning modules" action={<Badge tone="brand">{ANALYTICS_MODULES.filter((m) => isDone(s, m.lesson)).length} of {ANALYTICS_MODULES.length} done</Badge>}>
              <Progress value={share(s, ANALYTICS_MODULES.map((m) => m.lesson))} label="Analytics modules completed" className="mb-3" />
              <div className="-mx-2 grid gap-x-6 md:grid-cols-2">{ANALYTICS_MODULES.map((m) => <LessonRow key={m.lesson} id={m.lesson} s={s} />)}</div>
            </Panel>
          </div>
        )}
      </Ready>
    </>
  );
}

export function AnalyticsToolView({ id }: { id: string }) {
  const t = getAnalyticsTool(id)!;
  return (
    <>
      <PageHeader title={t.title} intro={t.text} back={{ href: "/analytics", label: "Marketing Analytics" }} />
      <Ready>
        {() => (id === "dashboard" ? <Workbench /> : id === "sql" ? <SqlLab /> : id === "attribution" ? <Attribution /> : id === "calculator" ? <Calculator /> : id === "ab-test" ? <AbTest /> : <Utm />)}
      </Ready>
    </>
  );
}

const METRICS: Record<MetricId, { label: string; f: (v: number | null) => string }> = {
  cost: { label: "Spend", f: rm }, revenue: { label: "Revenue", f: rm }, conversions: { label: "Conversions", f: (v) => num(v ?? 0) }, clicks: { label: "Clicks", f: (v) => num(v ?? 0) },
  ctr: { label: "CTR", f: (v) => pct(v) }, cpc: { label: "CPC", f: rm }, cvr: { label: "Conversion rate", f: (v) => pct(v) }, cpa: { label: "CPA", f: rm }, roas: { label: "ROAS", f: mult },
};
const MONTHS: Record<string, string> = { "2026-09": "September 2026", "2026-10": "October 2026", "2026-11": "November 2026" };
const CHANNELS = [...new Set(CAMPAIGNS.map((c) => c.channel))];

/** Answers come from the dataset itself, so they can't drift from it. */
const QUESTIONS: { id: string; q: string; hint: string; options?: string[]; answer: string; why: string }[] = (() => {
  const by = (m: string, ch: string) => addUp(CAMPAIGNS.filter((c) => c.month === m && c.channel === ch));
  const vid = (m: string) => addUp(CAMPAIGNS.filter((c) => c.month === m && c.campaign === "Prospecting video"));
  const all = addUp(CAMPAIGNS);
  return [
    { id: "blend", q: "What is the blended ROAS across everything, all three months?", hint: "One decimal place", answer: (all.revenue / all.cost).toFixed(1), why: "Total revenue divided by total spend. It can't be double counted, so it's the safest number for leadership." },
    { id: "cpa", q: "What was the Meta Ads CPA in November 2026, in RM?", hint: "To the nearest ringgit", answer: String(Math.round(by("2026-11", "Meta Ads").cost / by("2026-11", "Meta Ads").conversions)), why: "Filter to Meta Ads and November, then divide spend by conversions." },
    { id: "fatigue", q: "The prospecting video gets worse every month. Which metric shows the main cause?", hint: "", options: ["CPM", "CTR", "Average order value"], answer: "CTR", why: `CTR fell from ${pct(vid("2026-09").clicks / vid("2026-09").impressions)} to ${pct(vid("2026-11").clicks / vid("2026-11").impressions)} while impressions stayed similar. That pattern points to creative fatigue.` },
    { id: "decide", q: "You have RM2,000 more for December to win new customers. Where's the best-supported place to put it?", hint: "", options: ["Brand search", "Standing desks (Google)", "Prospecting video (Meta)", "Cart retargeting"], answer: "Standing desks (Google)", why: "Brand search and retargeting look efficient, but mostly reach people who already know you and can't absorb much more spend. The video is fatigued. Standing desks scaled while its ROAS held at 7x or better." },
  ];
})();

function Workbench() {
  const [month, setMonth] = useState("all");
  const [channel, setChannel] = useState("all");
  const [dim, setDim] = useState<Dim>("channel");
  const [metric, setMetric] = useState<MetricId>("roas");
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);
  const [insight, setInsight] = useState("");
  const [saved, setSaved] = useState(false);
  const rows = CAMPAIGNS.filter((c) => (month === "all" || c.month === month) && (channel === "all" || c.channel === channel));
  const groups = groupBy(rows, dim).map((g) => ({ ...g, name: dim === "month" ? MONTHS[g.name] : g.name }));
  const total = addUp(rows);
  const m = METRICS[metric];
  const right = (q: (typeof QUESTIONS)[number]) => (q.options ? answers[q.id] === q.answer : Math.abs(Number((answers[q.id] ?? "").replace(/[^\d.]/g, "")) - Number(q.answer)) < (q.answer.includes(".") ? 0.051 : 1.01) && !!answers[q.id]);
  const score = QUESTIONS.filter(right).length;
  const csv = () => {
    const head = Object.keys(CAMPAIGNS[0]) as (keyof (typeof CAMPAIGNS)[number])[];
    const blob = new Blob([[head.join(","), ...rows.map((r) => head.map((h) => r[h]).join(","))].join("\n")], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "kasa-living-sample.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  };
  const view = `${METRICS[metric].label} by ${dim}, ${month === "all" ? "September to November 2026" : MONTHS[month]}${channel === "all" ? "" : `, ${channel} only`}`;
  return (
    <div className="space-y-5">
      <Panel title="Kasa Living, September to November 2026" note="An invented furniture brand. Sample data for practice." action={<Button size="sm" variant="secondary" onClick={csv}>Download CSV</Button>}>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Field label="Month">{(p) => <Select {...p} value={month} onChange={(e) => setMonth(e.target.value)}><option value="all">All months</option>{Object.entries(MONTHS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select>}</Field>
          <Field label="Channel">{(p) => <Select {...p} value={channel} onChange={(e) => setChannel(e.target.value)}><option value="all">All channels</option>{CHANNELS.map((c) => <option key={c}>{c}</option>)}</Select>}</Field>
          <Field label="Group by">{(p) => <Select {...p} value={dim} onChange={(e) => setDim(e.target.value as Dim)}><option value="channel">Channel</option><option value="campaign">Campaign</option><option value="month">Month</option></Select>}</Field>
          <Field label="Chart metric">{(p) => <Select {...p} value={metric} onChange={(e) => setMetric(e.target.value as MetricId)}>{Object.entries(METRICS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}</Select>}</Field>
        </div>
        <dl className="my-6 grid grid-cols-2 gap-4 sm:grid-cols-5">
          {(["cost", "revenue", "conversions", "cpa", "roas"] as MetricId[]).map((k) => <Stat key={k} label={METRICS[k].label} value={METRICS[k].f(METRIC_FN[k](total))} />)}
        </dl>
        <BarList title={view} rows={groups.map((g) => ({ label: g.name, value: METRIC_FN[metric](g) ?? 0, note: `${rm(g.cost)} spend` })).sort((a, b) => (dim === "month" ? 0 : b.value - a.value))} format={m.f} />
        <div className="mt-6">
          <Table caption="Campaign data by group" rows={groups} rowKey={(g) => g.name} columns={[{ key: "n", label: dim === "channel" ? "Channel" : dim === "campaign" ? "Campaign" : "Month", render: (g) => g.name }, ...(Object.keys(METRICS) as MetricId[]).map((k) => ({ key: k, label: METRICS[k].label, right: true, render: (g: (typeof groups)[number]) => METRICS[k].f(METRIC_FN[k](g)) }))]} />
        </div>
      </Panel>
      <Panel title="Answer these with the workbench">
        <ol className="space-y-5">
          {QUESTIONS.map((q, i) => (
            <li key={q.id}>
              <Field label={`${i + 1}. ${q.q}`} hint={q.hint || undefined}>{(p) => q.options ? <Select {...p} disabled={checked} value={answers[q.id] ?? ""} onChange={(e) => setAnswers({ ...answers, [q.id]: e.target.value })} className="sm:!w-72"><option value="" disabled>Choose…</option>{q.options.map((o) => <option key={o}>{o}</option>)}</Select> : <Input {...p} inputMode="decimal" disabled={checked} value={answers[q.id] ?? ""} onChange={(e) => setAnswers({ ...answers, [q.id]: e.target.value })} className="sm:!w-40" />}</Field>
              {checked && <p className={`mt-2 rounded-md px-3 py-2 text-sm ${right(q) ? "bg-good-soft" : "bg-bad-soft"}`}><strong>{right(q) ? "Correct. " : `The answer is ${q.answer}. `}</strong>{q.why}</p>}
            </li>
          ))}
        </ol>
        <div className="mt-5 flex flex-wrap items-center gap-3" aria-live="polite">
          {checked ? <><strong>You got {score} of {QUESTIONS.length}.</strong><Button size="sm" variant="secondary" onClick={() => { setChecked(false); setAnswers({}); }}>Try again</Button></> : <Button disabled={QUESTIONS.some((q) => !answers[q.id])} onClick={() => { setChecked(true); recordExercise("an-dashboard", "Reporting workbench", score / QUESTIONS.length, "/analytics/dashboard"); }}>Check answers</Button>}
        </div>
      </Panel>
      <Panel title="Save a report" note="Set the filters to the view that supports your point, then explain what changed, why, and what you'd do.">
        <p className="mb-2 text-sm">Current view: <strong>{view}</strong></p>
        <Textarea aria-label="Your insight" rows={5} value={insight} onChange={(e) => { setInsight(e.target.value); setSaved(false); }} placeholder="Meta prospecting CPA doubled between September and November because…" />
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <Button disabled={insight.trim().length < 60 || saved} onClick={() => {
            addPortfolio({ title: `Report: ${view}`, kind: "practice", type: "Dashboard & report", skills: ["reporting"], summary: insight.trim(), reflection: "", details: [{ label: "View", value: view }, ...groups.map((g) => ({ label: g.name, value: `${rm(g.cost)} spend, ${num(g.conversions)} conversions, ${rm(METRIC_FN.cpa(g))} CPA, ${mult(METRIC_FN.roas(g))} ROAS` }))] });
            setSaved(true);
          }}>Save report to portfolio</Button>
          {saved ? <span role="status" className="text-sm text-good">Saved. <Link href="/portfolio" className="font-semibold underline">Open my portfolio</Link></span> : insight.trim().length < 60 && <span className="text-sm text-muted">Write at least 60 characters.</span>}
        </div>
      </Panel>
    </div>
  );
}

function SqlLab() {
  const [task, setTask] = useState(0);
  const [queries, setQueries] = useState<Record<number, string>>({ 0: "SELECT *\nFROM campaigns\nLIMIT 5;" });
  const [result, setResult] = useState<SqlResult | null>(null);
  const [state, setState] = useState<"idle" | "loading" | "right" | "wrong" | "error">("idle");
  const [error, setError] = useState("");
  const [solved, setSolved] = useState<number[]>([]);
  const [showHint, setShowHint] = useState(0);
  const t = SQL_TASKS[task];
  const text = queries[task] ?? "";
  const go = (i: number) => { setTask(i); setResult(null); setState("idle"); setShowHint(0); };
  const run = async () => {
    setState("loading");
    setError("");
    try {
      const mine = await runSql(text);
      const model = await runSql(t.solution);
      setResult(mine);
      const ok = sameResult(mine, model, t.ordered);
      setState(ok ? "right" : "wrong");
      if (ok && !solved.includes(task)) {
        const next = [...solved, task];
        setSolved(next);
        recordExercise("an-sql", "SQL practice", next.length / SQL_TASKS.length, "/analytics/sql");
      }
    } catch (e) {
      setResult(null);
      setError(e instanceof Error ? e.message : "The query could not run.");
      setState("error");
    }
  };
  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
      <div className="space-y-5">
        <Panel title="Tasks" action={<Badge tone="brand">{solved.length} of {SQL_TASKS.length} solved</Badge>}>
          <ol className="space-y-1">{SQL_TASKS.map((x, i) => <li key={x.id}><button type="button" aria-current={i === task ? "step" : undefined} onClick={() => go(i)} className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium ${i === task ? "bg-brand-soft text-brand-strong" : "hover:bg-sunken"}`}><span className="w-4">{solved.includes(i) ? <Check size={16} className="text-good" aria-label="Solved" /> : i + 1}</span>{x.title}</button></li>)}</ol>
        </Panel>
        <Panel title="Tables">
          <dl className="space-y-3 text-sm">{[["campaigns", "month, channel, campaign, impressions, clicks, cost, conversions, revenue"], ["customers", "id, name, state, source"], ["orders", "id, customer_id, order_date, total"]].map(([k, v]) => <div key={k}><dt className="font-mono font-semibold">{k}</dt><dd className="font-mono text-[13px] text-muted">{v}</dd></div>)}</dl>
        </Panel>
      </div>
      <Panel title={t.title}>
        <p className="mb-3">{t.prompt}</p>
        <Textarea aria-label="SQL query" rows={8} spellCheck={false} value={text} onChange={(e) => setQueries({ ...queries, [task]: e.target.value })} onKeyDown={(e) => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) void run(); }} className="font-mono !text-[14px]" placeholder="SELECT …" />
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <Button disabled={!text.trim() || state === "loading"} onClick={() => void run()}>{state === "loading" ? "Running…" : "Run query"}</Button>
          <Button variant="ghost" onClick={() => setShowHint(showHint + 1)} disabled={showHint >= 2}>{showHint === 0 ? "Show a hint" : "Show the solution"}</Button>
          {state === "right" && task < SQL_TASKS.length - 1 && <Button variant="secondary" onClick={() => go(task + 1)}>Next task</Button>}
        </div>
        {showHint > 0 && <p className="mt-3 rounded-lg bg-sunken px-4 py-3 text-sm">{t.hint}</p>}
        {showHint > 1 && <pre className="mt-2 overflow-x-auto rounded-lg bg-rail p-4 font-mono text-[13px] text-white">{t.solution}</pre>}
        <div aria-live="polite" className="mt-4">
          {state === "right" && <Callout tone="good" title="Correct">Your result matches.</Callout>}
          {state === "wrong" && <Callout tone="warn" title="Your query ran, but the result doesn't match the task yet">Compare the columns, the number of rows{t.ordered ? " and the order" : ""}.</Callout>}
          {state === "error" && <Callout tone="bad" title="SQL error">{error}</Callout>}
        </div>
        {result && <div className="mt-4"><Table caption="Query result" rows={result.rows.slice(0, 50)} rowKey={(_, i) => String(i)} columns={result.columns.map((c, i) => ({ key: `${c}${i}`, label: c, right: typeof result.rows[0]?.[i] === "number", render: (r: SqlResult["rows"][number]) => (r[i] === null ? "NULL" : String(r[i])) }))} /><p className="mt-2 text-[13px] text-muted">{result.rows.length} rows{result.rows.length > 50 && ", showing the first 50"}</p></div>}
        {!result && (state === "right" || state === "wrong") && <p className="mt-4 text-sm text-muted">The query returned no rows.</p>}
      </Panel>
    </div>
  );
}

function Attribution() {
  const [model, setModel] = useState<Model>("last");
  const credit = attribute(PATHS, model);
  const last = attribute(PATHS, "last");
  const names = [...new Set(PATHS.flatMap((p) => p.path))];
  const total = Object.values(credit).reduce((a, b) => a + b, 0);
  const max = Math.max(...(Object.keys(MODELS) as Model[]).flatMap((m) => Object.values(attribute(PATHS, m))));
  return (
    <div className="space-y-5">
      <Panel title="Choose a model" action={<Tabs label="Attribution model" value={model} onChange={setModel} items={(Object.keys(MODELS) as Model[]).map((m) => ({ id: m, label: MODELS[m].label }))} />}>
        <p>{MODELS[model].text} {MODELS[model].ga4 ? <Badge tone="good">Available in GA4</Badge> : <Badge>Removed from GA4 in 2023, shown for learning</Badge>}</p>
        <div className="mt-6 grid gap-8 lg:grid-cols-2">
          <BarList title={`Credited revenue: ${rm(total)} in total`} max={max} rows={names.map((n) => ({ label: n, value: credit[n] ?? 0 })).sort((a, b) => b.value - a.value)} format={rm} />
          <Table caption="Change from last click" rows={names} rowKey={(n) => n} columns={[
            { key: "n", label: "Channel", render: (n) => n },
            { key: "c", label: "Credit", right: true, render: (n) => rm(credit[n] ?? 0) },
            { key: "s", label: "Share", right: true, render: (n) => pct((credit[n] ?? 0) / total, 0) },
            { key: "d", label: "Against last click", right: true, render: (n) => { const d = (credit[n] ?? 0) - (last[n] ?? 0); return Math.abs(d) < 1 ? "–" : `${d > 0 ? "+" : "−"}${rm(Math.abs(d))}`; } },
          ]} />
        </div>
      </Panel>
      <Panel title="The customer paths behind it" note="The total never changes. Only the rule for sharing it does.">
        <Table caption="Conversion paths" rows={PATHS} rowKey={(p) => p.path.join()} columns={[{ key: "p", label: "Path", render: (p) => p.path.join(" → ") }, { key: "c", label: "Customers", right: true, render: (p) => p.customers }, { key: "v", label: "Average order", right: true, render: (p) => rm(p.value) }]} />
      </Panel>
      <Callout title="Try this">Compare Meta Ads under last click and first click. If you only had the last-click report, would you have cut its budget? What test would tell you whether that&rsquo;s right?</Callout>
    </div>
  );
}

function Calculator() {
  const start = { budget: 3000, cpm: 16, ctr: 1.6, cvr: 2.5, aov: 180, margin: 40 };
  const [v, setV] = useState(start);
  const [base, setBase] = useState(start);
  const calc = (x: typeof start) => {
    const impressions = (x.budget / x.cpm) * 1000;
    const clicks = impressions * (x.ctr / 100);
    const conversions = clicks * (x.cvr / 100);
    const revenue = conversions * x.aov;
    return { impressions, clicks, conversions, revenue, cpc: x.budget / clicks, cpa: x.budget / conversions, roas: revenue / x.budget, profit: revenue * (x.margin / 100) - x.budget };
  };
  const now = calc(v), then = calc(base);
  const sliders: [keyof typeof start, string, number, number, number, (n: number) => string][] = [
    ["budget", "Budget", 500, 20000, 100, (n) => `RM${num(n)}`], ["cpm", "CPM", 3, 60, 0.5, rm], ["ctr", "CTR", 0.2, 10, 0.1, (n) => `${n.toFixed(1)}%`],
    ["cvr", "Conversion rate", 0.2, 15, 0.1, (n) => `${n.toFixed(1)}%`], ["aov", "Average order value", 20, 1500, 10, (n) => `RM${num(n)}`], ["margin", "Gross margin", 5, 90, 1, (n) => `${n}%`],
  ];
  const diff = (a: number, b: number, lower = false) => { const d = (a - b) / Math.abs(b); return Math.abs(d) < 0.005 ? "Same as baseline" : <span className={(lower ? d < 0 : d > 0) ? "text-good" : "text-bad"}>{d > 0 ? "▲" : "▼"} {Math.abs(d * 100).toFixed(0)}% vs baseline</span>; };
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <Panel title="Inputs" action={<div className="flex gap-2"><Button size="sm" variant="secondary" onClick={() => setBase(v)}>Set as baseline</Button><Button size="sm" variant="ghost" onClick={() => { setV(start); setBase(start); }}>Reset</Button></div>}>
        <div className="space-y-4">{sliders.map(([k, label, min, max, step, f]) => <label key={k} className="block"><span className="flex justify-between text-sm font-semibold"><span>{label}</span><span className="tabular-nums">{f(v[k])}</span></span><input type="range" min={min} max={max} step={step} value={v[k]} onChange={(e) => setV({ ...v, [k]: Number(e.target.value) })} className="w-full accent-brand" /></label>)}</div>
      </Panel>
      <Panel title="Results">
        <dl className="grid grid-cols-2 gap-x-5 gap-y-5 sm:grid-cols-3">
          <Stat label="Impressions" value={num(now.impressions)} /><Stat label="Clicks" value={num(now.clicks)} /><Stat label="Conversions" value={now.conversions.toFixed(1)} />
          <Stat label="CPC" value={rm(now.cpc)} sub={diff(now.cpc, then.cpc, true)} /><Stat label="CPA" value={rm(now.cpa)} sub={diff(now.cpa, then.cpa, true)} /><Stat label="ROAS" value={mult(now.roas)} sub={diff(now.roas, then.roas)} />
        </dl>
        <div className="mt-6"><Callout tone={now.profit >= 0 ? "good" : "bad"} title={now.profit >= 0 ? `Makes about RM${num(now.profit)} after ad spend` : `Loses about RM${num(-now.profit)} after ad spend`}>At a {v.margin}% margin, break-even ROAS is {mult(100 / v.margin)}. The most you can pay per conversion is {rm(v.aov * (v.margin / 100))}.</Callout></div>
        <pre className="mt-5 overflow-x-auto rounded-lg bg-sunken p-4 font-mono text-[13px]">{`CPC  = CPM / (1000 × CTR) = ${v.cpm} / ${(10 * v.ctr).toFixed(1)}\nCPA  = CPC / CVR         = ${now.cpc.toFixed(2)} / ${(v.cvr / 100).toFixed(3)}\nROAS = AOV / CPA         = ${v.aov} / ${now.cpa.toFixed(2)}`}</pre>
      </Panel>
    </div>
  );
}

function AbTest() {
  const [plan, setPlan] = useState({ base: 3, lift: 20, traffic: 8000 });
  const [d, setD] = useState({ nA: 5200, cA: 156, nB: 5150, cB: 191 });
  const okPlan = plan.base > 0 && plan.lift > 0 && plan.traffic > 0 && plan.base * (1 + plan.lift / 100) < 100;
  const n = okPlan ? sampleSize(plan.base / 100, plan.lift / 100) : 0;
  const weeks = okPlan ? Math.max(2, Math.ceil((2 * n) / (plan.traffic / 4.345))) : 0;
  const ok = d.nA > 0 && d.nB > 0 && d.cA >= 0 && d.cB >= 0 && d.cA <= d.nA && d.cB <= d.nB;
  const r = ok ? abTest(d.nA, d.cA, d.nB, d.cB) : null;
  const sig = r && r.p < 0.05;
  const n1 = (label: string, val: number, on: (v: number) => void, hint?: string) => <Field label={label} hint={hint}>{(p) => <Input {...p} type="number" min={0} step="any" value={Number.isNaN(val) ? "" : val} onChange={(e) => on(e.target.valueAsNumber)} />}</Field>;
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <Panel title="1. Plan the test" note="Before launch. Uses 95% confidence and 80% power.">
        <div className="grid gap-4 sm:grid-cols-3">
          {n1("Current rate (%)", plan.base, (v) => setPlan({ ...plan, base: v }))}
          {n1("Smallest lift worth finding (%)", plan.lift, (v) => setPlan({ ...plan, lift: v }))}
          {n1("Visitors a month", plan.traffic, (v) => setPlan({ ...plan, traffic: v }))}
        </div>
        {okPlan ? <div className="mt-5"><dl className="grid grid-cols-2 gap-4"><Stat label="Visitors per version" value={num(n)} /><Stat label="Estimated length" value={`${num(weeks)} weeks`} /></dl><div className="mt-4"><Callout tone={weeks > 8 ? "warn" : "good"}>{weeks > 8 ? "That's too long to be practical. Test a bigger change, use a page with more traffic, or make the decision from research." : "That's practical. Run it for full weeks and don't stop early."}</Callout></div></div> : <p className="mt-4 text-sm text-bad">Enter values above zero. The improved rate must stay below 100%.</p>}
      </Panel>
      <Panel title="2. Read the result" note="After the planned sample is complete.">
        <div className="grid grid-cols-2 gap-4">
          {n1("A: visitors", d.nA, (v) => setD({ ...d, nA: v }))}{n1("A: conversions", d.cA, (v) => setD({ ...d, cA: v }))}
          {n1("B: visitors", d.nB, (v) => setD({ ...d, nB: v }))}{n1("B: conversions", d.cB, (v) => setD({ ...d, cB: v }))}
        </div>
        {r ? (
          <div className="mt-5 space-y-4">
            <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4"><Stat label="Rate A" value={pct(r.a)} /><Stat label="Rate B" value={pct(r.b)} /><Stat label="Relative lift" value={pct(r.lift, 1)} /><Stat label="p-value" value={r.p < 0.001 ? "<0.001" : r.p.toFixed(3)} /></dl>
            <Callout tone={sig ? (r.b > r.a ? "good" : "bad") : "warn"} title={sig ? `B is ${r.b > r.a ? "better" : "worse"}, and the gap is unlikely to be chance` : "Not enough evidence of a difference"}>The true difference is plausibly between {(r.low * 100).toFixed(2)} and {(r.high * 100).toFixed(2)} percentage points.{!sig && " That isn't proof that the versions are equal."}</Callout>
            {r.badSplit && <Callout tone="bad" title="Check your setup">The traffic split is too uneven for a 50/50 test. Something may be wrong with the assignment, so don&rsquo;t trust this result yet.</Callout>}
          </div>
        ) : <p className="mt-4 text-sm text-bad">Conversions can&rsquo;t be higher than visitors, and visitors must be above zero.</p>}
      </Panel>
    </div>
  );
}

function Utm() {
  const [v, setV] = useState({ url: "https://www.kasaliving.example/standing-desks", source: "facebook", medium: "paid_social", campaign: "2027_new_year_desks", content: "video_testimonial", term: "" });
  const [copied, setCopied] = useState<"" | "ok" | "failed">("");
  const problems = utmProblems(v);
  const link = buildUtm(v);
  const f = (k: keyof typeof v, label: string, hint: string) => <Field label={label} hint={hint}>{(p) => <Input {...p} value={v[k]} onChange={(e) => { setV({ ...v, [k]: e.target.value }); setCopied(""); }} />}</Field>;
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <Panel title="Link details">
        <div className="space-y-4">{f("url", "Page URL", "Where people should land")}<div className="grid gap-4 sm:grid-cols-2">{f("source", "Source", "Platform: facebook, google, mailchimp")}{f("medium", "Medium", "Type: email, cpc, paid_social")}{f("campaign", "Campaign", "Example: 2027_raya_sale")}{f("content", "Content (optional)", "Creative or link position")}{f("term", "Term (optional)", "Keyword or audience")}</div></div>
      </Panel>
      <Panel title="Tracking link">
        {link ? <><p className="break-all rounded-lg bg-sunken p-4 font-mono text-[13px]">{link}</p><div className="mt-3 flex items-center gap-3"><Button onClick={() => navigator.clipboard.writeText(link).then(() => setCopied("ok"), () => setCopied("failed"))}><Copy size={16} aria-hidden /> Copy link</Button><span role="status" className="text-sm">{copied === "ok" ? "Copied" : copied === "failed" ? "Your browser blocked copying. Select the link and copy it." : ""}</span></div></> : <Empty title="Not ready yet">Fill in the URL, source, medium and campaign.</Empty>}
        <h3 className="mb-2 mt-6 font-bold">Checks</h3>
        {problems.length ? <ul className="space-y-2 text-sm">{problems.map((p) => <li key={p} className="flex gap-2"><CircleAlert size={18} className="shrink-0 text-warn" aria-hidden />{p}</li>)}</ul> : <p className="flex items-center gap-2 text-sm"><Check size={18} className="text-good" aria-hidden /> Follows the naming rules.</p>}
      </Panel>
    </div>
  );
}
