import type { QuizQuestion } from "@/lib/types";
export const q = (question: string, options: string[], answer: number, why: string): QuizQuestion => ({ q: question, options, answer, why });
