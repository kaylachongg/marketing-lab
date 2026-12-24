"use client";

import { LessonRow } from "@/components/learning";
import { Ready } from "@/components/ready";
import { ButtonLink, PageHeader, Panel, SimulatedBadge, Stat } from "@/components/ui";
import { getAcademy } from "@/content/academies";
import { num, ratio, rm } from "@/lib/format";
import { getGoogleScenario } from "@/lib/sim/google-data";
import { getMetaScenario } from "@/lib/sim/meta";

export function AdsLabView() {
  const paths = getAcademy("performance-advertising")!.paths;
  return (
    <>
      <PageHeader title="Paid Advertising Lab" intro="Practise with budgets in ringgit and results that respond to your decisions. No ad account is connected and no money is spent." actions={<SimulatedBadge />} />
      <Ready>
        {(s) => {
          const g = s.google, m = s.meta;
          const gr = g?.runs[0]?.totals, mr = m?.runs[0]?.totals;
          return (
            <div className="space-y-5">
              <div className="grid gap-5 lg:grid-cols-2">
                <Panel title="Google Ads Search simulator" note="Keywords, match types, negatives, responsive search ads and bidding.">
                  {g ? (
                    <dl className="mb-4 grid grid-cols-3 gap-4">
                      <Stat label="Current business" value={getGoogleScenario(g.draft.scenarioId).name} />
                      <Stat label="Periods run" value={g.runs.length} />
                      <Stat label="Latest CPA" value={gr ? rm(ratio(gr.cost, gr.conversions)) : "–"} />
                    </dl>
                  ) : <p className="mb-4 text-sm">Choose from accounting software, aircon servicing, furniture or tuition. Build the campaign in eight steps, launch it, then improve it each period.</p>}
                  <ButtonLink href="/ads-lab/google">{g ? "Continue campaign" : "Start a search campaign"}</ButtonLink>
                </Panel>
                <Panel title="Meta Ads simulator" note="Objectives, audiences, placements, creative angles and fatigue.">
                  {m ? (
                    <dl className="mb-4 grid grid-cols-3 gap-4">
                      <Stat label="Current business" value={getMetaScenario(m.draft.scenarioId).name} />
                      <Stat label="Periods run" value={m.runs.length} />
                      <Stat label="Latest results" value={mr ? num(mr.results) : "–"} />
                    </dl>
                  ) : <p className="mb-4 text-sm">Choose from skincare, property or activewear. See what happens when an audience is too small or a budget is split too thinly.</p>}
                  <ButtonLink href="/ads-lab/meta">{m ? "Continue campaign" : "Start a Meta campaign"}</ButtonLink>
                </Panel>
              </div>
              <Panel title="A good way to use the simulators">
                <ol className="grid list-decimal gap-x-10 gap-y-2 pl-5 marker:font-bold marker:text-brand md:grid-cols-2">
                  <li>Launch a first version quickly, even with mistakes.</li>
                  <li>Read the search terms or ad breakdown before the suggestions.</li>
                  <li>Change one or two things and predict the effect.</li>
                  <li>Run the next period and compare it with your prediction.</li>
                  <li>Save the campaign with a short reflection.</li>
                  <li>Rate your execution and analysis in My Skills.</li>
                </ol>
              </Panel>
              <div className="grid gap-5 lg:grid-cols-2">
                {paths.map((p) => <Panel key={p.id} title={`${p.title} lessons`}><div className="-mx-2">{p.lessons.map((id) => <LessonRow key={id} id={id} s={s} />)}</div></Panel>)}
              </div>
            </div>
          );
        }}
      </Ready>
    </>
  );
}
