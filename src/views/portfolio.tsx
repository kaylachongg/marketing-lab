"use client";

import { useState } from "react";
import { Download, Plus, Printer } from "lucide-react";
import { KindBadge, KINDS } from "@/components/evidence";
import { Ready } from "@/components/ready";
import { Button, ButtonLink, Callout, Choice, Dialog, Empty, Field, Input, PageHeader, Select, Tabs, Textarea } from "@/components/ui";
import { getSkill, SKILLS } from "@/content/skills";
import { day } from "@/lib/format";
import { download, portfolioMarkdown, safeLink } from "@/lib/portfolio";
import { addPortfolio, update } from "@/lib/store";
import type { AppState, EvidenceKind, PortfolioItem } from "@/lib/store/state";

const TYPES = ["Campaign", "Campaign plan", "SEO audit", "Dashboard or report", "Automation or journey", "Strategy document", "Completed mission", "Case study", "Other"];
type Filter = "all" | EvidenceKind;
type Editing = { item?: PortfolioItem; kind: EvidenceKind } | null;

export function PortfolioView() {
  return <Ready>{(s) => <Body s={s} />}</Ready>;
}

function Body({ s }: { s: AppState }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [edit, setEdit] = useState<Editing>(null);
  const [removing, setRemoving] = useState<PortfolioItem | null>(null);
  const count = (k: EvidenceKind) => s.portfolio.filter((p) => p.kind === k).length;
  const kinds = (["professional", "practice", "simulated"] as EvidenceKind[]).filter((k) => filter === "all" || filter === k);
  const add = () => setEdit({ kind: "professional" });
  return (
    <>
      <PageHeader title="My Portfolio" intro="Your campaigns, plans, audits and reports. Real professional work and simulated exercises are always labelled and kept in separate sections." actions={<>
        <Button onClick={add}><Plus size={16} aria-hidden /> Add work</Button>
        <Button variant="secondary" disabled={!s.portfolio.length} onClick={() => download("marketing-portfolio.md", portfolioMarkdown(s.profile.name, s.portfolio), "text/markdown")}><Download size={16} aria-hidden /> Export</Button>
        <Button variant="secondary" disabled={!s.portfolio.length} onClick={() => window.print()}><Printer size={16} aria-hidden /> Print</Button>
      </>} />
      <div className="no-print mb-6"><Tabs label="Filter by type of evidence" value={filter} onChange={setFilter} items={[{ id: "all", label: `All (${s.portfolio.length})` }, { id: "professional", label: `Professional (${count("professional")})` }, { id: "practice", label: `Practice (${count("practice")})` }, { id: "simulated", label: `Simulated (${count("simulated")})` }]} /></div>
      <div className="space-y-10">
        {kinds.map((k) => {
          const items = s.portfolio.filter((p) => p.kind === k);
          return (
            <section key={k} aria-labelledby={`h-${k}`}>
              <h2 id={`h-${k}`} className="text-xl font-bold">{KINDS[k].label}</h2>
              <p className="mb-4 text-sm text-muted">{KINDS[k].text}</p>
              {items.length ? <ul className="space-y-4">{items.map((i) => <Item key={i.id} i={i} onEdit={() => setEdit({ item: i, kind: i.kind })} onDelete={() => setRemoving(i)} />)}</ul>
                : k === "professional" ? <Empty title="Add your first real project" action={<Button onClick={add}>Add professional work</Button>}>Start with a lifecycle programme, migration or email campaign from your CRM career. Use only results you can verify and are allowed to share.</Empty>
                : k === "practice" ? <Empty title="No practice work yet" action={<ButtonLink href="/seo-lab/audit" variant="secondary">Start an SEO audit</ButtonLink>}>Finish an audit or report and choose “Save to portfolio”.</Empty>
                : <Empty title="No simulated work yet" action={<ButtonLink href="/missions" variant="secondary">Choose a mission</ButtonLink>}>Complete a mission or run a simulated campaign, then save it here.</Empty>}
            </section>
          );
        })}
      </div>
      {edit && <Editor {...edit} onClose={() => setEdit(null)} />}
      {removing && (
        <Dialog title="Delete this item?" onClose={() => setRemoving(null)}>
          <p>“{removing.title}” will be removed from your portfolio. This can&rsquo;t be undone.</p>
          <div className="mt-5 flex justify-end gap-2"><Button variant="secondary" onClick={() => setRemoving(null)}>Keep it</Button><Button variant="danger" onClick={() => { update((st) => ({ ...st, portfolio: st.portfolio.filter((p) => p.id !== removing.id) })); setRemoving(null); }}>Delete</Button></div>
        </Dialog>
      )}
    </>
  );
}

function Item({ i, onEdit, onDelete }: { i: PortfolioItem; onEdit: () => void; onDelete: () => void }) {
  return (
    <li className="overflow-hidden rounded-xl border border-line bg-surface">
      {i.kind === "simulated" && <div className="sim-hatch h-2" aria-hidden />}
      <article className="p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div><h3 className="text-lg font-bold">{i.title}</h3><p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted"><KindBadge kind={i.kind} /> {i.type}, {day(i.createdAt)}</p></div>
          <div className="no-print flex gap-1"><Button size="sm" variant="ghost" onClick={onEdit} aria-label={`Edit ${i.title}`}>Edit</Button><Button size="sm" variant="ghost" className="!text-bad hover:!bg-bad-soft" onClick={onDelete} aria-label={`Delete ${i.title}`}>Delete</Button></div>
        </div>
        {i.summary && <p className="mt-3 max-w-[72ch]">{i.summary}</p>}
        {i.details.length > 0 && <details className="mt-3"><summary className="text-sm font-semibold text-brand">Show the work</summary><dl className="mt-3 space-y-3 text-sm">{i.details.map((d, n) => <div key={n}><dt className="font-bold">{d.label}</dt><dd className="whitespace-pre-wrap break-words">{d.value}</dd></div>)}</dl></details>}
        {i.reflection && <p className="mt-3 max-w-[72ch] text-sm"><strong>Reflection: </strong>{i.reflection}</p>}
        <p className="mt-3 text-[13px] text-muted">{i.skills.map((k) => getSkill(k)?.name ?? k).join(", ")}</p>
        {i.link && safeLink(i.link) && <a href={i.link} target="_blank" rel="noreferrer" className="mt-2 inline-block break-all text-sm font-semibold text-brand hover:underline">{i.link}</a>}
      </article>
    </li>
  );
}

function Editor({ item, kind: initial, onClose }: { item?: PortfolioItem; kind: EvidenceKind; onClose: () => void }) {
  const [kind, setKind] = useState(initial);
  const [f, setF] = useState({ title: item?.title ?? "", type: item?.type ?? "Campaign", summary: item?.summary ?? "", reflection: item?.reflection ?? "", link: item?.link ?? "" });
  const [skills, setSkills] = useState(item?.skills ?? []);
  const [confirmed, setConfirmed] = useState(!!item);
  const [tried, setTried] = useState(false);
  // Work created inside a simulator or exercise keeps its label for good.
  const locked = !!item && item.kind !== "professional";
  const errors = { title: f.title.trim() ? "" : "Give the work a title.", summary: f.summary.trim() ? "" : "Describe what you did and the result.", link: !f.link.trim() || safeLink(f.link.trim()) ? "" : "Use a full address that starts with https://", confirmed: kind !== "professional" || confirmed ? "" : "Confirm that this was real work." };
  const err = (k: keyof typeof errors) => (tried && errors[k] ? errors[k] : undefined);
  const types = TYPES.includes(f.type) ? TYPES : [f.type, ...TYPES];
  const save = () => {
    setTried(true);
    if (Object.values(errors).some(Boolean)) return;
    const data = { ...f, title: f.title.trim(), summary: f.summary.trim(), reflection: f.reflection.trim(), link: f.link.trim() || undefined, kind, skills };
    if (item) update((s) => ({ ...s, portfolio: s.portfolio.map((p) => (p.id === item.id ? { ...p, ...data } : p)) }));
    else addPortfolio({ ...data, details: [] });
    onClose();
  };
  return (
    <Dialog title={item ? "Edit portfolio item" : "Add work to your portfolio"} onClose={onClose}>
      <form noValidate className="space-y-5" onSubmit={(e) => { e.preventDefault(); save(); }}>
        {locked ? <Callout tone={KINDS[kind].tone}>This was made in MarketingLab, so its “{KINDS[kind].label}” label can&rsquo;t be changed.</Callout> : !item && (
          <fieldset><legend className="mb-2 text-sm font-semibold">What kind of work is it?</legend><div className="grid gap-2">{(Object.keys(KINDS) as EvidenceKind[]).map((k) => <Choice key={k} type="radio" name="kind" checked={kind === k} onChange={() => setKind(k)} title={KINDS[k].label}>{KINDS[k].text}</Choice>)}</div></fieldset>
        )}
        <Field label="Title" error={err("title")}>{(p) => <Input {...p} value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} />}</Field>
        <Field label="Type">{(p) => <Select {...p} value={f.type} onChange={(e) => setF({ ...f, type: e.target.value })}>{types.map((t) => <option key={t}>{t}</option>)}</Select>}</Field>
        <Field label="What you did and what happened" error={err("summary")} hint="Situation, your part, the result and how it was measured.">{(p) => <Textarea {...p} rows={5} value={f.summary} onChange={(e) => setF({ ...f, summary: e.target.value })} />}</Field>
        <Field label="Reflection (optional)">{(p) => <Textarea {...p} rows={3} value={f.reflection} onChange={(e) => setF({ ...f, reflection: e.target.value })} />}</Field>
        <Field label="Link (optional)" error={err("link")}>{(p) => <Input {...p} type="url" placeholder="https://" value={f.link} onChange={(e) => setF({ ...f, link: e.target.value })} />}</Field>
        <fieldset><legend className="mb-2 text-sm font-semibold">Skills shown</legend><div className="flex flex-wrap gap-2">{SKILLS.map((k) => { const on = skills.includes(k.id); return <button key={k.id} type="button" aria-pressed={on} onClick={() => setSkills(on ? skills.filter((x) => x !== k.id) : [...skills, k.id])} className={`min-h-8 rounded-lg border px-2.5 text-[13px] font-medium ${on ? "border-brand bg-brand-soft text-brand-strong" : "border-line-strong hover:bg-sunken"}`}>{k.name}</button>; })}</div></fieldset>
        {kind === "professional" && !item && <div><Choice type="checkbox" name="real" checked={confirmed} onChange={() => setConfirmed(!confirmed)} title="This was real work for an employer or client">I can share it, and the results are accurate.</Choice>{err("confirmed") && <p role="alert" className="mt-1 text-[13px] font-medium text-bad">{err("confirmed")}</p>}</div>}
        <div className="flex justify-end gap-2"><Button variant="secondary" onClick={onClose}>Cancel</Button><Button type="submit">{item ? "Save changes" : "Add to portfolio"}</Button></div>
      </form>
    </Dialog>
  );
}
