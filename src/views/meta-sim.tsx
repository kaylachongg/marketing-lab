"use client";

import { useState } from "react";
import { Copy, Plus, Trash2 } from "lucide-react";
import { BarList, LineChart } from "@/components/charts";
import { Ready } from "@/components/ready";
import { Checks, Delta, Section, Stepper } from "@/components/sim";
import { Badge, Button, ButtonLink, Callout, Choice, Dialog, Empty, Field, Input, PageHeader, Panel, Select, SimulatedBadge, SimulatedFrame, Stat, Table, Tabs, Textarea } from "@/components/ui";
import { mult, num, pct, ratio, rm, uid } from "@/lib/format";
import { addPortfolio, log, update } from "@/lib/store";
import type { SavedMeta } from "@/lib/store/state";
import { adviseMeta, ANGLES, audienceSize, creativeScore, CTAS, EVENTS, FORMATS, getMetaScenario, manualPlacements, META_OBJECTIVES, META_SCENARIOS, META_STEPS, newAd, newAdSet, newMetaDraft, PLACEMENTS, REGIONS, reviewMeta, simulateMeta, type AdSet, type Angle, type AudienceType, type Format, type MetaAd, type MetaDraft, type MetaMetrics, type MetaObjective, type MetaRun, type MetaScenario } from "@/lib/sim/meta";

type Patch = Partial<MetaDraft> | ((d: MetaDraft) => Partial<MetaDraft>);
interface StepProps {
  d: MetaDraft;
  sc: MetaScenario;
  set: (p: Patch) => void;
}
const AUDIENCES: Record<AudienceType, { label: string; text: string }> = {
  advantage: { label: "Advantage+ audience", text: "Meta finds people. Gets better with conversion data." },
  interests: { label: "Detailed targeting", text: "Choose interests yourself." },
  lookalike: { label: "Lookalike", text: "People similar to a customer list." },
  custom: { label: "Custom audience", text: "People who already know you." },
};

export function MetaSimView() {
  return (
    <>
      <PageHeader title="Meta Ads simulator" intro="Plan a Facebook and Instagram campaign. Audience size, creative angles, the learning phase and fatigue all affect what you get." back={{ href: "/ads-lab", label: "Paid Advertising Lab" }} actions={<SimulatedBadge />} />
      <Ready>{(s) => (s.meta ? <Workspace key={s.meta.id} saved={s.meta} /> : <Pick />)}</Ready>
    </>
  );
}

function Pick() {
  return (
    <Panel title="Choose a business" note="All businesses and figures are invented for practice.">
      <ul className="grid gap-4 md:grid-cols-3">
        {META_SCENARIOS.map((x) => (
          <li key={x.id} className="flex flex-col rounded-lg border border-line p-4">
            <h3 className="text-lg font-bold">{x.name}</h3>
            <p className="text-sm font-medium text-brand">{x.sector}</p>
            <p className="mt-2 flex-1 text-sm text-muted">{x.background}</p>
            <p className="my-3 text-sm">Target: <strong>RM{x.targetCpa} per {META_OBJECTIVES[x.objective].result.toLowerCase().replace(/s$/, "")}</strong></p>
            <Button onClick={() => update((s) => ({ ...s, meta: { id: uid(), name: `${x.name} Meta campaign`, draft: { ...newMetaDraft(x.id), step: 1 }, runs: [] } }))}>Start with {x.name}</Button>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

function Workspace({ saved }: { saved: SavedMeta }) {
  const [view, setView] = useState<"build" | "results">(saved.runs.length ? "results" : "build");
  const [confirm, setConfirm] = useState(false);
  const d = saved.draft;
  const sc = getMetaScenario(d.scenarioId);
  const set = (p: Patch) => update((st) => (st.meta ? { ...st, meta: { ...st.meta, draft: { ...st.meta.draft, ...(typeof p === "function" ? p(st.meta.draft) : p) } } } : st));
  const go = (step: number) => { set({ step }); setView("build"); window.scrollTo({ top: 0 }); };
  const checks = reviewMeta(d);
  const blocked = checks.some((c) => c.level === "error");
  const launch = () => {
    const run = simulateMeta(d, saved.runs);
    update((st) => (st.meta ? log({ ...st, meta: { ...st.meta, runs: [run, ...st.meta.runs].slice(0, 8) } }, { kind: "simulation", text: `Ran period ${run.period} of the ${sc.name} Meta Ads simulation`, href: "/ads-lab/meta" }) : st));
    setView("results");
    window.scrollTo({ top: 0 });
  };
  const props = { d, sc, set };
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Tabs label="Simulator view" value={view} onChange={setView} items={[{ id: "build", label: "Build" }, { id: "results", label: `Results${saved.runs.length ? ` (${saved.runs[0].period})` : ""}` }]} />
        <Button variant="secondary" size="sm" onClick={() => setConfirm(true)}>Start a new campaign</Button>
      </div>
      {confirm && (
        <Dialog title="Start a new campaign?" onClose={() => setConfirm(false)}>
          <p>This clears the current {sc.name} campaign and its results. Anything you saved to your portfolio stays there.</p>
          <div className="mt-5 flex gap-3">
            <Button variant="danger" onClick={() => update((st) => ({ ...st, meta: null }))}>Clear and start again</Button>
            <Button variant="secondary" onClick={() => setConfirm(false)}>Keep this campaign</Button>
          </div>
        </Dialog>
      )}
      {view === "build" ? (
        <div className="grid gap-5 lg:grid-cols-[200px_minmax(0,1fr)]">
          <nav aria-label="Campaign steps" className="min-w-0 lg:sticky lg:top-6 lg:self-start">
            <Stepper steps={META_STEPS} current={d.step} onGo={go} issues={new Set(checks.filter((c) => c.level === "error").map((c) => c.step))} />
          </nav>
          <Panel>
            {d.step === 0 && (
              <Section title={sc.name} note={sc.sector}>
                <p className="max-w-[68ch]">{sc.background}</p>
                <dl className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  <Stat label="Business goal" value={META_OBJECTIVES[sc.objective].result} />
                  <Stat label="Target cost" value={`RM${sc.targetCpa}`} />
                  <Stat label="Value each" value={`RM${sc.value}`} sub={sc.valueNote} />
                  <Stat label="Suggested budget" value={`RM${num(sc.suggestedBudget)}`} />
                </dl>
              </Section>
            )}
            {d.step === 1 && <ObjectiveStep {...props} />}
            {d.step === 2 && <BudgetStep {...props} />}
            {d.step === 3 && <AudienceStep {...props} />}
            {d.step === 4 && <PlacementStep {...props} />}
            {d.step === 5 && <CreativeStep {...props} />}
            {d.step === 6 && (
              <Section title="Review before launch">
                <dl className="my-5 divide-y divide-line border-y border-line text-sm">
                  {([
                    ["Objective", `${META_OBJECTIVES[d.objective].label}${EVENTS[d.event]?.objective === d.objective ? `, optimised for ${EVENTS[d.event].label.toLowerCase()}` : ""}`, 1],
                    ["Budget", `RM${num(d.budget)} over ${d.days} days, set at ${d.budgetMode === "campaign" ? "campaign" : "ad set"} level`, 2],
                    ["Ad sets", d.adSets.map((a) => `${a.name}: ${AUDIENCES[a.type].label}, ${num(audienceSize(a, sc))} people`).join("; ") || "None", 3],
                    ["Placements", d.excluded.length ? `All except ${d.excluded.map((x) => PLACEMENTS.find((p) => p.id === x)?.label).join(", ")}` : "All placements", 4],
                    ["Ads", d.adSets.map((a) => `${a.name}: ${a.ads.map((x) => ANGLES[x.angle].label).join(", ") || "none"}`).join("; ") || "None", 5],
                  ] as [string, string, number][]).map(([k, v, step]) => (
                    <div key={k} className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-0.5 py-2.5 sm:grid-cols-[130px_1fr_auto]">
                      <dt className="font-semibold">{k}</dt><dd className="order-3 col-span-2 sm:order-none sm:col-span-1">{v}</dd>
                      <dd><button type="button" aria-label={`Edit ${k}`} onClick={() => go(step)} className="font-semibold text-brand hover:underline">Edit</button></dd>
                    </div>
                  ))}
                </dl>
                <Checks items={checks} steps={META_STEPS} onGo={go} />
              </Section>
            )}
            <div className="mt-7 flex justify-between gap-3 border-t border-line pt-5">
              <Button variant="secondary" disabled={d.step === 0} onClick={() => go(d.step - 1)}>Back</Button>
              {d.step < META_STEPS.length - 1 ? <Button onClick={() => go(d.step + 1)}>Next: {META_STEPS[d.step + 1]}</Button> : <Button disabled={blocked} onClick={launch}>{saved.runs.length ? `Run the next ${d.days} days` : "Launch simulated campaign"}</Button>}
            </div>
          </Panel>
        </div>
      ) : saved.runs.length ? (
        <Results saved={saved} sc={sc} go={go} launch={launch} blocked={blocked} />
      ) : (
        <Empty title="No results yet" action={<Button onClick={() => setView("build")}>Go to the builder</Button>}>Finish the steps and launch your campaign to see simulated performance.</Empty>
      )}
    </div>
  );
}

function ObjectiveStep({ d, set }: StepProps) {
  const events = Object.entries(EVENTS).filter(([, e]) => e.objective === d.objective);
  return (
    <Section title="Choose an objective" note="Meta finds people who do what you ask for. Cheap results aren't useful if they're the wrong results.">
      <fieldset>
        <legend className="sr-only">Objective</legend>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {(Object.keys(META_OBJECTIVES) as MetaObjective[]).map((o) => <Choice key={o} type="radio" name="objective" checked={d.objective === o} onChange={() => set({ objective: o, event: Object.entries(EVENTS).find(([, e]) => e.objective === o)?.[0] ?? "" })} title={META_OBJECTIVES[o].label}>{META_OBJECTIVES[o].text}</Choice>)}
        </div>
      </fieldset>
      <p className="mt-3 text-[13px] text-muted">Meta also offers App promotion. It isn&rsquo;t included because none of these businesses has an app.</p>
      {events.length > 0 && (
        <fieldset className="mt-6">
          <legend className="mb-2 font-bold">Optimise for</legend>
          <div className="grid gap-3 sm:grid-cols-2">{events.map(([id, e]) => <Choice key={id} type="radio" name="event" checked={d.event === id} onChange={() => set({ event: id })} title={e.label}>{e.text}</Choice>)}</div>
        </fieldset>
      )}
    </Section>
  );
}

function BudgetStep({ d, sc, set }: StepProps) {
  const weekly = (d.budget / d.days) * 7;
  const can = weekly / (50 * sc.targetCpa);
  const total = d.adSets.reduce((t, a) => t + a.weight, 0) || 1;
  return (
    <Section title="Set the budget">
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Field label="Total budget (RM)" hint={`RM${(d.budget / d.days).toFixed(0)} a day`} error={d.budget >= 200 ? undefined : "Enter at least RM200."}>{(p) => <Input {...p} type="number" min={200} step={100} value={d.budget || ""} onChange={(e) => set({ budget: Math.max(0, Number(e.target.value)) })} />}</Field>
        <Field label="Length">{(p) => <Select {...p} value={d.days} onChange={(e) => set({ days: Number(e.target.value) })}>{[7, 14, 30].map((x) => <option key={x} value={x}>{x} days</option>)}</Select>}</Field>
      </div>
      <fieldset className="mt-5">
        <legend className="mb-2 font-bold">Where is the budget set?</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          <Choice type="radio" name="mode" checked={d.budgetMode === "campaign"} onChange={() => set({ budgetMode: "campaign" })} title="Campaign (Advantage+ campaign budget)">Meta moves money toward the best ad sets.</Choice>
          <Choice type="radio" name="mode" checked={d.budgetMode === "adset"} onChange={() => set({ budgetMode: "adset" })} title="Ad set">You decide the share for each ad set.</Choice>
        </div>
      </fieldset>
      {d.budgetMode === "adset" && (
        d.adSets.length ? <div className="mt-5 space-y-3">{d.adSets.map((a) => (
          <label key={a.id} className="grid grid-cols-[1fr_auto] gap-x-4 text-sm"><span className="font-semibold">{a.name}</span><span className="tabular-nums">RM{num((d.budget * a.weight) / total)} ({Math.round((a.weight / total) * 100)}%)</span>
            <input type="range" min={0} max={100} value={a.weight} onChange={(e) => set((x) => ({ adSets: x.adSets.map((y) => (y.id === a.id ? { ...y, weight: Number(e.target.value) } : y)) }))} className="col-span-2 mt-1 accent-brand" />
          </label>))}</div> : <p className="mt-4 text-sm text-muted">Create ad sets in the next step, then come back to divide the budget.</p>
      )}
      <div className="mt-6"><Callout title="Learning phase check">RM{num(weekly)} a week at RM{sc.targetCpa} per result buys about {num(weekly / sc.targetCpa)} results. The usual guide is 50 a week for each ad set, so this budget supports <strong>{can >= 1 ? `about ${Math.floor(can)} ad set${can >= 2 ? "s" : ""}` : "less than one ad set at full learning"}</strong>.</Callout></div>
    </Section>
  );
}

function AudienceStep({ d, sc, set }: StepProps) {
  const [open, setOpen] = useState(d.adSets[0]?.id ?? "");
  const a = d.adSets.find((x) => x.id === open) ?? d.adSets[0];
  const patch = (p: Partial<AdSet>) => set((x) => ({ adSets: x.adSets.map((y) => (y.id === a.id ? { ...y, ...p } : y)) }));
  const add = () => { const id = uid(); set((x) => ({ adSets: [...x.adSets, newAdSet(id, x.adSets.length + 1, sc)] })); setOpen(id); };
  const size = a ? audienceSize(a, sc) : 0;
  return (
    <Section title="Create ad sets and audiences" note="Each ad set is one audience. More ad sets means less data for each.">
      <div className="mb-5 flex flex-wrap items-center gap-3">
        {d.adSets.length > 0 && <Tabs label="Ad set" value={a.id} onChange={setOpen} items={d.adSets.map((x) => ({ id: x.id, label: x.name }))} />}
        <Button size="sm" variant="secondary" disabled={d.adSets.length >= 5} onClick={add}><Plus size={15} aria-hidden /> Add ad set</Button>
      </div>
      {!a ? <Empty title="No ad sets yet">Add your first ad set to choose an audience.</Empty> : (
        <div className="space-y-6">
          <div className="flex items-end gap-3">
            <div className="flex-1"><Field label="Ad set name">{(p) => <Input {...p} value={a.name} onChange={(e) => patch({ name: e.target.value })} />}</Field></div>
            <Button variant="danger" onClick={() => set((x) => ({ adSets: x.adSets.filter((y) => y.id !== a.id) }))}><Trash2 size={16} aria-hidden /> Delete</Button>
          </div>
          <fieldset>
            <legend className="mb-2 font-bold">Audience type</legend>
            <div className="grid gap-3 sm:grid-cols-2">{(Object.keys(AUDIENCES) as AudienceType[]).map((t) => <Choice key={t} type="radio" name="type" checked={a.type === t} onChange={() => patch({ type: t })} title={AUDIENCES[t].label}>{AUDIENCES[t].text}</Choice>)}</div>
          </fieldset>
          {a.type === "interests" && <fieldset><legend className="mb-2 font-bold">Interests</legend><div className="grid gap-2 sm:grid-cols-2">{sc.interests.map((i) => <Choice key={i.id} type="checkbox" name={i.id} checked={a.interests.includes(i.id)} onChange={() => patch({ interests: a.interests.includes(i.id) ? a.interests.filter((x) => x !== i.id) : [...a.interests, i.id] })} title={i.label} />)}</div></fieldset>}
          {a.type === "lookalike" && (
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Source list">{(p) => <Select {...p} value={a.seed} onChange={(e) => patch({ seed: e.target.value })}>{sc.seeds.map((x) => <option key={x.id} value={x.id}>{x.label} ({num(x.size)})</option>)}</Select>}</Field>
              <Field label={`Size: ${a.lookalike}% of the population`} hint="Smaller is more similar. Larger reaches more people.">{(p) => <input {...p} type="range" min={1} max={10} value={a.lookalike} onChange={(e) => patch({ lookalike: Number(e.target.value) })} className="w-full accent-brand" />}</Field>
            </div>
          )}
          {a.type === "custom" ? <Field label="Custom audience">{(p) => <Select {...p} value={a.custom} onChange={(e) => patch({ custom: e.target.value })}>{sc.customs.map((x) => <option key={x.id} value={x.id}>{x.label} ({num(x.size)})</option>)}</Select>}</Field> : (
            <>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <Field label="Location">{(p) => <Select {...p} value={a.region} onChange={(e) => patch({ region: e.target.value as AdSet["region"] })}>{Object.entries(REGIONS).map(([k, r]) => <option key={k} value={k}>{r.label}</option>)}</Select>}</Field>
                <Field label="Gender">{(p) => <Select {...p} value={a.gender} onChange={(e) => patch({ gender: e.target.value as AdSet["gender"] })}><option value="all">All</option><option value="women">Women</option><option value="men">Men</option></Select>}</Field>
                <Field label="Minimum age">{(p) => <Input {...p} type="number" min={18} max={65} value={a.ageMin || ""} onChange={(e) => patch({ ageMin: Number(e.target.value) })} />}</Field>
                <Field label="Maximum age">{(p) => <Input {...p} type="number" min={18} max={65} value={a.ageMax || ""} onChange={(e) => patch({ ageMax: Number(e.target.value) })} />}</Field>
              </div>
              <Choice type="checkbox" name="exclude" checked={a.excludeCustomers} onChange={() => patch({ excludeCustomers: !a.excludeCustomers })} title="Exclude existing customers">Uses your CRM list, so you don&rsquo;t pay to acquire people you already have.</Choice>
            </>
          )}
          <div className="rounded-lg bg-sunken p-4"><Stat label="Estimated audience size" value={num(size)} sub={size < 50_000 ? "Small. Watch frequency." : size < 500_000 ? "Focused" : "Broad"} /></div>
        </div>
      )}
    </Section>
  );
}

function PlacementStep({ d, set }: StepProps) {
  const manual = manualPlacements(d.objective);
  return (
    <Section title={manual ? "Choose placements" : "Placement controls"} note={manual ? "Awareness and traffic campaigns could still use manual placements at the last check, in late 2026." : "Meta has been removing manual placement selection from sales, leads and engagement ad sets. What's left is account-level exclusions and value rules."}>
      <Table caption="Placements" rows={[...PLACEMENTS]} rowKey={(p) => p.id} columns={[
        { key: "p", label: "Placement", render: (p) => p.label },
        { key: "on", label: manual ? "Use" : "Exclude at account level", render: (p) => {
          const off = d.excluded.includes(p.id);
          return <input type="checkbox" className="size-4 accent-brand" aria-label={`${manual ? "Use" : "Exclude"} ${p.label}`} checked={manual ? !off : off} onChange={() => set((x) => ({ excluded: off ? x.excluded.filter((y) => y !== p.id) : [...x.excluded, p.id] }))} />;
        } },
        { key: "r", label: "Value rule", render: (p) => (
          <Select aria-label={`Value rule for ${p.label}`} disabled={d.excluded.includes(p.id)} value={d.valueRules[p.id] ?? 0} onChange={(e) => set((x) => ({ valueRules: { ...x.valueRules, [p.id]: Number(e.target.value) } }))} className="!w-40">
            {[-90, -50, -20, 0, 20, 50, 100].map((v) => <option key={v} value={v}>{v === 0 ? "No change" : `${v > 0 ? "+" : "−"}${Math.abs(v)}% bid`}</option>)}
          </Select>
        ) },
      ]} />
      <div className="mt-4"><Callout title="The trade-off">Fewer placements mean more competition for each one, so CPM rises. Remove a placement because of evidence, not because you don&rsquo;t use it yourself.</Callout></div>
    </Section>
  );
}

function CreativeStep({ d, sc, set }: StepProps) {
  const [open, setOpen] = useState(d.adSets[0]?.id ?? "");
  const a = d.adSets.find((x) => x.id === open) ?? d.adSets[0];
  if (!a) return <Empty title="Create an ad set first" action={<Button size="sm" onClick={() => set({ step: 3 })}>Go to Audiences</Button>}>Ads belong to an ad set.</Empty>;
  const setAds = (fn: (ads: MetaAd[]) => MetaAd[]) => set((x) => ({ adSets: x.adSets.map((y) => (y.id === a.id ? { ...y, ads: fn(y.ads) } : y)) }));
  const patch = (id: string, p: Partial<MetaAd>) => setAds((ads) => ads.map((y) => (y.id === id ? { ...y, ...p } : y)));
  const others = d.adSets.filter((x) => x.id !== a.id && !x.ads.length);
  return (
    <Section title="Create the ads" note="Give each ad a different reason to care. Three distinct angles teach you more than ten variations.">
      {d.adSets.length > 1 && <div className="mb-4"><Tabs label="Ad set" value={a.id} onChange={setOpen} items={d.adSets.map((x) => ({ id: x.id, label: `${x.name} (${x.ads.length})` }))} /></div>}
      <div className="space-y-5">
        {a.ads.map((ad) => {
          const { score, tips } = creativeScore(ad, a, sc);
          return (
            <div key={ad.id} className="grid gap-5 rounded-lg border border-line p-4 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
              <div className="space-y-3">
                <div className="flex items-end gap-2">
                  <div className="flex-1"><Field label="Ad name">{(p) => <Input {...p} value={ad.name} onChange={(e) => patch(ad.id, { name: e.target.value })} />}</Field></div>
                  <Button variant="ghost" aria-label={`Delete ${ad.name}`} onClick={() => setAds((ads) => ads.filter((y) => y.id !== ad.id))}><Trash2 size={16} /></Button>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label="Angle" hint={ANGLES[ad.angle].text}>{(p) => <Select {...p} value={ad.angle} onChange={(e) => patch(ad.id, { angle: e.target.value as Angle })}>{Object.entries(ANGLES).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}</Select>}</Field>
                  <Field label="Format">{(p) => <Select {...p} value={ad.format} onChange={(e) => patch(ad.id, { format: e.target.value as Format })}>{Object.entries(FORMATS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}</Select>}</Field>
                </div>
                <Field label="Primary text" hint={`${ad.primary.length} characters. Around 125 usually show before “See more”.`}>{(p) => <Textarea {...p} rows={3} value={ad.primary} onChange={(e) => patch(ad.id, { primary: e.target.value })} />}</Field>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label="Headline">{(p) => <Input {...p} value={ad.headline} onChange={(e) => patch(ad.id, { headline: e.target.value })} />}</Field>
                  <Field label="Button">{(p) => <Select {...p} value={ad.cta} onChange={(e) => patch(ad.id, { cta: e.target.value })}>{CTAS.map((c) => <option key={c}>{c}</option>)}</Select>}</Field>
                </div>
              </div>
              <div className="space-y-3">
                <div className="overflow-hidden rounded-lg border border-line">
                  <div className="px-3 py-2 text-sm"><strong>{sc.name}</strong><span className="block text-xs text-muted">Sponsored</span></div>
                  <p className="line-clamp-3 break-words px-3 pb-2 text-sm">{ad.primary || "Your primary text appears here."}</p>
                  <div className={`grid place-items-center bg-rail px-4 text-center text-sm text-rail-text ${FORMATS[ad.format].vertical ? "h-52" : "h-36"}`}>{FORMATS[ad.format].label}: {ANGLES[ad.angle].text.toLowerCase()}</div>
                  <div className="flex items-center justify-between gap-3 bg-sunken px-3 py-2"><strong className="min-w-0 truncate text-sm">{ad.headline || "Headline"}</strong><span className="shrink-0 rounded-md bg-surface px-2.5 py-1 text-xs font-semibold">{ad.cta}</span></div>
                </div>
                <div className="text-sm"><p className="flex items-center gap-2 font-semibold">Pre-launch check <Badge tone={score > 1.1 && !tips.length ? "good" : score > 0.85 ? "brand" : "warn"}>{score > 1.1 && !tips.length ? "Strong" : score > 0.85 ? "Reasonable" : "Weak"}</Badge></p>
                  <ul className="mt-1 list-disc pl-5 text-muted">{tips.map((t) => <li key={t}>{t}</li>)}{!tips.length && <li>No obvious problems. The results will tell you more.</li>}</ul></div>
              </div>
            </div>
          );
        })}
        {!a.ads.length && <Empty title={`No ads in “${a.name}”`}>Add at least one. Two or three with different angles is a good start.</Empty>}
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        <Button variant="secondary" disabled={a.ads.length >= 6} onClick={() => setAds((ads) => [...ads, { ...newAd(uid(), ads.length + 1), angle: (Object.keys(ANGLES) as Angle[])[ads.length % 6] }])}><Plus size={16} aria-hidden /> Add ad</Button>
        {a.ads.length > 0 && others.length > 0 && <Button variant="ghost" onClick={() => set((x) => ({ adSets: x.adSets.map((y) => (y.ads.length ? y : { ...y, ads: a.ads.map((z) => ({ ...z, id: uid() })) })) }))}><Copy size={16} aria-hidden /> Copy these ads to empty ad sets</Button>}
      </div>
    </Section>
  );
}

const per = (m: MetaMetrics) => ratio(m.spend, m.results);

function Results({ saved, sc, go, launch, blocked }: { saved: SavedMeta; sc: MetaScenario; go: (i: number) => void; launch: () => void; blocked: boolean }) {
  const [shown, setShown] = useState(saved.runs[0].period);
  const [latest, setLatest] = useState(saved.runs[0].period);
  const [tab, setTab] = useState<"adsets" | "ads" | "placements">("adsets");
  const [metric, setMetric] = useState<"results" | "frequency" | "ctr">("results");
  const [saving, setSaving] = useState(false);
  if (latest !== saved.runs[0].period) { setLatest(saved.runs[0].period); setShown(saved.runs[0].period); }
  const i = Math.max(0, saved.runs.findIndex((r) => r.period === shown));
  const run = saved.runs[i];
  const prev = saved.runs[i + 1]?.objective === run.objective ? saved.runs[i + 1] : undefined;
  const t = run.totals, p = prev?.totals;
  const conv = run.objective === "sales" || run.objective === "leads";
  const one = run.resultLabel.toLowerCase();
  const advice = i === 0 ? adviseMeta(saved.draft, run) : [];
  const cost = per(t);
  const cols = [
    { key: "s", label: "Spend", right: true, render: (r: MetaMetrics) => rm(r.spend) },
    { key: "i", label: "Impr.", right: true, render: (r: MetaMetrics) => num(r.impressions) },
    { key: "m", label: "CPM", right: true, render: (r: MetaMetrics) => { const v = ratio(r.spend, r.impressions); return rm(v === null ? null : v * 1000); } },
    { key: "c", label: "CTR", right: true, render: (r: MetaMetrics) => pct(ratio(r.clicks, r.impressions)) },
    { key: "r", label: run.resultLabel, right: true, render: (r: MetaMetrics) => num(r.results) },
    { key: "cp", label: "Cost each", right: true, render: (r: MetaMetrics) => rm(per(r)) },
  ];
  return (
    <div className="space-y-5">
      <SimulatedFrame>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold">{saved.name}, period {run.period}</h2>
          <div className="flex gap-2">
            {saved.runs.length > 1 && <Select aria-label="Period" value={run.period} onChange={(e) => setShown(Number(e.target.value))} className="!w-36">{saved.runs.map((r) => <option key={r.period} value={r.period}>Period {r.period}</option>)}</Select>}
            <Button size="sm" variant="secondary" onClick={() => setSaving(true)}>Save to portfolio</Button>
          </div>
        </div>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 lg:grid-cols-5">
          <Stat label="Spend" value={rm(t.spend)} sub={`${run.used.days} days`} />
          <Stat label="Reach" value={num(t.reach)} sub={`Frequency ${t.frequency.toFixed(1)}`} />
          <Stat label="Impressions" value={num(t.impressions)} sub={`CPM ${rm((ratio(t.spend, t.impressions) ?? 0) * 1000)}`} />
          <Stat label="Link clicks" value={num(t.clicks)} sub={`CPC ${rm(ratio(t.spend, t.clicks))}`} />
          <Stat label="CTR" value={pct(ratio(t.clicks, t.impressions))} sub={<Delta now={ratio(t.clicks, t.impressions)} before={p && ratio(p.clicks, p.impressions)} />} />
          {run.objective !== "traffic" && run.objective !== "awareness" && <Stat label={run.resultLabel} value={num(t.results)} sub={<Delta now={t.results} before={p?.results} />} />}
          {conv && <>
            <Stat label="Conversion rate" value={pct(ratio(t.results, t.clicks))} sub={<Delta now={ratio(t.results, t.clicks)} before={p && ratio(p.results, p.clicks)} />} />
            <Stat label="CPA" value={rm(cost)} sub={<Delta now={cost} before={prev && per(prev.totals)} lowerIsBetter />} />
            <Stat label="ROAS" value={mult(ratio(t.value, t.spend))} sub={`Break-even ${mult(1 / sc.margin)}`} />
            <Stat label="Analytics tool" value={num(run.analyticsResults)} sub={`${one} by last click`} />
          </>}
        </dl>
        <div className="mt-6">
          {!conv ? <Callout tone="warn" title={`You bought ${one}, not ${META_OBJECTIVES[sc.objective].result.toLowerCase()}`}>{sc.name} needs {META_OBJECTIVES[sc.objective].result.toLowerCase()} at about RM{sc.targetCpa} each. This campaign wasn&rsquo;t optimised for that, so none are reported.</Callout>
            : cost === null ? <Callout tone="bad" title="No results this period">Start with the creative angles and the audience fit.</Callout>
            : <Callout tone={cost <= sc.targetCpa ? "good" : "warn"} title={cost <= sc.targetCpa ? `On target: ${rm(cost)} against RM${sc.targetCpa}` : `Above target: ${rm(cost)} against RM${sc.targetCpa}`}>
                {run.qualified !== null ? `About ${run.qualified} of ${t.results} leads look qualified: ${rm(ratio(t.spend, run.qualified))} per qualified lead. ` : ""}Meta reports {t.results} {one}. A last-click tool would show about {run.analyticsResults}, because it doesn&rsquo;t credit views and engagement.
              </Callout>}
        </div>
      </SimulatedFrame>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <Panel title="Over time" action={<Tabs label="Metric" value={metric} onChange={setMetric} items={[...(conv ? [{ id: "results" as const, label: run.resultLabel }] : []), { id: "ctr" as const, label: "CTR" }, { id: "frequency" as const, label: "Frequency" }]} />}>
          {(() => {
            const m = !conv && metric === "results" ? "ctr" : metric;
            return <LineChart title={m === "results" ? `Simulated ${one} per day` : m === "ctr" ? "Simulated CTR per day" : "Simulated cumulative frequency"} labels={run.daily.map((_, j) => `Day ${j + 1}`)} series={[{ name: m === "results" ? run.resultLabel : m === "ctr" ? "CTR" : "Frequency", values: run.daily.map((x) => x[m]) }]} format={(v) => (m === "ctr" ? pct(v, 1) : m === "frequency" ? v.toFixed(1) : v % 1 ? v.toFixed(1) : num(v))} />;
          })()}
        </Panel>
        <Panel title="Spend by placement"><BarList rows={run.placements.map((x) => ({ label: x.label, value: x.spend, note: `${num(x.results)} ${one}` }))} format={rm} /></Panel>
      </div>

      <Panel title="Breakdown" action={<Tabs label="Breakdown" value={tab} onChange={setTab} items={[{ id: "adsets", label: "Ad sets" }, { id: "ads", label: "Ads" }, { id: "placements", label: "Placements" }]} />}>
        {tab === "adsets" && <Table caption="Simulated ad set results" rows={run.adSets} rowKey={(r) => r.id} columns={[
          { key: "n", label: "Ad set", render: (r) => <span className="block min-w-40 font-medium">{r.name}<span className="block text-[13px] font-normal text-muted">{num(r.size)} people</span></span> },
          { key: "st", label: "Delivery", render: (r) => <span className="block min-w-32"><Badge tone={r.status === "Active" ? "good" : "warn"}>{r.status}</Badge><span className="block text-[13px] text-muted">{num(r.eventsPerWeek)} events a week</span></span> },
          ...cols,
          { key: "f", label: "Freq.", right: true, render: (r) => r.frequency.toFixed(1) },
        ]} />}
        {tab === "ads" && <Table caption="Simulated ad results" rows={[...run.ads].sort((a, b) => b.spend - a.spend)} rowKey={(r) => r.id} columns={[{ key: "n", label: "Ad", render: (r) => <span className="block min-w-40 font-medium">{r.name}<span className="block text-[13px] font-normal text-muted">{ANGLES[r.angle].label}, {FORMATS[r.format].label.toLowerCase()}</span></span> }, ...cols]} />}
        {tab === "placements" && <Table caption="Simulated placement results" rows={run.placements} rowKey={(r) => r.id} columns={[{ key: "n", label: "Placement", render: (r) => r.label }, ...cols]} />}
      </Panel>

      {i === 0 && (
        <Panel title="Optimise" note="Change one or two things, then run another period. Unchanged ads carry some fatigue forward.">
          {advice.length ? <ul className="space-y-3">{advice.map((a) => (
            <li key={a.title} className="flex flex-wrap items-start justify-between gap-3 rounded-lg border border-line p-4">
              <div className="min-w-0 flex-[1_1_20rem]"><p className="font-bold">{a.title}</p><p className="text-sm text-muted">{a.detail}</p></div>
              <Button size="sm" variant="secondary" onClick={() => go(a.step)}>Open {META_STEPS[a.step]}</Button>
            </li>))}</ul> : <p className="text-sm">No clear problems. Test a new angle to stay ahead of fatigue.</p>}
          <div className="mt-5 flex flex-wrap gap-3">
            <Button disabled={blocked} onClick={launch}>Run the next {saved.draft.days} days</Button>
            <Button variant="secondary" onClick={() => go(6)}>Review the campaign</Button>
          </div>
        </Panel>
      )}
      {saved.runs.length > 1 && (
        <Panel title="Period history"><Table caption="Simulated results by period" rows={saved.runs} rowKey={(r) => String(r.period)} columns={[
          { key: "p", label: "Period", render: (r) => r.period },
          { key: "o", label: "Objective", render: (r) => META_OBJECTIVES[r.objective].label },
          { key: "s", label: "Spend", right: true, render: (r) => rm(r.totals.spend) },
          { key: "r", label: "Results", right: true, render: (r) => `${num(r.totals.results)} ${r.resultLabel.toLowerCase()}` },
          { key: "c", label: "Cost each", right: true, render: (r) => rm(per(r.totals)) },
          { key: "f", label: "Frequency", right: true, render: (r) => r.totals.frequency.toFixed(1) },
        ]} /></Panel>
      )}
      {saving && <Save saved={saved} run={run} sc={sc} onClose={() => setSaving(false)} />}
    </div>
  );
}

function Save({ saved, run, sc, onClose }: { saved: SavedMeta; run: MetaRun; sc: MetaScenario; onClose: () => void }) {
  const [reflection, setReflection] = useState("");
  const [done, setDone] = useState(false);
  const d = saved.draft;
  if (done) return <Dialog title="Saved to your portfolio" onClose={onClose}><p>It&rsquo;s labelled as a simulated exercise.</p><div className="mt-5"><ButtonLink href="/portfolio">Open my portfolio</ButtonLink></div></Dialog>;
  return (
    <Dialog title="Save this campaign" onClose={onClose}>
      <p className="mb-4 text-sm">It will be labelled <SimulatedBadge />, so nobody mistakes it for a real campaign.</p>
      <Field label="What did you learn?" hint="Name one decision, why you made it and what happened.">{(p) => <Textarea {...p} rows={5} value={reflection} onChange={(e) => setReflection(e.target.value)} />}</Field>
      <Button className="mt-4" onClick={() => {
        addPortfolio({
          title: `Meta Ads: ${sc.name}`, kind: "simulated", type: "Campaign plan", skills: ["meta-ads"], reflection: reflection.trim(),
          summary: `Planned and ran a simulated Meta campaign for ${sc.name} (${sc.sector}) over ${run.period} period${run.period > 1 ? "s" : ""}.`,
          details: [
            { label: "Objective", value: META_OBJECTIVES[run.objective].label },
            { label: "Budget", value: `RM${num(run.used.budget)} over ${run.used.days} days` },
            { label: "Audiences", value: d.adSets.map((a) => `${a.name}: ${AUDIENCES[a.type].label}, ${num(audienceSize(a, sc))} people`).join("\n") },
            { label: "Creative angles", value: d.adSets.flatMap((a) => a.ads.map((x) => `${ANGLES[x.angle].label}: ${x.primary}`)).join("\n") },
            { label: `Simulated results, period ${run.period}`, value: `${num(run.totals.reach)} reach, ${pct(ratio(run.totals.clicks, run.totals.impressions))} CTR, ${num(run.totals.results)} ${run.resultLabel.toLowerCase()}, ${rm(per(run.totals))} each` },
          ],
        });
        setDone(true);
      }}>Save to portfolio</Button>
    </Dialog>
  );
}
