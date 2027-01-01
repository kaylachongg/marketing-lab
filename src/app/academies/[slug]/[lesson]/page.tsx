import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StudyLayout } from "@/components/study";
import { homeAcademy } from "@/content/academies";
import { getLesson, LESSONS } from "@/content/lessons";
import { LessonView } from "@/views/academies";

export const dynamicParams = false;
export const generateStaticParams = () => LESSONS.map((l) => ({ slug: homeAcademy(l.id).slug, lesson: l.id }));
export async function generateMetadata({ params }: PageProps<"/academies/[slug]/[lesson]">): Promise<Metadata> {
  return { title: getLesson((await params).lesson)?.title };
}
export default async function Page({ params }: PageProps<"/academies/[slug]/[lesson]">) {
  const { lesson } = await params;
  if (!getLesson(lesson)) notFound();
  return (
    <StudyLayout academy={homeAcademy(lesson).slug} current={lesson}>
      <LessonView key={lesson} id={lesson} />
    </StudyLayout>
  );
}
