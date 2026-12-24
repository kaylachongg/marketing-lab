import type { Lesson } from "@/lib/types";
import { aiLessons } from "./ai";
import { analyticsLessons } from "./analytics";
import { coreLessons } from "./core";
import { googleAdsLessons } from "./google-ads";
import { metaAdsLessons } from "./meta-ads";
import { seoLessons } from "./seo";

export const LESSONS: Lesson[] = [...googleAdsLessons, ...metaAdsLessons, ...seoLessons, ...analyticsLessons, ...aiLessons, ...coreLessons];
const byId = new Map(LESSONS.map((l) => [l.id, l]));
export const getLesson = (id: string) => byId.get(id);
