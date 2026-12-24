import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ACADEMIES, getAcademy } from "@/content/academies";
import { AcademyView } from "@/views/academies";

export const dynamicParams = false;
export const generateStaticParams = () => ACADEMIES.map((a) => ({ slug: a.slug }));
export async function generateMetadata({ params }: PageProps<"/academies/[slug]">): Promise<Metadata> {
  return { title: getAcademy((await params).slug)?.title };
}
export default async function Page({ params }: PageProps<"/academies/[slug]">) {
  const { slug } = await params;
  if (!getAcademy(slug)) notFound();
  return <AcademyView slug={slug} />;
}
