"use client";

import { Check, ExternalLink, Lightbulb, Plus } from "lucide-react";
import type { ReactNode } from "react";
import { Badge, Button, cx } from "@/components/ui";
import { GOOGLE_GUIDES, HEADLINE_PATTERNS, SOURCES, type HeadlineJob, type Source } from "@/content/google-guide";
import { num, pct, rm } from "@/lib/format";
import { filled, LIMITS, STRATEGIES, type AdGroup, type GoogleDraft, type GoogleRun } from "@/lib/sim/google";
import type { GoogleScenario } from "@/lib/sim/google-data";
import { addLines, addNegatives, addTheme, adIdeas, applyAdIdeas, bidIdea, budgetIdeas, canAdd, clickMaths, groupCpc, hasNegative, settingIdeas, settingsPatch, suggestedKeywords, themeAdded, themeOf } from "@/lib/sim/google-guide";

type Patch = Partial<GoogleDraft> | ((d: GoogleDraft) => Partial<GoogleDraft>);
interface GuideProps {
  d: GoogleDraft;
  sc: GoogleScenario;
  set: (p: Patch) => void;
}

function Guide({ title, intro, sources, research, researchTitle = "Where to research this for a real campaign", children }: { title: string; intro: ReactNode; sources?: Source[]; research?: ReactNode; researchTitle?: string; children?: ReactNode }) {
  return (
    <aside aria-label="Beginner guide" className="my-5 rounded-lg border border-brand/30 bg-brand-soft/40 p-4 text-sm">
      <h3 className="flex items-center gap-2 text-base font-bold text-brand-strong"><Lightbulb size={17} aria-hidden /> {title}</h3>
      <div className="mt-1.5 max-w-[68ch] space-y-2">{intro}</div>
      {children && <div className="mt-4">{children}</div>}
      {(sources || research) && (
        <div className="mt-4 border-t border-brand/20 pt-3">
          <h4 className="font-bold">{researchTitle}</h4>
          <ul className="mt-1.5 max-w-[72ch] list-disc space-y-1 pl-5">
            {research}
            {sources?.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noreferrer" className="font-semibold text-brand underline-offset-2 hover:underline">{s.label}<ExternalLink size={12} className="ml-1 inline" aria-label="(opens in a new tab)" /></a>. {s.use}
              </li>
            ))}
          </ul>
        </div>
      )}
    </aside>
  );
}

const Card = ({ children, className }: { children: ReactNode; className?: string }) => <div className={cx("rounded-lg border border-line bg-surface p-3", className)}>{children}</div>;
const Done = ({ children = "Added" }: { children?: ReactNode }) => <Badge tone="good"><Check size={12} aria-hidden /> {children}</Badge>;

export function ScenarioGuide({ sc }: { sc: GoogleScenario }) {
  const most = sc.value * sc.margin;
  const unit = sc.conversion.toLowerCase();
  return (
    <Guide
      title="What these numbers mean"
      intro={<>
        <p>Every later choice comes from one question: how much can you pay for one {unit}?</p>
        <ul className="list-disc space-y-1 pl-5">
          <li><strong>Most you could pay:</strong> RM{sc.value} value × {pct(sc.margin, 0)} margin = RM{num(most)}. Above that, you lose money.</li>
          <li><strong>What you aim to pay:</strong> RM{sc.targetCpa}, the target CPA (cost per acquisition). The gap between the two is your profit.</li>
          <li><strong>What to advertise:</strong> {sc.themes.map((t) => t.label.toLowerCase()).join(", ")}. Each is a different need, so each gets its own keywords, ad and page.</li>
        </ul>
      </>}
      research={<>
        <li><strong>Your CRM:</strong> average order value, repeat purchases and the share of leads that become customers.</li>
        <li><strong>Finance or the owner:</strong> gross margin.</li>
        <li><strong>Sales and support:</strong> the exact words customers use when they describe the problem.</li>
      </>}
    />
  );
}

export function BudgetGuide({ d, sc, set }: GuideProps) {
  const unit = sc.conversion.toLowerCase();
  return (
    <Guide
      title="How much should you spend?"
      intro={<>
        <p>Work backwards from results: <strong>number of {unit}s you want × target CPA = budget</strong>. With fewer than about 15 in a month, you can&rsquo;t tell a good campaign from a lucky one.</p>
        <p>For the objective, choose <strong>{sc.conversion === "Purchase" ? "Sales" : "Leads"}</strong>, because a {unit} is what makes this business money.</p>
      </>}
      sources={SOURCES.budget}
      research={<li><strong>Your own limit:</strong> for a first real campaign, pick an amount you could lose completely while you learn. These budgets suit this practice market, not every business.</li>}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {budgetIdeas(sc).map((b) => (
          <Card key={b.id} className="flex flex-col">
            <p className="font-bold">{b.label}: RM{num(b.budget)} a month</p>
            <p className="mb-3 mt-0.5 flex-1 text-muted">{b.why}</p>
            <div>{d.budget === b.budget ? <Done>Your budget</Done> : <Button size="sm" variant="secondary" onClick={() => set({ budget: b.budget })}>Use RM{num(b.budget)}</Button>}</div>
          </Card>
        ))}
      </div>
    </Guide>
  );
}

export function KeywordGuide({ d, sc, set }: GuideProps) {
  const guide = GOOGLE_GUIDES[sc.id];
  const left = sc.themes.filter((t) => !themeAdded(d.groups, sc, t.id));
  return (
    <Guide
      title="Which keywords should you choose?"
      intro={<>
        <p>A keyword is a search you want to appear for. Pick searches from people who are <strong>ready to act</strong>, not people who are only learning.</p>
        <ul className="list-disc space-y-1 pl-5">
          <li><strong>Good signs:</strong> the product or service name, plus words like price, best, near me, a city, or who it&rsquo;s for.</li>
          <li><strong>Leave out:</strong> “how to” and “what is” questions, other brands, jobs, courses and anything free.</li>
          <li><strong>How many:</strong> 3 to 7 closely related keywords in each ad group is plenty to start.</li>
          <li><strong>Match type:</strong> start with phrase. Add exact later for searches that have proved themselves, and leave broad until your tracking has plenty of conversions.</li>
        </ul>
      </>}
      sources={SOURCES.keywords}
      research={<li><strong>Google itself:</strong> type your product and read the autocomplete ideas and related searches. Try it in Bahasa Malaysia too.</li>}
    >
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <h4 className="font-bold">Suggested ad groups for {sc.name}</h4>
        {left.length > 1 && <Button size="sm" onClick={() => set((x) => ({ groups: left.reduce((g, t) => addTheme(g, sc, t.id), x.groups) }))}><Plus size={14} aria-hidden /> Add all {left.length}</Button>}
      </div>
      <div className="grid gap-3 md:grid-cols-2 2xl:grid-cols-3">
        {sc.themes.map((t) => (
          <Card key={t.id} className="flex flex-col">
            <p className="font-bold">{t.label}</p>
            <p className="text-muted">{guide.themes[t.id].why}</p>
            <ul className="mb-3 mt-2 flex-1 list-disc pl-5">{suggestedKeywords(sc, t.id).map((k) => <li key={k.text}>{k.text}</li>)}</ul>
            <div>{themeAdded(d.groups, sc, t.id) ? <Done /> : <Button size="sm" variant="secondary" aria-label={`Add the ${t.label} ad group`} onClick={() => set((x) => ({ groups: addTheme(x.groups, sc, t.id) }))}><Plus size={14} aria-hidden /> Add this ad group</Button>}</div>
          </Card>
        ))}
      </div>
    </Guide>
  );
}

export function NegativeGuide({ d, sc, set }: GuideProps) {
  const { negatives } = GOOGLE_GUIDES[sc.id];
  const left = negatives.flatMap((n) => n.words).filter((w) => !hasNegative(d.negatives, w));
  return (
    <Guide
      title="What should you block?"
      intro={<>
        <p>A negative keyword stops your ad from showing when a search contains that word. Think about who else uses your words but would never buy: job seekers, students, bargain hunters, and people who want a different product.</p>
        <p>Use broad match for single words. Before you block a word, check that no real customer would use it. If you offer a free trial, for example, blocking “free” also blocks people looking for it.</p>
      </>}
      sources={SOURCES.negatives}
      research={<li><strong>Google your own keywords:</strong> any result that has nothing to do with your business points to a word worth blocking.</li>}
    >
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <h4 className="font-bold">Suggested negatives for {sc.name}</h4>
        {left.length > 1 && <Button size="sm" onClick={() => set((x) => ({ negatives: addNegatives(x.negatives, left) }))}><Plus size={14} aria-hidden /> Add all {left.length}</Button>}
      </div>
      <ul className="divide-y divide-line rounded-lg border border-line bg-surface px-3">
        {negatives.map((n) => (
          <li key={n.why} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-2.5">
            <span className="flex flex-wrap gap-1.5">
              {n.words.map((w) => hasNegative(d.negatives, w) ? <Done key={w}>{w}</Done> : (
                <button key={w} type="button" aria-label={`Block ${w}`} onClick={() => set((x) => ({ negatives: addNegatives(x.negatives, [w]) }))} className="inline-flex min-h-7 items-center gap-1 rounded-md border border-line-strong px-2 text-[13px] font-semibold hover:bg-sunken"><Plus size={12} aria-hidden /> {w}</button>
              ))}
            </span>
            <span className="text-muted">{n.why}</span>
          </li>
        ))}
      </ul>
    </Guide>
  );
}

const JOBS = Object.keys(HEADLINE_PATTERNS) as HeadlineJob[];

export function AdsGuide({ g, sc, patch }: { g: AdGroup; sc: GoogleScenario; patch: (p: Partial<AdGroup>) => void }) {
  const theme = themeOf(g, sc);
  const ideas = adIdeas(sc, theme);
  const page = theme ? sc.pages.find((p) => p.theme === theme) : undefined;
  const has = (list: string[], text: string) => list.some((x) => x.trim().toLowerCase() === text.toLowerCase());
  const next = applyAdIdeas(g, sc);
  const changes = filled(next.headlines).length > filled(g.headlines).length || filled(next.descriptions).length > filled(g.descriptions).length;
  const line = (key: "headlines" | "descriptions", text: string, limit: number) => (
    <li key={text} className="flex items-start justify-between gap-2 py-1">
      <span>{text}</span>
      {has(g[key], text) ? <Done /> : <Button size="sm" variant="ghost" className="shrink-0" disabled={!canAdd(g[key], limit)} aria-label={`Use “${text}”`} onClick={() => patch({ [key]: addLines(g[key], [text], limit) })}><Plus size={14} aria-hidden /> Use</Button>}
    </li>
  );
  return (
    <Guide
      title="What should you write?"
      intro={<>
        <p>Google mixes your headlines and shows up to three at a time, so give each one a different job. Aim for 8 to 10 headlines (30 characters each) and 4 descriptions (90 characters each).</p>
        <p>Be specific. “Best Service” could be anyone. “Rated 4.8 by 900 Customers” is a reason to click. In a real ad, only use claims and prices you can prove. The ones below are made up for practice.</p>
      </>}
      sources={SOURCES.ads}
      research={<>
        <li><strong>The search results:</strong> search your main keyword and note what every ad says. Then say something they don&rsquo;t.</li>
        <li><strong>Your reviews and best emails:</strong> customers&rsquo; own words and subject lines that worked make strong headlines.</li>
      </>}
    >
      {page && (
        <p className="mb-4 flex flex-wrap items-center gap-2">
          <span><strong>Landing page:</strong> use {page.label}, because it answers these searches directly.</span>
          {g.pageId === page.id ? <Done>Selected</Done> : <Button size="sm" variant="secondary" onClick={() => patch({ pageId: page.id })}>Use {page.label}</Button>}
        </p>
      )}
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <h4 className="font-bold">Example lines for “{g.name}”</h4>
        {changes && <Button size="sm" onClick={() => patch({ headlines: next.headlines, descriptions: next.descriptions })}><Plus size={14} aria-hidden /> Fill in the examples</Button>}
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {JOBS.map((job) => {
          const list = ideas.headlines.filter((h) => h.job === job);
          return list.length ? (
            <Card key={job}>
              <p className="font-bold">{job}</p>
              <p className="text-[13px] text-muted">{HEADLINE_PATTERNS[job]}</p>
              <ul className="mt-1.5">{list.map((h) => line("headlines", h.text, LIMITS.headlines))}</ul>
            </Card>
          ) : null;
        })}
        <Card className="md:col-span-2">
          <p className="font-bold">Descriptions</p>
          <p className="text-[13px] text-muted">[What it is and who it&rsquo;s for]. [Why it&rsquo;s easy or safe to take the next step].</p>
          <ul className="mt-1.5">{ideas.descriptions.map((x) => line("descriptions", x, LIMITS.descriptions))}</ul>
        </Card>
      </div>
    </Guide>
  );
}

export function BidGuide({ d, sc, set, last }: GuideProps & { last?: GoogleRun }) {
  const idea = bidIdea(sc, last);
  const m = clickMaths(sc);
  const using = Object.entries(idea.patch).every(([k, v]) => d[k as keyof GoogleDraft] === v);
  const cpcs = d.groups.map((g) => ({ g, cpc: groupCpc(g, sc) })).filter((x) => x.cpc !== null);
  return (
    <Guide
      title="How should you bid?"
      intro={<>
        <p>A bid is how much you&rsquo;ll pay for a click. Most beginners should let Google set it for each search and only tell it the goal.</p>
        <ol className="list-decimal space-y-1 pl-5">
          <li><strong>First month:</strong> {STRATEGIES[sc.conversion === "Purchase" ? "max_value" : "max_conversions"].label}, with no target.</li>
          <li><strong>After about 15 to 30 conversions in a month:</strong> {STRATEGIES[sc.conversion === "Purchase" ? "target_roas" : "target_cpa"].label}, set close to what you actually achieved.</li>
          <li><strong>Then:</strong> tighten the target by 10 to 20% at a time. A big jump stops your ads from showing.</li>
        </ol>
        <p><strong>What a click is worth here:</strong> about {pct(m.rate, 1)} of good clicks become a {sc.conversion.toLowerCase()}, so RM{sc.targetCpa} × {pct(m.rate, 1)} = about {rm(m.affordable)} a click. The typical price is {rm(m.typical)}, {m.typical > m.affordable ? "so you need relevant ads and pages to bring your price down." : "so there is room to make this work."}</p>
      </>}
      sources={SOURCES.bidding}
      research={<li><strong>Keyword Planner:</strong> the “top of page bid” range shows what others pay for each keyword. Compare it with what a click is worth to you.</li>}
    >
      <Card>
        <p className="font-bold">Suggested now: {STRATEGIES[idea.strategy].label} {idea.target}</p>
        <p className="mb-3 mt-0.5 text-muted">{idea.why}</p>
        {using ? <Done>In use</Done> : <Button size="sm" onClick={() => set(idea.patch)}>Use this{!d.tracking && " and turn on tracking"}</Button>}
      </Card>
      {d.strategy === "manual_cpc" && cpcs.length > 0 && (
        <Card className="mt-3">
          <p className="font-bold">If you stay with Manual CPC, start near the typical click price</p>
          <ul className="mb-3 mt-1 list-disc pl-5">{cpcs.map(({ g, cpc }) => <li key={g.id}>{g.name}: {rm(cpc)}</li>)}</ul>
          <Button size="sm" variant="secondary" onClick={() => set((x) => ({ groups: x.groups.map((g) => ({ ...g, maxCpc: groupCpc(g, sc) ?? g.maxCpc })) }))}>Use these bids</Button>
        </Card>
      )}
    </Guide>
  );
}

export function SettingsGuide({ d, sc, set }: GuideProps) {
  const ideas = settingIdeas(sc);
  const ready = ideas.every((x) => d[x.key] === x.value);
  return (
    <Guide title="Which settings should you choose?" intro={<p>The defaults spread your budget widely. For a first campaign, keep it narrow so the results are easy to read.</p>} sources={SOURCES.settings}>
      <ul className="mb-3 divide-y divide-line rounded-lg border border-line bg-surface px-3">
        {ideas.map((x) => (
          <li key={x.key} className="flex items-start justify-between gap-3 py-2.5">
            <span><strong>{x.label}.</strong> <span className="text-muted">{x.why}</span></span>
            {d[x.key] === x.value ? <Done>Set</Done> : <Badge tone="warn">Change</Badge>}
          </li>
        ))}
      </ul>
      {!ready && <Button size="sm" onClick={() => set(settingsPatch(sc))}>Use all of these settings</Button>}
    </Guide>
  );
}

export function ReviewGuide({ sc }: { sc: GoogleScenario }) {
  const unit = sc.conversion.toLowerCase();
  return (
    <Guide
      title="Before and after you launch"
      intro={<>
        <p>Fix anything marked “Fix before launch”, and read each “Consider” note. Launching here is free, so a poor first result is a good way to learn.</p>
        <p><strong>In the results, look in this order:</strong></p>
        <ol className="list-decimal space-y-1 pl-5">
          <li><strong>Search terms:</strong> are these people you want? If not, add negatives.</li>
          <li><strong>CPA:</strong> is each {unit} near or below RM{sc.targetCpa}?</li>
          <li><strong>Ad groups:</strong> which one brings the cheapest {unit}s?</li>
          <li><strong>Then change one thing</strong> and run the next 30 days, so you know what made the difference.</li>
        </ol>
      </>}
      researchTitle="What to do after launching a real campaign"
      research={<>
        <li><strong>Day 1:</strong> submit a test {unit} yourself and check that it is recorded.</li>
        <li><strong>Week 1:</strong> check search terms every day or two and add negatives. Leave the bidding alone.</li>
        <li><strong>Weeks 2 to 4:</strong> improve weak ads, then judge the campaign on a full month.</li>
      </>}
    />
  );
}
