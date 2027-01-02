import type { ReactNode } from "react";
import { slug } from "@/lib/format";

/** Inline marks used in lesson text: **bold** and {{code}}. */
export function inline(text: string): ReactNode[] {
  return text.split(/(\*\*.+?\*\*|\{\{.+?\}\}(?!\}))/g).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={i}>{inline(part.slice(2, -2))}</strong>;
    if (part.startsWith("{{")) return <code key={i} className="rounded bg-sunken px-1.5 py-0.5 font-mono text-[0.88em]">{part.slice(2, -2)}</code>;
    return part;
  });
}

const cells = (line: string) => line.replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
const isCode = (l: string) => /^\{\{.*\}\}$/.test(l);

/** A deliberately small renderer for lesson bodies: headings, lists, tables, callouts and code blocks. */
export function LessonBody({ text }: { text: string }) {
  const lines = text.split("\n").map((l) => l.trim());
  const out: ReactNode[] = [];
  const take = (test: (l: string) => boolean, from: number) => {
    let i = from;
    while (i < lines.length && test(lines[i])) i++;
    return lines.slice(from, i);
  };
  for (let i = 0; i < lines.length; ) {
    const l = lines[i];
    if (!l) i++;
    else if (l.startsWith("## ")) {
      out.push(<h2 key={i} id={slug(l.slice(3))} className="mt-9 mb-3 text-[22px] font-bold first:mt-0">{l.slice(3)}</h2>);
      i++;
    } else if (l.startsWith("- ")) {
      const g = take((x) => x.startsWith("- "), i);
      out.push(<ul key={i} className="my-3 list-disc space-y-1.5 pl-5 marker:text-brand">{g.map((x, j) => <li key={j}>{inline(x.slice(2))}</li>)}</ul>);
      i += g.length;
    } else if (l.startsWith("|")) {
      const [head, ...rows] = take((x) => x.startsWith("|"), i).map(cells);
      out.push(
        <div key={i} className="my-4 overflow-x-auto" tabIndex={0} role="region" aria-label={`Table: ${head.filter(Boolean).join(", ")}`}>
          <table className="w-full border-collapse text-[15px]">
            <thead>
              <tr className="border-b-2 border-line-strong text-left">{head.map((c, j) => <th key={j} scope="col" className="px-3 py-2 text-sm font-bold first:pl-0">{c}</th>)}</tr>
            </thead>
            <tbody>
              {rows.map((r, j) => (
                <tr key={j} className="border-b border-line">{r.map((c, k) => <td key={k} className={`min-w-28 px-3 py-2 align-top first:pl-0 ${k === 0 ? "font-medium" : ""}`}>{inline(c)}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      i += rows.length + 1;
    } else if (l.startsWith("> ")) {
      out.push(<div key={i} className="my-5 rounded-lg bg-brand-soft px-4 py-3">{inline(l.slice(2))}</div>);
      i++;
    } else if (isCode(l)) {
      const g = take(isCode, i);
      out.push(<pre key={i} tabIndex={0} className="my-4 overflow-x-auto rounded-lg bg-rail p-4 font-mono text-[13px] leading-relaxed text-white">{g.map((x) => x.slice(2, -2)).join("\n")}</pre>);
      i += g.length;
    } else {
      out.push(<p key={i} className="my-3">{inline(l)}</p>);
      i++;
    }
  }
  return <div className="text-[16.5px] leading-[1.7]">{out}</div>;
}
