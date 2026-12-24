import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSeoExercise, SEO_EXERCISES } from "@/content/seo-exercises";
import { SeoExerciseView } from "@/views/seo-lab";

export const dynamicParams = false;
export const generateStaticParams = () => SEO_EXERCISES.map((e) => ({ exercise: e.id }));
export async function generateMetadata({ params }: PageProps<"/seo-lab/[exercise]">): Promise<Metadata> {
  return { title: getSeoExercise((await params).exercise)?.title };
}
export default async function Page({ params }: PageProps<"/seo-lab/[exercise]">) {
  const { exercise } = await params;
  if (!getSeoExercise(exercise)) notFound();
  return <SeoExerciseView key={exercise} id={exercise} />;
}
