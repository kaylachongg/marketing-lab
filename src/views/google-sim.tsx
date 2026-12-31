"use client";

import { useState } from "react";
import { Lightbulb, Plus, Trash2, X } from "lucide-react";
import { BarList, LineChart } from "@/components/charts";
import { Ready } from "@/components/ready";
import { CharCount, Checks, Delta, Section, Stepper } from "@/components/sim";
import { Badge, Button, ButtonLink, Callout, Choice, cx, Dialog, Empty, Field, Input, PageHeader, Panel, Select, SimulatedBadge, SimulatedFrame, Stat, Table, Tabs, Textarea } from "@/components/ui";
import { mult, num, pct, ratio, rm, uid } from "@/lib/format";
import { addPortfolio, log, update } from "@/lib/store";
import type { AppState, SavedGoogle } from "@/lib/store/state";
import { adStrength, adviseGoogle, DAYS, filled, LIMITS, matches, newGoogleDraft, newGroup, OBJECTIVES, reviewGoogle, simulateGoogle, STEPS, STRATEGIES, sum, type AdGroup, type Advice, type GoogleDraft, type GoogleObjective, type GoogleRun, type Keyword, type MatchType, type Strategy } from "@/lib/sim/google";
import { getGoogleScenario, GOOGLE_SCENARIOS, type GoogleScenario } from "@/lib/sim/google-data";
import { INTENT } from "@/lib/sim/google-guide";
import { AskHelp } from "./google-ask";
import { AdsGuide, BidGuide, BudgetGuide, KeywordGuide, NegativeGuide, ReviewGuide, ScenarioGuide, SettingsGuide } from "./google-guide";

type Patch = Partial<GoogleDraft> | ((d: GoogleDraft) => Partial<GoogleDraft>);
interface StepProps {
  d: GoogleDraft;
  sc: GoogleScenario;
  set: (p: Patch) => void;
  /** Show the beginner guide. */
  guide: boolean;
  /** Latest results, once there are some. */
  last?: GoogleRun;
}

const MATCH_LABEL: Record<MatchType, string> = { exact: "Exact", phrase: "Phrase", broad: "Broad" };
export const showKeyword = (k: Keyword) => (k.match === "exact" ? `[${k.text}]` : k.match === "phrase" ? `“${k.text}”` : k.text);

export function GoogleSimView() {
  return (
    <>
      <PageHeader title="Google Ads Search simulator" intro="Build a search campaign, launch it and improve it. The model responds to your keywords, match types, ads, landing pages, bids and settings." back={{ href: "/ads-lab", label: "Paid Advertising Lab" }} actions={<SimulatedBadge />} />
      <Ready>{(s) => (s.google ? <Workspace key={s.google.id} saved={s.google} s={s} /> : <PickScenario />)}</Ready>
    </>
  );
}

const start = (scenarioId: string) =>
  update((s) => ({ ...s, google: { id: uid(), name: `${getGoogleScenario(scenarioId).name} search campaign`, draft: { ...newGoogleDraft(scenarioId), step: 1 }, runs: [] } }));

function PickScenario() {
  return (
    <div className="space-y-5">
      <Panel title="Choose a business" note="All businesses and figures are invented for practice. Volumes and CPCs are sample data, not live market data.">
        <ul className="grid gap-4 md:grid-cols-2">
          {GOOGLE_SCENARIOS.map((x) => (
            <li key={x.id} className="flex flex-col rounded-lg border border-line p-4">
              <h3 className="text-lg font-bold">{x.name}</h3>
              <p className="text-sm font-medium text-brand">{x.sector}</p>
              <p className="mt-2 flex-1 text-sm text-muted">{x.background}</p>
              <dl className="my-4 grid grid-cols-2 gap-3">
                <Stat label="Target CPA" value={`RM${x.targetCpa}`} />
                <Stat label={`Value per ${x.conversion.toLowerCase()}`} value={`RM${x.value}`} />
              </dl>
              <Button onClick={() => start(x.id)}>Start with {x.name}</Button>
            </li>
          ))}
        </ul>
      </Panel>
      <AskHelp place="pick" />
    </div>
  );
}

function Workspace({ saved, s }: { saved: SavedGoogle; s: AppState }) {
  const [view, setView] = useState<"build" | "results">(saved.runs.length ? "results" : "build");
  const [confirm, setConfirm] = useState(false);
  const d = saved.draft;
  const sc = getGoogleScenario(d.scenarioId);
  const set = (p: Patch) => update((st) => (st.google ? { ...st, google: { ...st.google, draft: { ...st.google.draft, ...(typeof p === "function" ? p(st.google.draft) : p) } } } : st));
  const go = (step: number) => { set({ step }); setView("build"); window.scrollTo({ top: 0 }); };
  const checks = reviewGoogle(d);
  const blocked = checks.some((c) => c.level === "error");

  const launch = () => {
    const run = simulateGoogle(d, saved.runs);
    update((st) => {
      if (!st.google) return st;
      const next = { ...st, google: { ...st.google, runs: [run, ...st.google.runs].slice(0, 8) } };
      return log(next, { kind: "simulation", text: `Ran period ${run.period} of the ${sc.name} Google Ads simulation`, href: "/ads-lab/google" });
    });
    setView("results");
    window.scrollTo({ top: 0 });
  };

  const guide = !saved.hideGuide;
  const props = { d, sc, set, guide, last: saved.runs[0] };
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Tabs label="Simulator view" value={view} onChange={setView} items={[{ id: "build", label: "Build" }, { id: "results", label: `Results${saved.runs.length ? ` (${saved.runs[0].period})` : ""}` }]} />
        <div className="flex flex-wrap gap-2">
          {view === "build" && <Button variant="secondary" size="sm" onClick={() => update((st) => (st.google ? { ...st, google: { ...st.google, hideGuide: guide } } : st))}><Lightbulb size={14} aria-hidden /> {guide ? "Hide guide" : "Show guide"}</Button>}
          <Button variant="secondary" size="sm" onClick={() => setConfirm(true)}>Start a new campaign</Button>
        </div>
      </div>
      {confirm && (
        <Dialog title="Start a new campaign?" onClose={() => setConfirm(false)}>
          <p>This clears the current {sc.name} campaign and its {saved.runs.length} result period{saved.runs.length === 1 ? "" : "s"}. Anything you saved to your portfolio stays there.</p>
          <div className="mt-5 flex gap-3">
            <Button variant="danger" onClick={() => update((st) => ({ ...st, google: null }))}>Clear and start again</Button>
            <Button variant="secondary" onClick={() => setConfirm(false)}>Keep this campaign</Button>
          </div>
        </Dialog>
      )}
      {view === "build" ? (
        <div className="grid gap-5 lg:grid-cols-[200px_minmax(0,1fr)]">
          <nav aria-label="Campaign steps" className="min-w-0 lg:sticky lg:top-6 lg:self-start">
            <Stepper steps={STEPS} current={d.step} onGo={go} issues={new Set(checks.filter((c) => c.level === "error").map((c) => c.step))} />
          </nav>
          <Panel>
            {d.step === 0 && <ScenarioStep {...props} />}
            {d.step === 1 && <GoalStep {...props} />}
            {d.step === 2 && <KeywordStep {...props} />}
            {d.step === 3 && <NegativeStep {...props} />}
            {d.step === 4 && <AdsStep {...props} />}
            {d.step === 5 && <BidStep {...props} />}
            {d.step === 6 && <SettingsStep {...props} />}
            {d.step === 7 && <ReviewStep {...props} checks={checks} go={go} />}
            <div className="mt-7 flex justify-between gap-3 border-t border-line pt-5">
              <Button variant="secondary" disabled={d.step === 0} onClick={() => go(d.step - 1)}>Back</Button>
              {d.step < STEPS.length - 1 ? (
                <Button onClick={() => go(d.step + 1)}>Next: {STEPS[d.step + 1]}</Button>
              ) : (
                <Button disabled={blocked} onClick={launch}>{saved.runs.length ? "Run the next 30 days" : "Launch simulated campaign"}</Button>
              )}
            </div>
          </Panel>
        </div>
      ) : saved.runs.length ? (
        <Results saved={saved} sc={sc} s={s} set={set} go={go} launch={launch} blocked={blocked} />
      ) : (
        <Empty title="No results yet" action={<Button onClick={() => setView("build")}>Go to the builder</Button>}>Finish the steps and launch your campaign to see 30 days of simulated performance.</Empty>
      )}
    </div>
  );
}

function ScenarioStep({ d, sc, guide, last }: StepProps) {
  return (
    <Section title={sc.name} note={sc.sector}>
      <p className="max-w-[68ch]">{sc.background}</p>
      <dl className="my-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <Stat label="Conversion" value={sc.conversion} />
        <Stat label="Value each" value={`RM${sc.value}`} sub={sc.valueNote} />
        <Stat label="Gross margin" value={pct(sc.margin, 0)} sub={`Break-even ROAS ${mult(1 / sc.margin)}`} />
        <Stat label="Target CPA" value={`RM${sc.targetCpa}`} />
      </dl>
      {guide && <ScenarioGuide sc={sc} />}
      <AskHelp place={0} context={{ sc, d, run: last }} />
      <h3 className="mb-2 font-bold">Pages you can send people to</h3>
      <ul className="list-disc pl-5 text-sm">{sc.pages.map((p) => <li key={p.id}>{p.label}</li>)}</ul>
      <p className="mt-4 text-sm text-muted">To use another business, choose “Start a new campaign” above.</p>
    </Section>
  );
}

function GoalStep({ d, sc, set, guide, last }: StepProps) {
  const cpc = sc.terms.filter((t) => t.kind === "core").reduce((a, t) => a + t.cpc, 0) / sc.terms.filter((t) => t.kind === "core").length;
  const clicks = d.budget / cpc;
  return (
    <Section title="What should this campaign achieve?">
      {guide && <BudgetGuide d={d} sc={sc} set={set} />}
      <AskHelp place={1} context={{ sc, d, run: last }} />
      <fieldset className="mt-4">
        <legend className="sr-only">Campaign objective</legend>
        <div className="grid gap-3 sm:grid-cols-3">
          {(Object.keys(OBJECTIVES) as GoogleObjective[]).map((o) => <Choice key={o} type="radio" name="objective" checked={d.objective === o} onChange={() => set({ objective: o })} title={OBJECTIVES[o].label}>{OBJECTIVES[o].text}</Choice>)}
        </div>
      </fieldset>
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <Field label="Monthly budget (RM)" hint={`About RM${(d.budget / DAYS).toFixed(0)} a day`} error={d.budget >= 300 ? undefined : "Enter at least RM300."}>
          {(p) => <Input {...p} type="number" min={300} step={100} value={d.budget || ""} onChange={(e) => set({ budget: Math.max(0, Number(e.target.value)) })} />}
        </Field>
        <div className="rounded-lg bg-sunken p-4 text-sm">
          <p className="font-semibold">Quick forecast</p>
          <p className="mt-1">At an average CPC of {rm(cpc)}, this buys about <strong>{num(clicks)} clicks</strong>. To hit a RM{sc.targetCpa} CPA you&rsquo;d need <strong>{num(d.budget / sc.targetCpa)} {sc.conversion.toLowerCase()}s</strong>, a conversion rate of <strong>{pct(cpc / sc.targetCpa, 1)}</strong>.</p>
        </div>
      </div>
    </Section>
  );
}

function KeywordStep({ d, sc, set, guide, last }: StepProps) {
  const [query, setQuery] = useState("");
  const [theme, setTheme] = useState("");
  const [target, setTarget] = useState(d.groups[0]?.id ?? "");
  const [match, setMatch] = useState<MatchType>("phrase");
  const [custom, setCustom] = useState("");
  const [name, setName] = useState("");
  const groupId = d.groups.some((g) => g.id === target) ? target : (d.groups[0]?.id ?? "");
  const patchGroup = (id: string, fn: (g: AdGroup) => AdGroup) => set((x) => ({ groups: x.groups.map((g) => (g.id === id ? fn(g) : g)) }));
  const add = (text: string) => {
    const t = text.trim().toLowerCase().replace(/["“”[\]]/g, "");
    if (!t || !groupId) return;
    patchGroup(groupId, (g) => (g.keywords.some((k) => k.text === t && k.match === match) ? g : { ...g, keywords: [...g.keywords, { text: t, match }] }));
  };
  const addGroup = () => {
    const label = name.trim();
    if (!label) return;
    const id = uid();
    const page = sc.pages.find((p) => p.theme && sc.themes.find((t) => t.id === p.theme)?.label.toLowerCase() === label.toLowerCase());
    set((x) => ({ groups: [...x.groups, newGroup(id, label, page?.id ?? "home", 3)] }));
    setTarget(id);
    setName("");
  };
  const ideas = sc.terms.filter((t) => (!query || t.t.includes(query.toLowerCase())) && (!theme || t.theme === theme)).sort((a, b) => b.vol - a.vol);
  const used = new Set(d.groups.flatMap((g) => g.keywords.map((k) => k.text)));

  return (
    <Section title="Research keywords and build ad groups" note="Make one ad group for each need, then add keywords that a single ad could answer. Not every idea in the list is worth buying.">
      {guide && <KeywordGuide d={d} sc={sc} set={set} />}
      <AskHelp place={2} context={{ sc, d, run: last }} />
      <div className="mb-5 flex flex-wrap items-end gap-3">
        <div className="w-full max-w-72"><Field label="New ad group">{(p) => <Input {...p} list="group-names" value={name} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addGroup()} placeholder={sc.themes[0].label} />}</Field></div>
        <datalist id="group-names">{sc.themes.map((t) => <option key={t.id} value={t.label} />)}</datalist>
        <Button variant="secondary" disabled={!name.trim()} onClick={addGroup}><Plus size={16} aria-hidden /> Create ad group</Button>
      </div>
      {!d.groups.length ? (
        <Empty title="Start with an ad group">Name it after a need, such as “{sc.themes[0].label}” or “{sc.themes[1].label}”. Then the keyword list becomes available.</Empty>
      ) : (
        <>
          <div className="grid gap-3 md:grid-cols-2">
            {d.groups.map((g) => (
              <div key={g.id} className={cx("rounded-lg border p-3", g.id === groupId ? "border-brand" : "border-line")}>
                <div className="flex items-center justify-between gap-2">
                  <strong>{g.name}</strong>
                  <button type="button" aria-label={`Delete ad group ${g.name}`} onClick={() => set((x) => ({ groups: x.groups.filter((y) => y.id !== g.id) }))} className="rounded p-1 text-muted hover:text-bad"><Trash2 size={16} /></button>
                </div>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {g.keywords.map((k, i) => (
                    <li key={`${k.text}${k.match}`} className="inline-flex items-center gap-1 rounded-md bg-sunken py-0.5 pl-2 pr-1 text-[13px]">
                      {showKeyword(k)}
                      <button type="button" aria-label={`Remove ${k.text}`} onClick={() => patchGroup(g.id, (y) => ({ ...y, keywords: y.keywords.filter((_, j) => j !== i) }))} className="rounded p-0.5 hover:bg-line-strong"><X size={12} /></button>
                    </li>
                  ))}
                  {!g.keywords.length && <li className="text-sm text-muted">No keywords yet</li>}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-6 grid gap-3 rounded-lg bg-sunken p-4 sm:grid-cols-2">
            <Field label="Add to ad group">{(p) => <Select {...p} value={groupId} onChange={(e) => setTarget(e.target.value)}>{d.groups.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}</Select>}</Field>
            <Field label="Match type" hint={match === "exact" ? "Same meaning only. Tightest control." : match === "phrase" ? "Searches that include this meaning." : "Any related search. Widest reach, most waste."}>
              {(p) => <Select {...p} value={match} onChange={(e) => setMatch(e.target.value as MatchType)}>{(Object.keys(MATCH_LABEL) as MatchType[]).map((m) => <option key={m} value={m}>{MATCH_LABEL[m]}</option>)}</Select>}
            </Field>
            <div className="sm:col-span-2">
              <Field label="Add your own keyword" hint={custom.trim() ? `Would reach ${sc.terms.filter((t) => matches({ text: custom, match }, t.t)).length} of the ${sc.terms.length} searches in this sample market.` : undefined}>
                {(p) => <span className="flex gap-2"><Input {...p} value={custom} onChange={(e) => setCustom(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { add(custom); setCustom(""); } }} /><Button variant="secondary" disabled={!custom.trim()} onClick={() => { add(custom); setCustom(""); }}>Add</Button></span>}
              </Field>
            </div>
          </div>
          <div className="mb-2 mt-6 flex flex-wrap items-end justify-between gap-3">
            <h3 className="text-lg font-bold">Keyword ideas</h3>
            <div className="flex flex-wrap gap-2">
              <Input aria-label="Filter keyword ideas" placeholder="Filter" value={query} onChange={(e) => setQuery(e.target.value)} className="!w-40" />
              <Select aria-label="Theme" value={theme} onChange={(e) => setTheme(e.target.value)} className="!w-48"><option value="">All themes</option>{sc.themes.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}</Select>
            </div>
          </div>
          {ideas.length ? (
            <Table caption="Keyword ideas with sample volumes and costs" rows={ideas} rowKey={(t) => t.t} columns={[
              { key: "t", label: "Keyword", render: (t) => t.t },
              ...(guide ? [{ key: "i", label: "Intent", render: (t: (typeof ideas)[number]) => <Badge tone={INTENT[t.kind].tone}>{INTENT[t.kind].label}</Badge> }] : []),
              { key: "v", label: "Monthly searches", right: true, render: (t) => num(t.vol) },
              { key: "c", label: "Typical CPC", right: true, render: (t) => rm(t.cpc) },
              { key: "a", label: "Action", right: true, render: (t) => used.has(t.t) ? <Badge tone="good">Added</Badge> : <Button size="sm" variant="ghost" aria-label={`Add ${t.t}`} onClick={() => add(t.t)}><Plus size={14} aria-hidden /> Add</Button> },
            ]} />
          ) : <p className="py-4 text-sm text-muted">No ideas match that filter.</p>}
          <p className="mt-2 text-[13px] text-muted">Sample data for practice. It isn&rsquo;t from Google Keyword Planner.</p>
        </>
      )}
    </Section>
  );
}

function NegativeStep({ d, sc, set, guide, last }: StepProps) {
  const [text, setText] = useState("");
  const [match, setMatch] = useState<MatchType>("broad");
  const all = d.groups.flatMap((g) => g.keywords);
  const reached = sc.terms.filter((t) => all.some((k) => matches(k, t.t)));
  const add = () => {
    const words = text.split(/[\n,]+/).map((x) => x.trim().toLowerCase()).filter(Boolean);
    set((x) => ({ negatives: [...x.negatives, ...words.filter((w) => !x.negatives.some((n) => n.text === w && n.match === match)).map((w) => ({ text: w, match }))] }));
    setText("");
  };
  const lit = (term: string) => d.negatives.some((n) => { const t = ` ${term} `; return n.match === "exact" ? term === n.text : n.match === "phrase" ? t.includes(` ${n.text} `) : n.text.split(/\s+/).every((w) => t.includes(` ${w} `)); });
  return (
    <Section title="Exclude searches you don't want" note="Negatives match literal words. They don't cover plurals or synonyms, so add “job” and “jobs” separately.">
      {guide && <NegativeGuide d={d} sc={sc} set={set} />}
      <AskHelp place={3} context={{ sc, d, run: last }} />
      <div className="grid gap-3 sm:grid-cols-[1fr_170px_auto] sm:items-end">
        <Field label="Negative keywords" hint="Separate several with commas">{(p) => <Input {...p} value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && add()} placeholder="free, jobs, course" />}</Field>
        <Field label="Match type" hint="&nbsp;">{(p) => <Select {...p} value={match} onChange={(e) => setMatch(e.target.value as MatchType)}>{(Object.keys(MATCH_LABEL) as MatchType[]).map((m) => <option key={m} value={m}>{MATCH_LABEL[m]}</option>)}</Select>}</Field>
        <Button disabled={!text.trim()} onClick={add} className="sm:mb-6">Add</Button>
      </div>
      {d.negatives.length ? (
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {d.negatives.map((k, i) => (
            <li key={`${k.text}${k.match}`} className="inline-flex items-center gap-1 rounded-md bg-bad-soft py-0.5 pl-2 pr-1 text-[13px]">−{showKeyword(k)}
              <button type="button" aria-label={`Remove negative ${k.text}`} onClick={() => set((x) => ({ negatives: x.negatives.filter((_, j) => j !== i) }))} className="rounded p-0.5 hover:bg-bad/20"><X size={12} /></button>
            </li>
          ))}
        </ul>
      ) : <p className="mt-4 text-sm text-muted">No negatives yet.</p>}
      <h3 className="mb-1 mt-7 text-lg font-bold">Searches your keywords could trigger</h3>
      {reached.length ? (
        <ul className="grid gap-x-6 sm:grid-cols-2">
          {reached.map((t) => {
            const off = lit(t.t);
            return <li key={t.t} className="flex justify-between gap-3 border-b border-line py-1.5 text-sm"><span className={off ? "text-muted line-through" : ""}>{t.t}</span>{off && <Badge tone="bad">Blocked</Badge>}</li>;
          })}
        </ul>
      ) : <p className="text-sm text-muted">Add keywords first, and the matching searches will appear here.</p>}
    </Section>
  );
}

function AdsStep({ d, sc, set, guide, last }: StepProps) {
  const [open, setOpen] = useState(d.groups[0]?.id ?? "");
  const g = d.groups.find((x) => x.id === open) ?? d.groups[0];
  if (!g) return <Empty title="Create an ad group first" action={<Button size="sm" onClick={() => set({ step: 2 })}>Go to Keywords</Button>}>Each ad group gets its own responsive search ad.</Empty>;
  const patch = (p: Partial<AdGroup>) => set((x) => ({ groups: x.groups.map((y) => (y.id === g.id ? { ...y, ...p } : y)) }));
  const strength = adStrength(g);
  const h = filled(g.headlines);
  const de = filled(g.descriptions);
  const page = sc.pages.find((p) => p.id === g.pageId);
  const list = (key: "headlines" | "descriptions", max: number, limit: number, label: string) => (
    <div>
      <div className="mb-2 flex items-center justify-between"><h3 className="font-bold">{label}s</h3><span className="text-[13px] text-muted">{filled(g[key]).length} of {limit}</span></div>
      <div className="space-y-2">
        {g[key].map((v, i) => (
          <div key={i} className="flex items-center gap-2">
            {key === "headlines" ? <Input aria-label={`${label} ${i + 1}`} aria-invalid={v.length > max || undefined} value={v} onChange={(e) => patch({ [key]: g[key].map((x, j) => (j === i ? e.target.value : x)) })} /> : <Textarea rows={2} aria-label={`${label} ${i + 1}`} aria-invalid={v.length > max || undefined} value={v} onChange={(e) => patch({ [key]: g[key].map((x, j) => (j === i ? e.target.value : x)) })} />}
            <CharCount value={v} max={max} />
          </div>
        ))}
      </div>
      <Button size="sm" variant="ghost" className="mt-2" disabled={g[key].length >= limit} onClick={() => patch({ [key]: [...g[key], ""] })}><Plus size={14} aria-hidden /> Add {label.toLowerCase()}</Button>
    </div>
  );
  return (
    <Section title="Write responsive search ads" note="Each headline has to make sense beside any other. Cover the search, a benefit, proof, an offer and an action.">
      {d.groups.length > 1 && <div className="mb-5"><Tabs label="Ad group" value={g.id} onChange={setOpen} items={d.groups.map((x) => ({ id: x.id, label: x.name }))} /></div>}
      {guide && <AdsGuide g={g} sc={sc} patch={patch} />}
      <AskHelp place={4} context={{ sc, d, run: last }} />
      <div className="grid gap-7 xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div className="space-y-6">
          <Field label="Landing page">{(p) => <Select {...p} value={g.pageId} onChange={(e) => patch({ pageId: e.target.value })}>{sc.pages.map((x) => <option key={x.id} value={x.id}>{x.label}</option>)}</Select>}</Field>
          {list("headlines", LIMITS.headline, LIMITS.headlines, "Headline")}
          {list("descriptions", LIMITS.description, LIMITS.descriptions, "Description")}
        </div>
        <div className="space-y-4 xl:sticky xl:top-6 xl:self-start">
          <div className="rounded-lg border border-line p-4">
            <p className="mb-2 text-[13px] text-muted">Preview with one possible combination</p>
            <p className="text-[13px]"><strong>Sponsored</strong> · {sc.name.toLowerCase().replace(/\s/g, "")}.example{page?.theme ? page.label : ""}</p>
            <p className="mt-1 break-words text-lg leading-snug text-pro">{h.slice(0, 3).join(" | ") || "Your headlines appear here"}</p>
            <p className="mt-1 break-words text-sm text-muted">{de.slice(0, 2).join(" ") || "Your descriptions appear here."}</p>
          </div>
          <div className="rounded-lg bg-sunken p-4">
            <p className="flex items-center justify-between font-bold">Ad strength <Badge tone={strength.label === "Excellent" || strength.label === "Good" ? "good" : strength.label === "Average" ? "warn" : "bad"}>{strength.label}</Badge></p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">{strength.tips.map((t) => <li key={t}>{t}</li>)}{!strength.tips.length && <li>A varied set of assets. Now judge it on results.</li>}</ul>
          </div>
          <div className="text-sm text-muted"><p className="font-semibold text-ink">Keywords in this group</p>{g.keywords.map(showKeyword).join(", ") || "None yet"}</div>
        </div>
      </div>
    </Section>
  );
}

function BidStep({ d, sc, set, guide, last }: StepProps) {
  return (
    <Section title="Choose a bidding strategy" note={`Your target is RM${sc.targetCpa} per ${sc.conversion.toLowerCase()}. Break-even ROAS is ${mult(1 / sc.margin)}.`}>
      {guide && <BidGuide d={d} sc={sc} set={set} last={last} />}
      <AskHelp place={5} context={{ sc, d, run: last }} />
      <fieldset>
        <legend className="sr-only">Bidding strategy</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {(Object.keys(STRATEGIES) as Strategy[]).map((x) => <Choice key={x} type="radio" name="strategy" checked={d.strategy === x} onChange={() => set({ strategy: x })} title={STRATEGIES[x].label}>{STRATEGIES[x].text}{STRATEGIES[x].needsTracking && " Needs conversion tracking."}</Choice>)}
        </div>
      </fieldset>
      <div className="mt-6 grid max-w-xl gap-4 sm:grid-cols-2">
        {d.strategy === "target_cpa" && <Field label="Target CPA (RM)" hint="Set it too low and ads stop showing.">{(p) => <Input {...p} type="number" min={1} value={d.targetCpa || ""} onChange={(e) => set({ targetCpa: Number(e.target.value) })} />}</Field>}
        {d.strategy === "target_roas" && <Field label="Target ROAS (x)" hint="4 means RM4 of value per RM1 spent.">{(p) => <Input {...p} type="number" min={0.1} step={0.1} value={d.targetRoas || ""} onChange={(e) => set({ targetRoas: Number(e.target.value) })} />}</Field>}
        {d.strategy === "manual_cpc" && d.groups.map((g) => <Field key={g.id} label={`Max CPC for ${g.name} (RM)`}>{(p) => <Input {...p} type="number" min={0.1} step={0.1} value={g.maxCpc || ""} onChange={(e) => set((x) => ({ groups: x.groups.map((y) => (y.id === g.id ? { ...y, maxCpc: Number(e.target.value) } : y)) }))} />}</Field>)}
      </div>
      {STRATEGIES[d.strategy].needsTracking && !d.tracking && <div className="mt-4"><Callout tone="warn" title="Conversion tracking is off">This strategy can&rsquo;t learn without it. Turn it on in the next step.</Callout></div>}
    </Section>
  );
}

function SettingsStep({ d, sc, set, guide, last }: StepProps) {
  const toggle = (k: "tracking" | "presenceOnly" | "searchPartners" | "displayNetwork", title: string, text: string) => <Choice type="checkbox" name={k} checked={d[k]} onChange={() => set({ [k]: !d[k] })} title={title}>{text}</Choice>;
  return (
    <Section title="Check the settings" note="New campaigns start with defaults that favour reach. Decide whether each one suits this business.">
      {guide && <SettingsGuide d={d} sc={sc} set={set} />}
      <AskHelp place={6} context={{ sc, d, run: last }} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Location">{(p) => <Select {...p} value={d.location} onChange={(e) => set({ location: e.target.value as GoogleDraft["location"] })}><option value="malaysia">All of Malaysia</option><option value="klang">Klang Valley only</option></Select>}</Field>
        <Field label="Ad schedule">{(p) => <Select {...p} value={d.schedule} onChange={(e) => set({ schedule: e.target.value as GoogleDraft["schedule"] })}><option value="all">All day, every day</option><option value="business">Business hours only</option></Select>}</Field>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {toggle("tracking", "Conversion tracking", "Record each conversion and its value. Without this, results show no conversions.")}
        {toggle("presenceOnly", "People in my location only", "When off, ads can also reach people who are only interested in the location.")}
        {toggle("searchPartners", "Search partners", "Also show on other sites that use Google search.")}
        {toggle("displayNetwork", "Display Network", "Use part of the budget for banner-style ads on websites and apps.")}
      </div>
    </Section>
  );
}

function ReviewStep({ d, sc, checks, go, guide, last }: StepProps & { checks: ReturnType<typeof reviewGoogle>; go: (i: number) => void }) {
  const rows: [string, string, number][] = [
    ["Business", sc.name, 0],
    ["Objective", OBJECTIVES[d.objective].label, 1],
    ["Budget", `RM${num(d.budget)} a month (RM${(d.budget / DAYS).toFixed(0)} a day)`, 1],
    ["Ad groups", d.groups.map((g) => `${g.name} (${g.keywords.length} keywords, ${sc.pages.find((p) => p.id === g.pageId)?.label})`).join("; ") || "None", 2],
    ["Negatives", d.negatives.map((n) => n.text).join(", ") || "None", 3],
    ["Bidding", `${STRATEGIES[d.strategy].label}${d.strategy === "target_cpa" ? ` at RM${d.targetCpa}` : d.strategy === "target_roas" ? ` at ${d.targetRoas}x` : ""}`, 5],
    ["Location", `${d.location === "klang" ? "Klang Valley" : "Malaysia"}, ${d.presenceOnly ? "people in the area" : "people in or interested in the area"}`, 6],
    ["Networks", ["Google Search", d.searchPartners && "Search partners", d.displayNetwork && "Display Network"].filter(Boolean).join(", "), 6],
    ["Conversion tracking", d.tracking ? "On" : "Off", 6],
  ];
  return (
    <Section title="Review before launch">
      {guide && <ReviewGuide sc={sc} />}
      <AskHelp place={7} context={{ sc, d, run: last }} />
      <dl className="my-5 divide-y divide-line border-y border-line text-sm">
        {rows.map(([k, v, step]) => (
          <div key={k} className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-0.5 py-2.5 sm:grid-cols-[160px_1fr_auto]">
            <dt className="font-semibold">{k}</dt><dd className="order-3 col-span-2 sm:order-none sm:col-span-1">{v}</dd>
            <dd><button type="button" onClick={() => go(step)} aria-label={`Edit ${k}`} className="font-semibold text-brand hover:underline">Edit</button></dd>
          </div>
        ))}
      </dl>
      <Checks items={checks} steps={STEPS} onGo={go} />
    </Section>
  );
}

const cpaOf = (r: GoogleRun) => ratio(r.totals.cost, r.totals.conversions);

function Results({ saved, sc, set, go, launch, blocked }: { saved: SavedGoogle; sc: GoogleScenario; s: AppState; set: (p: Patch) => void; go: (i: number) => void; launch: () => void; blocked: boolean }) {
  const [shown, setShown] = useState(saved.runs[0].period);
  const [latest, setLatest] = useState(saved.runs[0].period);
  const [metric, setMetric] = useState<"clicks" | "cost" | "conversions">("clicks");
  const [tab, setTab] = useState<"terms" | "groups" | "keywords">("terms");
  const [saving, setSaving] = useState(false);
  if (latest !== saved.runs[0].period) { setLatest(saved.runs[0].period); setShown(saved.runs[0].period); }
  const i = Math.max(0, saved.runs.findIndex((r) => r.period === shown));
  const run = saved.runs[i];
  const prev = saved.runs[i + 1];
  const d = saved.draft;
  const t = run.totals;
  const p = prev?.totals;
  const isLatest = i === 0;
  const advice = isLatest ? adviseGoogle(d, run) : [];
  const cpa = cpaOf(run);
  const apply = (a: Advice) => {
    if (a.negatives) set((x) => ({ negatives: [...x.negatives, ...a.negatives!.filter((n) => !x.negatives.some((m) => m.text === n.text && m.match === n.match))] }));
    if (a.keywords) set((x) => ({ groups: x.groups.map((g) => ({ ...g, keywords: [...g.keywords, ...a.keywords!.filter((k) => k.groupId === g.id).map((k) => ({ text: k.text, match: "exact" as const }))] })) }));
  };
  const stat = (label: string, now: number | null, before: number | null | undefined, f: (v: number | null) => string, o: { lowerIsBetter?: boolean; neutral?: boolean } = {}) => <Stat label={label} value={f(now)} sub={<Delta now={now} before={before} {...o} />} />;
  const byGroup = d.groups.map((g) => ({ name: g.name, ...sum(run.rows.filter((r) => r.groupId === g.id)) }));
  const byKeyword = Object.values(run.rows.filter((r) => r.groupId).reduce<Record<string, { name: string; quality: number } & ReturnType<typeof sum>>>((acc, r) => {
    const key = showKeyword({ text: r.keyword, match: r.match as MatchType });
    const old = acc[key];
    const m = sum(old ? [old, r] : [r]);
    acc[key] = { name: key, quality: old ? (old.quality * old.impressions + r.quality * r.impressions) / (m.impressions || 1) : r.quality, ...m };
    return acc;
  }, {})).sort((a, b) => b.cost - a.cost);
  const money = [
    { key: "impr", label: "Impr.", right: true, render: (r: { impressions: number }) => num(r.impressions) },
    { key: "clicks", label: "Clicks", right: true, render: (r: { clicks: number }) => num(r.clicks) },
    { key: "ctr", label: "CTR", right: true, render: (r: { clicks: number; impressions: number }) => pct(ratio(r.clicks, r.impressions), 1) },
    { key: "cpc", label: "CPC", right: true, render: (r: { cost: number; clicks: number }) => rm(ratio(r.cost, r.clicks)) },
    { key: "cost", label: "Spend", right: true, render: (r: { cost: number }) => rm(r.cost) },
    { key: "conv", label: "Conv.", right: true, render: (r: { conversions: number }) => num(r.conversions) },
    { key: "cpa", label: "CPA", right: true, render: (r: { cost: number; conversions: number }) => rm(ratio(r.cost, r.conversions)) },
  ];
  const profit = t.value * sc.margin - t.cost;
  return (
    <div className="space-y-5">
      <SimulatedFrame>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold">{saved.name}, period {run.period}</h2>
          <div className="flex flex-wrap items-center gap-2">
            {saved.runs.length > 1 && <Select aria-label="Period" value={run.period} onChange={(e) => setShown(Number(e.target.value))} className="!w-36">{saved.runs.map((r) => <option key={r.period} value={r.period}>Period {r.period}</option>)}</Select>}
            <Button size="sm" variant="secondary" onClick={() => setSaving(true)}>Save to portfolio</Button>
          </div>
        </div>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 lg:grid-cols-5">
          {stat("Impressions", t.impressions, p?.impressions, (v) => num(v ?? 0), { neutral: true })}
          {stat("Clicks", t.clicks, p?.clicks, (v) => num(v ?? 0))}
          {stat("CTR", ratio(t.clicks, t.impressions), p && ratio(p.clicks, p.impressions), (v) => pct(v))}
          {stat("CPC", ratio(t.cost, t.clicks), p && ratio(p.cost, p.clicks), rm, { lowerIsBetter: true })}
          {stat("Spend", t.cost, p?.cost, rm, { neutral: true })}
          {stat("Conversions", t.conversions, p?.conversions, (v) => num(v ?? 0))}
          {stat("Conversion rate", ratio(t.conversions, t.clicks), p && ratio(p.conversions, p.clicks), (v) => pct(v))}
          {stat("CPA", cpa, prev && cpaOf(prev), rm, { lowerIsBetter: true })}
          {stat("ROAS", ratio(t.value, t.cost), p && ratio(p.value, p.cost), mult)}
          <Stat label="Impression share" value={pct(run.impressionShare, 0)} sub={`Lost: ${pct(run.lostToBudget, 0)} budget, ${pct(run.lostToRank, 0)} rank`} />
        </dl>
        <div className="mt-6">
          {!run.tracked ? <Callout tone="bad" title="You can't judge this campaign">Conversion tracking was off, so there&rsquo;s no record of what the clicks produced.</Callout>
            : d.objective === "traffic" ? <Callout tone="warn" title={`${num(t.clicks)} visits, ${t.conversions} ${sc.conversion.toLowerCase()}s`}>You chose traffic, so the campaign is judged on clicks. The business still needs {sc.conversion.toLowerCase()}s at about RM{sc.targetCpa}.</Callout>
            : cpa === null ? <Callout tone="bad" title="No conversions this period">Look at the search terms below. Are these people looking for what {sc.name} sells?</Callout>
            : <Callout tone={cpa <= sc.targetCpa ? "good" : "warn"} title={cpa <= sc.targetCpa ? `On target: ${rm(cpa)} against RM${sc.targetCpa}` : `Above target: ${rm(cpa)} against RM${sc.targetCpa}`}>After ad spend, this period {profit >= 0 ? "made" : "lost"} about RM{num(Math.abs(profit))} in gross profit (value × {pct(sc.margin, 0)} margin − spend).{t.conversions < 15 && " With this few conversions, part of the result is chance."}</Callout>}
        </div>
      </SimulatedFrame>
      <AskHelp place="results" context={{ sc, d, run: saved.runs[0] }} />

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <Panel title="Daily performance" action={<Tabs label="Metric" value={metric} onChange={setMetric} items={[{ id: "clicks", label: "Clicks" }, { id: "cost", label: "Spend" }, { id: "conversions", label: "Conversions" }]} />}>
          <LineChart title={`Simulated ${metric === "cost" ? "spend (RM)" : metric} per day`} labels={run.daily.map((_, j) => `Day ${j + 1}`)} series={[{ name: metric === "cost" ? "Spend" : metric === "clicks" ? "Clicks" : "Conversions", values: run.daily.map((x) => x[metric]) }]} format={(v) => (metric === "cost" ? `RM${Math.round(v)}` : v % 1 ? v.toFixed(1) : num(v))} />
        </Panel>
        <Panel title="Spend by ad group">
          <BarList rows={[...byGroup.map((g) => ({ label: g.name, value: g.cost, note: `${g.conversions} conversions` })), ...run.rows.filter((r) => !r.groupId).map((r) => ({ label: r.term.replace(/[()]/g, ""), value: r.cost, note: `${r.conversions} conversions` }))]} format={rm} />
        </Panel>
      </div>

      <Panel title="Where the results came from" action={<Tabs label="Breakdown" value={tab} onChange={setTab} items={[{ id: "terms", label: "Search terms" }, { id: "keywords", label: "Keywords" }, { id: "groups", label: "Ad groups" }]} />}>
        {tab === "terms" && (
          <Table caption="Simulated search terms" rows={run.rows} rowKey={(r) => r.term} columns={[
            { key: "term", label: "Search term", render: (r) => <span className="block min-w-44">{r.term}<span className="block text-[13px] text-muted">{r.groupId ? `Matched ${showKeyword({ text: r.keyword, match: r.match as MatchType })}` : "Network"}</span></span> },
            ...money,
            { key: "act", label: "Action", right: true, render: (r) => !r.groupId ? "" : d.negatives.some((n) => n.text === r.term && n.match === "exact") ? <Badge tone="bad">Excluded</Badge> : d.groups.some((g) => g.keywords.some((k) => k.match === "exact" && k.text === r.term)) ? <Badge tone="good">Exact keyword</Badge> : (
              <span className="inline-flex gap-1">
                <Button size="sm" variant="ghost" aria-label={`Add ${r.term} as an exact keyword`} disabled={!d.groups.some((g) => g.id === r.groupId)} onClick={() => apply({ keywords: [{ groupId: r.groupId, text: r.term }] } as Advice)}>Add</Button>
                <Button size="sm" variant="ghost" aria-label={`Exclude ${r.term}`} onClick={() => apply({ negatives: [{ text: r.term, match: "exact" }] } as Advice)}>Exclude</Button>
              </span>
            ) },
          ]} />
        )}
        {tab === "keywords" && <Table caption="Simulated keyword performance" rows={byKeyword} rowKey={(r) => r.name} columns={[{ key: "k", label: "Keyword", render: (r) => <span className="block min-w-44">{r.name}</span> }, { key: "q", label: "Quality", right: true, render: (r) => `${r.quality.toFixed(0)}/10` }, ...money]} />}
        {tab === "groups" && <Table caption="Simulated ad group performance" rows={byGroup} rowKey={(r) => r.name} columns={[{ key: "g", label: "Ad group", render: (r) => r.name }, ...money]} />}
      </Panel>

      {isLatest && (
        <Panel title="Optimise" note="Suggestions from this period's data. Decide for yourself which ones make sense, then run the next 30 days.">
          {advice.length ? (
            <ul className="space-y-3">
              {advice.map((a) => (
                <li key={a.id} className="flex flex-wrap items-start justify-between gap-3 rounded-lg border border-line p-4">
                  <div className="min-w-0 flex-[1_1_20rem]"><p className="font-bold">{a.title}</p><p className="text-sm text-muted">{a.detail}</p></div>
                  {a.negatives || a.keywords ? <Button size="sm" onClick={() => apply(a)}>Apply</Button> : <Button size="sm" variant="secondary" onClick={() => go(a.step)}>Open {STEPS[a.step]}</Button>}
                </li>
              ))}
            </ul>
          ) : <p className="text-sm">No clear problems left. Try a new ad angle, a small budget increase or a stricter target.</p>}
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Button disabled={blocked} onClick={launch}>Run the next 30 days</Button>
            <Button variant="secondary" onClick={() => go(7)}>Review the campaign</Button>
            {blocked && <span className="text-sm text-bad">Fix the errors in Review first.</span>}
          </div>
        </Panel>
      )}

      {saved.runs.length > 1 && (
        <Panel title="Period history">
          <Table caption="Simulated results by period" rows={saved.runs} rowKey={(r) => String(r.period)} columns={[
            { key: "p", label: "Period", render: (r) => r.period },
            { key: "s", label: "Setup", render: (r) => <span className="block min-w-52">{STRATEGIES[r.used.strategy].label}, RM{num(r.used.budget)}, {r.used.keywords} keywords, {r.used.negatives} negatives</span> },
            { key: "c", label: "Clicks", right: true, render: (r) => num(r.totals.clicks) },
            { key: "cv", label: "Conv.", right: true, render: (r) => (r.tracked ? r.totals.conversions : "Not tracked") },
            { key: "cp", label: "CPA", right: true, render: (r) => rm(cpaOf(r)) },
            { key: "ro", label: "ROAS", right: true, render: (r) => mult(ratio(r.totals.value, r.totals.cost)) },
          ]} />
        </Panel>
      )}
      {saving && <SaveCampaign saved={saved} run={run} sc={sc} onClose={() => setSaving(false)} />}
    </div>
  );
}

function SaveCampaign({ saved, run, sc, onClose }: { saved: SavedGoogle; run: GoogleRun; sc: GoogleScenario; onClose: () => void }) {
  const [reflection, setReflection] = useState("");
  const [done, setDone] = useState(false);
  const d = saved.draft;
  const first = saved.runs.at(-1)!;
  if (done) return <Dialog title="Saved to your portfolio" onClose={onClose}><p>It&rsquo;s labelled as a simulated exercise.</p><div className="mt-5"><ButtonLink href="/portfolio">Open my portfolio</ButtonLink></div></Dialog>;
  return (
    <Dialog title="Save this campaign" onClose={onClose}>
      <p className="mb-4 text-sm">It will be labelled <SimulatedBadge />, so nobody mistakes it for a real campaign.</p>
      <Field label="What did you learn?" hint="Name one decision, why you made it and what happened.">{(p) => <Textarea {...p} rows={5} value={reflection} onChange={(e) => setReflection(e.target.value)} />}</Field>
      <Button className="mt-4" onClick={() => {
        addPortfolio({
          title: `Google Ads Search: ${sc.name}`, kind: "simulated", type: "Campaign plan", skills: ["google-ads", "keyword-research"], reflection: reflection.trim(),
          summary: `Planned and ran a simulated search campaign for ${sc.name} (${sc.sector}) over ${run.period} period${run.period > 1 ? "s" : ""}.`,
          details: [
            { label: "Budget", value: `RM${num(run.used.budget)} a month` },
            { label: "Structure", value: d.groups.map((g) => `${g.name}: ${g.keywords.map(showKeyword).join(", ")}`).join("\n") },
            { label: "Negative keywords", value: d.negatives.map((n) => n.text).join(", ") || "None" },
            { label: "Bidding", value: STRATEGIES[run.used.strategy].label },
            { label: "Ads", value: d.groups.map((g) => `${g.name}: ${filled(g.headlines).join(" | ")}`).join("\n") },
            { label: `Simulated results, period ${run.period}`, value: `${num(run.totals.clicks)} clicks, ${pct(ratio(run.totals.clicks, run.totals.impressions))} CTR, ${run.totals.conversions} conversions, ${rm(cpaOf(run))} CPA, ${mult(ratio(run.totals.value, run.totals.cost))} ROAS` },
            ...(first.period !== run.period ? [{ label: `Change since period ${first.period}`, value: `CPA ${rm(cpaOf(first))} to ${rm(cpaOf(run))}, conversions ${first.totals.conversions} to ${run.totals.conversions}` }] : []),
          ],
        });
        setDone(true);
      }}>Save to portfolio</Button>
    </Dialog>
  );
}
