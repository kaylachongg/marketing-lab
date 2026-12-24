import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMission, MISSIONS } from "@/content/missions";
import { MissionView } from "@/views/missions";

export const dynamicParams = false;
export const generateStaticParams = () => MISSIONS.map((m) => ({ slug: m.id }));
export async function generateMetadata({ params }: PageProps<"/missions/[slug]">): Promise<Metadata> {
  return { title: getMission((await params).slug)?.title };
}
export default async function Page({ params }: PageProps<"/missions/[slug]">) {
  const { slug } = await params;
  if (!getMission(slug)) notFound();
  return <MissionView key={slug} id={slug} />;
}
