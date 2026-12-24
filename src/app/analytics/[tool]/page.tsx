import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ANALYTICS_TOOLS, getAnalyticsTool } from "@/content/datasets";
import { AnalyticsToolView } from "@/views/analytics";

export const dynamicParams = false;
export const generateStaticParams = () => ANALYTICS_TOOLS.map((t) => ({ tool: t.id }));
export async function generateMetadata({ params }: PageProps<"/analytics/[tool]">): Promise<Metadata> {
  return { title: getAnalyticsTool((await params).tool)?.title };
}
export default async function Page({ params }: PageProps<"/analytics/[tool]">) {
  const { tool } = await params;
  if (!getAnalyticsTool(tool)) notFound();
  return <AnalyticsToolView key={tool} id={tool} />;
}
