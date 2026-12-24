export type Level = 0 | 1 | 2 | 3 | 4 | 5;
export const LEVEL_NAMES = ["Not assessed", "Foundation", "Beginner", "Intermediate", "Proficient", "Advanced"] as const;

export const DIMENSIONS = ["knowledge", "execution", "analysis", "decision"] as const;
export type Dimension = (typeof DIMENSIONS)[number];
export const DIMENSION_NAMES: Record<Dimension, string> = {
  knowledge: "Knowledge",
  execution: "Practical execution",
  analysis: "Analysis",
  decision: "Decision-making",
};

export interface QuizQuestion {
  q: string;
  options: string[];
  answer: number;
  why: string;
}

/** Sort-into-groups exercise. Each item is [text, correct category index, explanation]. */
export interface SortExercise {
  title: string;
  prompt: string;
  categories: string[];
  items: [string, number, string][];
}

export interface Lesson {
  id: string;
  title: string;
  minutes: number;
  level: "Foundation" | "Intermediate" | "Advanced";
  skill: string;
  summary: string;
  objectives: string[];
  /** Links new material to Kayla's CRM and lifecycle background. */
  bridge?: string;
  body: string;
  practice?: SortExercise;
  quiz: QuizQuestion[];
  tool?: { href: string; label: string };
}

export interface LearningPath {
  id: string;
  title: string;
  outcome: string;
  lessons: string[];
}

export interface Academy {
  slug: string;
  title: string;
  short: string;
  icon: string;
  summary: string;
  background?: string;
  topics: { title: string; text: string }[];
  competencies: string[];
  skills: string[];
  paths: LearningPath[];
}

export interface Skill {
  id: string;
  name: string;
  academy: string;
  description: string;
}
