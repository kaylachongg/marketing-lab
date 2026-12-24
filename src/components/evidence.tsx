import { Badge, type Tone } from "@/components/ui";
import type { EvidenceKind } from "@/lib/store/state";

export const KINDS: Record<EvidenceKind, { label: string; tone: Tone; text: string }> = {
  professional: { label: "Professional experience", tone: "pro", text: "Real work for an employer or client, entered by you." },
  practice: { label: "Practice work", tone: "brand", text: "Your own analysis or document, made with sample data." },
  simulated: { label: "Simulated exercise", tone: "sim", text: "Made in a simulator or mission. No real business, spend or customers." },
};
export const KindBadge = ({ kind }: { kind: EvidenceKind }) => <Badge tone={KINDS[kind].tone}>{KINDS[kind].label}</Badge>;
