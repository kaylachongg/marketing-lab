"use client";

import { useRef, useState } from "react";
import { Ready } from "@/components/ready";
import { Button, Callout, Dialog, Field, Input, PageHeader, Panel, type Tone } from "@/components/ui";
import { download } from "@/lib/portfolio";
import { storageLabel, update } from "@/lib/store";
import { hasSamples, seedState, withoutSamples } from "@/lib/store/seed";
import { parseState, type AppState } from "@/lib/store/state";

export function SettingsView() {
  return (
    <>
      <PageHeader title="Settings & data" intro="Your profile, backups and reset options." />
      <Ready>{(s) => <Body s={s} />}</Ready>
    </>
  );
}

function Body({ s }: { s: AppState }) {
  const file = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState<{ tone: Tone; text: string } | null>(null);
  const [pending, setPending] = useState<AppState | null>(null);
  const [resetting, setResetting] = useState(false);
  const read = async (f: File) => {
    let next: AppState | null = null;
    try { next = parseState(JSON.parse(await f.text())); } catch { next = null; }
    if (next) { setPending(next); setMsg(null); } else setMsg({ tone: "bad", text: "That file isn't a MarketingLab backup. Nothing was changed." });
  };
  return (
    <div className="max-w-3xl space-y-5">
      {msg && <div role="status"><Callout tone={msg.tone}>{msg.text}</Callout></div>}
      <Panel title="Profile"><Field label="Name shown on your dashboard and portfolio">{(p) => <Input {...p} className="max-w-sm" maxLength={60} value={s.profile.name} onChange={(e) => update((st) => ({ ...st, profile: { ...st.profile, name: e.target.value } }))} />}</Field></Panel>
      <Panel title="Backup" note={`Your data is stored in: ${storageLabel().toLowerCase()}. It doesn't sync to other devices, and clearing browser data deletes it, so export a copy now and then.`}>
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => { download(`marketinglab-backup-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(s, null, 2), "application/json"); setMsg({ tone: "good", text: "Backup downloaded." }); }}>Export backup</Button>
          <Button variant="secondary" onClick={() => file.current?.click()}>Restore from a backup</Button>
          <input ref={file} type="file" accept="application/json,.json" aria-label="Backup file" className="sr-only" tabIndex={-1} onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ""; if (f) void read(f); }} />
        </div>
      </Panel>
      <Panel title="Sample data" note="The first visit includes example lessons, goals and achievements. Clearing them keeps your own work and your skill ratings."><Button variant="secondary" disabled={!hasSamples(s)} onClick={() => { update(withoutSamples); setMsg({ tone: "good", text: "Sample data cleared." }); }}>{hasSamples(s) ? "Clear sample data" : "No sample data left"}</Button></Panel>
      <Panel title="Start again" note="Deletes your progress, ratings, missions and portfolio, then restores the first-visit workspace."><Button variant="danger" onClick={() => setResetting(true)}>Reset everything</Button></Panel>
      {pending && (
        <Dialog title="Replace your current data?" onClose={() => setPending(null)}>
          <p>The backup has {Object.values(pending.lessons).filter((l) => l.completedAt).length} completed lessons and {pending.portfolio.length} portfolio items. It will replace everything you have here now.</p>
          <div className="mt-5 flex justify-end gap-2"><Button variant="secondary" onClick={() => setPending(null)}>Cancel</Button><Button onClick={() => { update(() => pending); setPending(null); setMsg({ tone: "good", text: "Backup restored." }); }}>Restore backup</Button></div>
        </Dialog>
      )}
      {resetting && (
        <Dialog title="Reset everything?" onClose={() => setResetting(false)}>
          <p>This deletes {s.portfolio.length} portfolio items and all progress. It can&rsquo;t be undone unless you have a backup.</p>
          <div className="mt-5 flex justify-end gap-2"><Button variant="secondary" onClick={() => setResetting(false)}>Cancel</Button><Button variant="danger" onClick={() => { update(() => seedState()); setResetting(false); setMsg({ tone: "good", text: "Your workspace has been reset." }); }}>Delete and reset</Button></div>
        </Dialog>
      )}
    </div>
  );
}
