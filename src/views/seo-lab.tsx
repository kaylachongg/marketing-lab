"use client";

import Link from "next/link";
import { useState } from "react";
import { CircleCheck, Circle } from "lucide-react";
import { ScoreBadge, SortActivity } from "@/components/learning";
import { Ready } from "@/components/ready";
import { CharCount } from "@/components/sim";
import { Badge, Button, ButtonLink, Callout, Field, Input, PageHeader, Panel, Progress, Select, Table, Tabs, Textarea, type Tone } from "@/components/ui";
import { lessonHref } from "@/content/academies";
import { AI_AUDIT_BACKGROUND, AI_AUDIT_FINDINGS, AI_AUDIT_ROBOTS, AI_SITE_FACTS, AI_TRAFFIC, BOT_LOG, presence, PROMPT_CHECKS, PROMPT_ENGINES, type Seen } from "@/content/ai-visibility";
import { getLesson } from "@/content/lessons";
import { AUDIT_FINDINGS, AUDIT_SITE, CRAWL_EXERCISE, CRAWL_ROBOTS, getSeoExercise, GSC_EXERCISE, GSC_ROWS, INTENT_EXERCISE, KEYWORD_OPTIONS, keywordScore, PRIORITIES, scoreAudit, SEO_EXERCISES, SEO_MODULES, type AuditFinding, type Priority } from "@/content/seo-exercises";
import { num, pct, ratio } from "@/lib/format";
import { isDone, share } from "@/lib/progress";
import { addPortfolio, recordExercise } from "@/lib/store";

export function SeoLabView() {
  return (
    <>
      <PageHeader title="SEO & Search Lab" intro="Sixteen modules and seven practical exercises on sample data." />
      <Ready>
        {(s) => (
          <div className="space-y-5">
            <Panel title="Practical exercises" note="Sample websites and figures, made for practice.">
              <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {SEO_EXERCISES.map((e) => (
                  <li key={e.id} className="flex flex-col rounded-lg border border-line p-4">
                    <h3 className="font-bold">{e.title}</h3>
                    <p className="mt-1 flex-1 text-sm text-muted">{e.text}</p>
                    <div className="mt-3 flex items-center justify-between"><ButtonLink size="sm" variant={e.id === "audit" ? "primary" : "secondary"} href={`/seo-lab/${e.id}`}>{s.exercises[`seo-${e.id}`] ? "Do it again" : "Start"}</ButtonLink><ScoreBadge score={s.exercises[`seo-${e.id}`]?.best} /></div>
                  </li>
                ))}
              </ul>
            </Panel>
            <Panel title="Learning modules" action={<Badge tone="brand">{SEO_MODULES.filter((m) => isDone(s, m.lesson)).length} of {SEO_MODULES.length} done</Badge>}>
              <Progress value={share(s, SEO_MODULES.map((m) => m.lesson))} label="SEO modules completed" className="mb-4" />
              <ol className="grid gap-x-8 md:grid-cols-2">
                {SEO_MODULES.map((m) => {
                  const done = isDone(s, m.lesson);
                  return (
                    <li key={m.title} className="flex items-start gap-3 border-b border-line py-3">
                      {done ? <CircleCheck size={20} className="mt-0.5 shrink-0 text-brand" aria-label="Completed" /> : <Circle size={20} className="mt-0.5 shrink-0 text-line-strong" aria-label="Not completed" />}
                      <div className="min-w-0">
                        <Link href={lessonHref(m.lesson)} className="font-semibold hover:text-brand hover:underline">{m.title}</Link>
                        <p className="text-sm text-muted">{getLesson(m.lesson)?.summary}</p>
                        {m.exercise && <Link href={`/seo-lab/${m.exercise}`} className="text-sm font-semibold text-brand hover:underline">{getSeoExercise(m.exercise)?.title}</Link>}
                      </div>
                    </li>
                  );
                })}
              </ol>
            </Panel>
          </div>
        )}
      </Ready>
    </>
  );
}

export function SeoExerciseView({ id }: { id: string }) {
  const e = getSeoExercise(id)!;
  const href = `/seo-lab/${id}`;
  const score = (v: number) => recordExercise(`seo-${id}`, e.title, v, href);
  return (
    <>
      <PageHeader title={e.title} intro={e.text} back={{ href: "/seo-lab", label: "SEO & Search Lab" }} />
      <Ready>
        {(s) => (
          <div className="space-y-5">
            {id === "intent" && <Panel action={<ScoreBadge score={s.exercises["seo-intent"]?.best} />} title="Sort the searches"><SortActivity ex={INTENT_EXERCISE} onScore={score} /></Panel>}
            {id === "crawl" && (
              <>
                <Panel title="robots.txt for kasaliving.example"><pre className="overflow-x-auto rounded-lg bg-rail p-4 font-mono text-[13px] text-white">{CRAWL_ROBOTS}</pre></Panel>
                <Panel title="Predict the outcome" action={<ScoreBadge score={s.exercises["seo-crawl"]?.best} />}><SortActivity ex={CRAWL_EXERCISE} onScore={score} /></Panel>
              </>
            )}
            {id === "search-console" && (
              <>
                <Panel title="Performance report, last 3 months" note="Sample data">
                  <Table caption="Search Console sample data" rows={GSC_ROWS} rowKey={(r) => r.q} columns={[
                    { key: "q", label: "Query", render: (r) => r.q }, { key: "p", label: "Page", render: (r) => <span className="text-muted">{r.page}</span> },
                    { key: "c", label: "Clicks", right: true, render: (r) => num(r.clicks) }, { key: "i", label: "Impressions", right: true, render: (r) => num(r.impressions) },
                    { key: "ctr", label: "CTR", right: true, render: (r) => pct(ratio(r.clicks, r.impressions), 1) }, { key: "pos", label: "Position", right: true, render: (r) => r.position.toFixed(1) },
                  ]} />
                </Panel>
                <Panel title="Choose the next action" action={<ScoreBadge score={s.exercises["seo-search-console"]?.best} />}><SortActivity ex={GSC_EXERCISE} onScore={score} /></Panel>
              </>
            )}
            {id === "keywords" && <KeywordExercise onScore={score} />}
            {id === "snippet" && <SnippetExercise onScore={score} />}
            {id === "audit" && <AuditExercise onScore={score} best={s.exercises["seo-audit"]?.best} />}
            {id === "ai-visibility" && <AiVisibilityExercise onScore={score} best={s.exercises["seo-ai-visibility"]?.best} />}
          </div>
        )}
      </Ready>
    </>
  );
}

function KeywordExercise({ onScore }: { onScore: (v: number) => void }) {
  const PICK = 6;
  const [picked, setPicked] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);
  const [sort, setSort] = useState<"vol" | "diff">("vol");
  const ideal = [...KEYWORD_OPTIONS].sort((a, b) => keywordScore(b) - keywordScore(a)).slice(0, PICK);
  const best = ideal.reduce((t, o) => t + keywordScore(o), 0);
  const mine = KEYWORD_OPTIONS.filter((o) => picked.includes(o.k)).reduce((t, o) => t + Math.max(0, keywordScore(o)), 0);
  const result = mine / best;
  const rows = [...KEYWORD_OPTIONS].sort((a, b) => (sort === "vol" ? b.vol - a.vol : a.diff - b.diff));
  return (
    <Panel title="BukuPro's first six organic targets" note="BukuPro sells accounting and e-invoicing software to small firms. The site is six months old with few links, and one person can write six pages this quarter." action={<Tabs label="Sort by" value={sort} onChange={setSort} items={[{ id: "vol", label: "By volume" }, { id: "diff", label: "By difficulty" }]} />}>
      <Table caption="Keyword options with sample data" rows={rows} rowKey={(o) => o.k} columns={[
        { key: "x", label: "Pick", render: (o) => <input type="checkbox" className="size-4 accent-brand" aria-label={`Pick ${o.k}`} disabled={checked || (!picked.includes(o.k) && picked.length >= PICK)} checked={picked.includes(o.k)} onChange={() => setPicked((p) => (p.includes(o.k) ? p.filter((y) => y !== o.k) : [...p, o.k]))} /> },
        { key: "k", label: "Keyword", render: (o) => <span className="block min-w-44">{o.k}{checked && <span className="block text-[13px] text-muted">{o.why}</span>}</span> },
        { key: "v", label: "Searches a month", right: true, render: (o) => num(o.vol) },
        { key: "d", label: "Difficulty", right: true, render: (o) => o.diff },
        ...(checked ? [{ key: "r", label: "Verdict", render: (o: (typeof rows)[number]) => (ideal.includes(o) ? <Badge tone="good">{picked.includes(o.k) ? "Good pick" : "Missed"}</Badge> : picked.includes(o.k) ? <Badge tone="warn">Not yet</Badge> : null) }] : []),
      ]} />
      <div className="mt-4 flex flex-wrap items-center gap-3" aria-live="polite">
        {checked ? <><strong>Your set captures {Math.round(result * 100)}% of the best available value.</strong><Button size="sm" variant="secondary" onClick={() => { setChecked(false); setPicked([]); }}>Try again</Button></> : <><Button disabled={picked.length !== PICK} onClick={() => { setChecked(true); onScore(result); }}>Check my choices</Button><span className="text-sm text-muted">{picked.length} of {PICK} picked</span></>}
      </div>
      {checked && <div className="mt-4"><Callout title="How it's scored">Business value counts the most, then how realistic it is for a new site, with volume as a tiebreaker. It&rsquo;s one sensible approach. If you&rsquo;d argue for a different choice, that argument is good interview practice.</Callout></div>}
    </Panel>
  );
}

function SnippetExercise({ onScore }: { onScore: (v: number) => void }) {
  const [title, setTitle] = useState("Services | Senyum Dental");
  const [desc, setDesc] = useState("");
  const [saved, setSaved] = useState(false);
  const checks: [string, boolean][] = [
    ["Mentions Invisalign near the start of the title", /invisalign/i.test(title.slice(0, 32))],
    ["Names the area (KL, Bangsar or Cheras)", /\b(kl|kuala lumpur|bangsar|cheras)\b/i.test(title + desc)],
    ["Title is 30 to 60 characters", title.length >= 30 && title.length <= 60],
    ["Description is 90 to 155 characters", desc.length >= 90 && desc.length <= 155],
    ["Gives a concrete detail, such as a price, number or time", /\d/.test(title + desc)],
    ["Tells the reader what to do next", /\b(book|see|compare|get|call|whatsapp|check|find|learn|ask)\b/i.test(desc)],
    ["Doesn't repeat a word three or more times in the title", !Object.values(title.toLowerCase().split(/\W+/).filter((w) => w.length > 2).reduce<Record<string, number>>((a, w) => ({ ...a, [w]: (a[w] ?? 0) + 1 }), {})).some((n) => n > 2)],
  ];
  const ok = checks.filter(([, v]) => v).length;
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <Panel title="Edit the snippet" note="Page: /services/invisalign for Senyum Dental. Treatment starts at RM9,800, there are 312 reviews, and the first consultation is free.">
        <div className="space-y-4">
          <Field label="Title tag" hint={<CharCount value={title} max={60} />}>{(p) => <Input {...p} value={title} onChange={(e) => { setTitle(e.target.value); setSaved(false); }} />}</Field>
          <Field label="Meta description" hint={<CharCount value={desc} max={155} />}>{(p) => <Textarea {...p} rows={4} value={desc} onChange={(e) => { setDesc(e.target.value); setSaved(false); }} />}</Field>
          <Button onClick={() => { onScore(ok / checks.length); setSaved(true); }}>Record my score</Button>
          {saved && <p role="status" className="text-sm text-good">Recorded: {ok} of {checks.length} checks passed.</p>}
        </div>
      </Panel>
      <div className="space-y-5">
        <Panel title="Search preview" note="An approximation. Google may rewrite titles and descriptions.">
          <p className="text-sm text-muted">senyumdental.example › services › invisalign</p>
          <p className="break-words text-xl leading-snug text-pro">{title.length > 60 ? `${title.slice(0, 57)}…` : title || "Untitled page"}</p>
          <p className="break-words text-sm text-muted">{desc.length > 155 ? `${desc.slice(0, 152)}…` : desc || "Google will choose text from the page, because there's no description."}</p>
        </Panel>
        <Panel title={`Checks: ${ok} of ${checks.length}`}>
          <ul className="space-y-2 text-sm">{checks.map(([t, v]) => <li key={t} className="flex gap-2">{v ? <CircleCheck size={18} className="shrink-0 text-good" aria-label="Passed" /> : <Circle size={18} className="shrink-0 text-line-strong" aria-label="Not yet" />}{t}</li>)}</ul>
          <p className="mt-3 text-[13px] text-muted">Passing every check doesn&rsquo;t make it persuasive. Read it as a patient would.</p>
        </Panel>
      </div>
    </div>
  );
}

const PRI_TONE: Record<Priority, Tone> = { high: "bad", medium: "warn", low: "neutral", none: "good" };

function AuditExercise({ onScore, best }: { onScore: (v: number) => void; best?: number }) {
  const [tab, setTab] = useState<"pages" | "search" | "other">("pages");
  return (
    <>
      <Panel title="The brief" action={<ScoreBadge score={best} />}><p className="max-w-[72ch]">{AUDIT_SITE.background}</p></Panel>
      <Panel title="Site data" note="Sample crawl and Search Console data, last 28 days" action={<Tabs label="Data" value={tab} onChange={setTab} items={[{ id: "pages", label: "Crawl" }, { id: "search", label: "Search Console" }, { id: "other", label: "robots.txt and more" }]} />}>
        {tab === "pages" && <Table caption="Crawl data" rows={AUDIT_SITE.pages} rowKey={(p) => p.url} columns={[
          { key: "u", label: "URL", render: (p) => <span className="font-medium">{p.url}</span> },
          { key: "s", label: "Status", render: (p) => (p.status === 200 ? 200 : <Badge tone="bad">{p.status}</Badge>) },
          { key: "t", label: "Title and H1", render: (p) => <span className="block min-w-56">{p.title}<span className="block text-[13px] text-muted">H1: {p.h1}</span></span> },
          { key: "d", label: "Description", render: (p) => <span className="block min-w-48 text-[13px]">{p.description || <span className="text-muted">Missing</span>}</span> },
          { key: "i", label: "Robots", render: (p) => p.index },
          { key: "c", label: "Canonical", render: (p) => p.canonical },
          { key: "w", label: "Words", right: true, render: (p) => p.words },
          { key: "l", label: "Links in", right: true, render: (p) => p.inlinks },
          { key: "dp", label: "Clicks from home", right: true, render: (p) => p.depth ?? "–" },
        ]} />}
        {tab === "search" && <Table caption="Search Console data by page" rows={[...AUDIT_SITE.pages].filter((p) => p.status === 200).sort((a, b) => b.clicks - a.clicks)} rowKey={(p) => p.url} columns={[
          { key: "u", label: "Page", render: (p) => <span className="font-medium">{p.url}</span> },
          { key: "c", label: "Clicks", right: true, render: (p) => num(p.clicks) },
          { key: "i", label: "Impressions", right: true, render: (p) => num(p.impressions) },
          { key: "ctr", label: "CTR", right: true, render: (p) => pct(ratio(p.clicks, p.impressions), 1) },
          { key: "p", label: "Position", right: true, render: (p) => p.position?.toFixed(1) ?? "–" },
        ]} />}
        {tab === "other" && <div className="space-y-4"><pre className="overflow-x-auto rounded-lg bg-rail p-4 font-mono text-[13px] text-white">{AUDIT_SITE.robots}</pre><dl className="space-y-3">{AUDIT_SITE.extra.map((x) => <div key={x.label}><dt className="font-semibold">{x.label}</dt><dd className="text-sm text-muted">{x.value}</dd></div>)}</dl></div>}
      </Panel>
      <FindingJudge findings={AUDIT_FINDINGS} onScore={onScore} prompt="Write the summary for the clinic owner" placeholder="Bookings fell because…" portfolio={{ title: "SEO audit: Senyum Dental", type: "SEO audit", skills: ["technical-seo", "onpage-seo"] }} />
    </>
  );
}

interface JudgeProps { findings: AuditFinding[]; onScore: (v: number) => void; prompt: string; placeholder: string; portfolio: { title: string; type: string; skills: string[] } }

/** Judge a list of findings, compare with the model audit, then write it up for the portfolio. */
function FindingJudge({ findings, onScore, prompt, placeholder, portfolio }: JudgeProps) {
  const [picks, setPicks] = useState<Record<string, Priority>>({});
  const [checked, setChecked] = useState(false);
  const [summary, setSummary] = useState("");
  const [saved, setSaved] = useState(false);
  const n = Object.keys(picks).length;
  const score = scoreAudit(picks, findings);
  const label = (p: Priority) => PRIORITIES.find((x) => x.id === p)!.label.split(":")[0];
  return (
    <>
      <Panel title="Judge each finding" note={`The check reported these ${findings.length} items. Some matter a lot, and some aren't problems at all.`}>
        <ul className="divide-y divide-line border-y border-line">
          {findings.map((f) => (
            <li key={f.id} className="py-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="min-w-0 flex-[1_1_18rem]">{f.text}</span>
                <Select aria-label={`Priority for: ${f.text}`} disabled={checked} value={picks[f.id] ?? ""} onChange={(e) => setPicks({ ...picks, [f.id]: e.target.value as Priority })} className="w-full sm:w-56"><option value="" disabled>Choose…</option>{PRIORITIES.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}</Select>
              </div>
              {checked && <div className="mt-2 rounded-md bg-sunken px-3 py-2 text-sm"><Badge tone={PRI_TONE[f.answer]}>{label(f.answer)}</Badge> {picks[f.id] === f.answer ? "You agreed. " : `You chose ${label(picks[f.id]).toLowerCase()}. `}{f.why}{f.fix && <span className="mt-1 block"><strong>Fix:</strong> {f.fix}</span>}</div>}
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap items-center gap-3" aria-live="polite">
          {checked ? <><strong>Audit judgement: {Math.round(score * 100)}%</strong><Button size="sm" variant="secondary" onClick={() => { setChecked(false); setPicks({}); setSaved(false); }}>Start again</Button></> : <><Button disabled={n < findings.length} onClick={() => { setChecked(true); onScore(score); }}>Check my audit</Button><span className="text-sm text-muted">{n} of {findings.length} judged</span></>}
        </div>
      </Panel>
      {checked && (
        <Panel title={prompt} note="They aren't technical. Say what's wrong, what it costs them and what to do first.">
          <Textarea aria-label="Audit summary" rows={7} value={summary} onChange={(e) => { setSummary(e.target.value); setSaved(false); }} placeholder={placeholder} />
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <Button disabled={summary.trim().length < 80 || saved} onClick={() => {
              addPortfolio({ ...portfolio, kind: "practice", summary: summary.trim(), reflection: "",
                details: [...(["high", "medium", "low"] as Priority[]).map((p) => ({ label: `${label(p)} priority`, value: findings.filter((f) => picks[f.id] === p).map((f) => f.text).join("\n") || "None" })), { label: "Judgement score", value: `${Math.round(score * 100)}% against the model audit` }] });
              setSaved(true);
            }}>Save audit to portfolio</Button>
            {saved ? <span role="status" className="text-sm text-good">Saved. <Link href="/portfolio" className="font-semibold underline">Open my portfolio</Link></span> : <span className="text-sm text-muted">{summary.trim().length < 80 ? "Write at least 80 characters." : ""}</span>}
          </div>
        </Panel>
      )}
    </>
  );
}

const SEEN_TONE: Record<Seen, Tone> = { Cited: "good", Mentioned: "warn", Absent: "neutral" };

function AiVisibilityExercise({ onScore, best }: { onScore: (v: number) => void; best?: number }) {
  const [tab, setTab] = useState<"access" | "prompts" | "traffic" | "facts">("access");
  const branded = presence(true), open = presence(false);
  return (
    <>
      <Panel title="The brief" action={<ScoreBadge score={best} />}><p className="max-w-[72ch]">{AI_AUDIT_BACKGROUND}</p></Panel>
      <Panel title="Evidence" note="Sample data made for practice, last 28 days. No real assistant was asked." action={<Tabs label="Evidence" value={tab} onChange={setTab} items={[{ id: "access", label: "Crawler access" }, { id: "prompts", label: "Prompt checks" }, { id: "traffic", label: "GA4" }, { id: "facts", label: "Site and brand" }]} />}>
        {tab === "access" && <div className="space-y-4">
          <pre tabIndex={0} aria-label="robots.txt" className="overflow-x-auto rounded-lg bg-rail p-4 font-mono text-[13px] text-white">{AI_AUDIT_ROBOTS}</pre>
          <Table caption="Server log by crawler" rows={BOT_LOG} rowKey={(b) => b.bot} columns={[
            { key: "b", label: "Crawler", render: (b) => <span className="block min-w-44"><span className="font-medium">{b.bot}</span><span className="block text-[13px] text-muted">{b.job}</span></span> },
            { key: "r", label: "Requests", right: true, render: (b) => num(b.requests) },
            { key: "o", label: "Served (200)", right: true, render: (b) => num(b.ok) },
            { key: "x", label: "Refused (403)", right: true, render: (b) => (b.blocked ? <Badge tone="bad">{num(b.blocked)}</Badge> : 0) },
            { key: "n", label: "Note", render: (b) => <span className="block min-w-44 text-muted">{b.note}</span> },
          ]} />
        </div>}
        {tab === "prompts" && <div className="space-y-4">
          <p>BukuPro appears in <strong>{branded.seen} of {branded.total}</strong> branded checks and <strong>{open.seen} of {open.total}</strong> non-branded checks. Cited means the answer links to BukuPro&rsquo;s site. Mentioned means it&rsquo;s named without a link.</p>
          <Table caption="Prompt checks by assistant" rows={PROMPT_CHECKS} rowKey={(p) => p.prompt} columns={[
            { key: "p", label: "Question", render: (p) => <span className="block min-w-48">{p.prompt}<span className="block text-[13px] text-muted">{p.branded ? "Branded" : "Non-branded"}</span></span> },
            ...PROMPT_ENGINES.map(([k, name]) => ({ key: k, label: name, render: (p: (typeof PROMPT_CHECKS)[number]) => <Badge tone={SEEN_TONE[p[k]]}>{p[k]}</Badge> })),
            { key: "a", label: "What it said, and sources cited", render: (p) => <span className="block min-w-44">{p.accuracy}<span className="block text-[13px] text-muted">Sources: {p.sources}</span></span> },
          ]} />
        </div>}
        {tab === "traffic" && <Table caption="GA4 sessions and trials by channel" rows={AI_TRAFFIC} rowKey={(t) => t.channel + t.source} columns={[
          { key: "c", label: "Channel", render: (t) => <span className="font-medium">{t.channel}</span> },
          { key: "s", label: "Source", render: (t) => <span className="text-muted">{t.source}</span> },
          { key: "n", label: "Sessions", right: true, render: (t) => num(t.sessions) },
          { key: "t", label: "Trials", right: true, render: (t) => num(t.trials) },
          { key: "r", label: "Trial rate", right: true, render: (t) => pct(ratio(t.trials, t.sessions), 1) },
        ]} />}
        {tab === "facts" && <dl className="space-y-3">{AI_SITE_FACTS.map((x) => <div key={x.label}><dt className="font-semibold">{x.label}</dt><dd className="text-sm text-muted">{x.value}</dd></div>)}</dl>}
      </Panel>
      <FindingJudge findings={AI_AUDIT_FINDINGS} onScore={onScore} prompt="Write the summary for the founder" placeholder="Assistants quote the wrong price because…" portfolio={{ title: "AI visibility audit: BukuPro", type: "AI search audit", skills: ["ai-marketing", "technical-seo"] }} />
    </>
  );
}
