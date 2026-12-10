export type Lang = "en" | "te" | "hi" | "ur";
export type Role = "student" | "parent" | "teacher";

export type PartialText = Partial<Record<Lang, string>>;
export type PartialLines = Partial<Record<Lang, string[]>>;

export interface Question {
  id: string;
  prompt: PartialText;
  options: { id: string; text: PartialText }[];
  answer: string;
}

export interface Lesson {
  id: string;
  subjectId: string;
  stage: "Foundation" | "Preparatory" | "Middle" | "Secondary" | "Senior Secondary";
  classLabel: string;
  minutes: number;
  board: string;
  reviewed: boolean;
  title: PartialText;
  summary: PartialText;
  body: PartialLines;
  keywords: string[];
  quiz: Question[];
  /** An optional interactive figure that the lesson page renders under the text. */
  interactive?: "angles";
  /**
   * Languages whose subject terms are written but not yet checked by a teacher.
   * The lesson page shows a notice in these languages.
   */
  pendingTerminology?: Lang[];
}

export interface Subject {
  id: string;
  name: PartialText;
  emoji: string;
}

export interface Student {
  id: string;
  name: string;
  role: "student";
  lang: Lang;
  classLabel: string;
  age: number;
  guardianId: string;
  attendancePresent: number;
  attendanceTotal: number;
}

export interface Parent {
  id: string;
  name: string;
  role: "parent";
  lang: Lang;
}

export interface Teacher {
  id: string;
  name: string;
  role: "teacher";
  lang: Lang;
  classLabels: string[];
  subjects: string;
}

export type Account = Student | Parent | Teacher;

export interface QuizResult {
  id: string;
  studentId: string;
  lessonId: string;
  score: number;
  total: number;
  at: string;
}

export interface Escalation {
  id: string;
  studentId: string;
  question: string;
  lang: Lang;
  status: "open" | "answered";
  answer?: string;
  at: string;
}

export interface ConsentState {
  data: boolean;
  ai: boolean;
}
