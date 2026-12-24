import { KINDS } from "@/components/evidence";
import { getSkill } from "@/content/skills";
import { day } from "@/lib/format";
import type { EvidenceKind, PortfolioItem } from "@/lib/store/state";

/** Markdown export. Every item carries its evidence label, and the kinds never share a section. */
export function portfolioMarkdown(name: string, items: PortfolioItem[]): string {
  const out = [`# ${name}'s marketing portfolio`];
  for (const kind of ["professional", "practice", "simulated"] as EvidenceKind[]) {
    const own = items.filter((i) => i.kind === kind);
    if (!own.length) continue;
    out.push(`## ${KINDS[kind].label}`, `_${KINDS[kind].text}_`);
    for (const i of own) {
      out.push(`### ${i.title}`, `**${KINDS[kind].label}** | ${i.type} | ${day(i.createdAt)}`);
      if (i.summary) out.push(i.summary);
      for (const d of i.details) if (d.value) out.push(`**${d.label}**\n\n${d.value}`);
      if (i.reflection) out.push(`**Reflection**\n\n${i.reflection}`);
      if (i.skills.length) out.push(`Skills: ${i.skills.map((k) => getSkill(k)?.name ?? k).join(", ")}`);
      if (i.link) out.push(`Link: ${i.link}`);
    }
  }
  return out.join("\n\n") + "\n";
}

export const safeLink = (v: string) => /^https?:\/\/[^\s]+\.[^\s]+/i.test(v);

export function download(name: string, text: string, type: string) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
