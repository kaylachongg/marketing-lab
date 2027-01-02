import { expect, test } from "vitest";
import { ACADEMIES, homeLessons, lessonNumber } from "@/content/academies";
import { LESSONS } from "@/content/lessons";

test("every lesson has its own course number, with no gaps inside an academy", () => {
  const numbers = LESSONS.map((l) => lessonNumber(l.id));
  expect(new Set(numbers).size).toBe(LESSONS.length);
  expect([...numbers].sort()).toEqual(ACADEMIES.flatMap((a, i) => homeLessons(a).map((_, j) => `${i + 1}.${j + 1}`)).sort());
  expect(lessonNumber("gads-bidding")).toBe("3.6");
  // Also listed under Content Marketing, but numbered in its home academy.
  expect(lessonNumber("meta-creative")).toBe("3.12");
});
