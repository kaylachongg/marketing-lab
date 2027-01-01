import { describe, expect, it } from "vitest";
import { ALL_QUESTIONS, LESSON_QUESTIONS, lessonQuestions } from "@/content/lesson-questions";
import { getLesson, LESSONS } from "@/content/lessons";
import { QUIZ_NOTES } from "@/content/lessons/quiz-notes";
import { askAll, findInLessons } from "@/lib/ask";
import { slug } from "@/lib/format";

const top = (text: string, lesson?: string) => { const [x] = askAll(text, lesson); return x?.sure ? x.question.id : null; };

describe("Quiz explanations", () => {
  it("explains every wrong option of every question", () => {
    const gaps = LESSONS.flatMap((l) => l.quiz.flatMap((q, i) => (QUIZ_NOTES[l.id]?.[i]?.filter(Boolean).length === q.options.length - 1 ? [] : [`${l.id}: ${q.q}`])));
    expect(gaps).toEqual([]);
  });
});

describe("Lesson questions", () => {
  it("has unique ids and belongs to real lessons", () => {
    expect(new Set(ALL_QUESTIONS.map((x) => x.id)).size).toBe(ALL_QUESTIONS.length);
    expect(LESSON_QUESTIONS.filter((x) => !getLesson(x.lesson!) || !x.a.length)).toEqual([]);
  });
  it("finds each question from its own wording, inside its lesson", () => {
    expect(ALL_QUESTIONS.filter((x) => top(x.q, x.lesson) !== x.id).map((x) => `${x.id} -> ${top(x.q, x.lesson)}`)).toEqual([]);
  });
  it.each([
    ["what does the score scale mean", "gads-quality", "gads-quality-q1"], ["is a higher score better", "gads-quality", "gads-quality-q1"],
    ["why is score 5 the correct answer", "gads-quality", "gads-quality-q2"], ["why split the ad group", "gads-quality", "gads-quality-q4"],
    ["what is cpm", "gads-quality", "meta-delivery-q1"], ["what is a canonical", "seo-crawling", "seo-technical-q2"],
    ["what is cpa", "an-metrics", "cpa"], ["what is a utm", "an-ga4", "an-utm-q1"], ["p value", "an-ab", "an-ab-q1"],
  ])("answers “%s” in %s", (text, lesson, id) => expect(top(text, lesson)).toBe(id));
  it("points to the part of a lesson when there is no written answer", () => {
    expect(findInLessons("pinning headlines")[0]).toMatchObject({ lesson: "gads-rsa", anchor: "pinning" });
    expect(findInLessons("how do I bake bread")).toEqual([]);
  });
  it("links to headings that exist once in their lesson", () => {
    for (const l of LESSONS) { const ids = l.body.split("\n").filter((x) => x.trim().startsWith("## ")).map((x) => slug(x.trim().slice(3))); expect(new Set(ids).size, l.id).toBe(ids.length); }
  });
  it("puts the score scale first in the Quality Score lesson", () => expect(lessonQuestions("gads-quality")[0].id).toBe("gads-quality-q1"));
});
