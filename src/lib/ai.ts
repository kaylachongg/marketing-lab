import { REVIEW_DRAFT } from "@/content/ai-lab";

export interface Brief { task: string; audience: string; goal: string; facts: string; voice: string; avoid: string; format: string }
export const EMPTY_BRIEF: Brief = { task: "", audience: "", goal: "", facts: "", voice: "", avoid: "", format: "" };
export const EXAMPLE_BRIEF: Brief = {
  task: "Write three versions of a win-back email",
  audience: "Subscribers who cancelled a coffee subscription in the last 90 days because they had too much coffee at home",
  goal: "Get them to restart on a flexible plan",
  facts: "Delivery every two months is now available\nA 150 g bag costs RM35\nThere's no discount",
  voice: "Warm, short and plain. Example: “You told us the bags were piling up. Fair enough.”",
  avoid: "Discounts, health claims, invented numbers, urgency that isn't real",
  format: "A table with subject line, preview text, body under 80 words and button text",
};

export function buildPrompt(b: Brief): string {
  const part = (h: string, v: string) => (v.trim() ? `${h}\n${v.trim()}` : "");
  return [
    part("TASK", b.task), part("AUDIENCE", b.audience), part("GOAL", b.goal),
    b.facts.trim() && `FACTS YOU MAY USE\n${b.facts.trim().split("\n").filter((l) => l.trim()).map((l) => `- ${l.replace(/^[-•]\s*/, "").trim()}`).join("\n")}`,
    part("VOICE", b.voice), part("AVOID", b.avoid), part("FORMAT", b.format),
    "RULES\n- Use only the facts above. If something is missing, write [NEEDS INPUT] and don't guess.\n- Before you write, list any questions that would change your answer.\n- After you write, list every factual claim so I can check it.",
  ].filter(Boolean).join("\n\n");
}

/** Share of the draft's lines judged correctly: problems flagged, sound lines left alone. */
export const scoreReview = (flagged: string[]) => REVIEW_DRAFT.parts.filter((p) => p.issue === flagged.includes(p.id)).length / REVIEW_DRAFT.parts.length;
