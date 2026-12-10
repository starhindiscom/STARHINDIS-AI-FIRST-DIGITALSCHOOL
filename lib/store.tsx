"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { LESSONS } from "./content";
import { applyResult, migrateResults, resultPercent } from "./results";
import { ACCOUNTS, accountById, childrenOf } from "./seed";
import type {
  Account,
  ConsentState,
  Escalation,
  Lang,
  QuizResult,
  Student,
} from "./types";

const STORAGE_KEY = "sh-edu-mvp-v1";

interface AppState {
  userId: string | null;
  lang: Lang;
  progress: Record<string, string[]>;
  results: QuizResult[];
  escalations: Escalation[];
  consents: Record<string, ConsentState>;
  deletionRequests: { studentId: string; at: string }[];
}

const initialState: AppState = {
  userId: null,
  lang: "en",
  progress: {
    "s-arjun": ["math-fractions", "sci-photosynthesis"],
    "s-meera": ["eng-paragraph"],
    "s-ravi": [],
  },
  results: [
    { id: "r1", studentId: "s-arjun", lessonId: "math-fractions", score: 2, total: 3, at: "2026-12-08T09:12:00Z" },
    { id: "r2", studentId: "s-arjun", lessonId: "sci-photosynthesis", score: 3, total: 3, at: "2026-12-08T09:30:00Z" },
    { id: "r3", studentId: "s-meera", lessonId: "eng-paragraph", score: 2, total: 3, at: "2026-12-07T15:02:00Z" },
    { id: "r4", studentId: "s-ravi", lessonId: "math-fractions", score: 1, total: 3, at: "2026-12-06T11:45:00Z" },
  ],
  escalations: [
    {
      id: "e1",
      studentId: "s-ravi",
      question: "Why is the sky blue?",
      lang: "en",
      status: "open",
      at: "2026-12-08T14:20:00Z",
    },
  ],
  consents: {
    "s-arjun": { data: true, ai: true },
    "s-meera": { data: true, ai: false },
    "s-ravi": { data: true, ai: true },
  },
  deletionRequests: [],
};

interface StoreValue {
  state: AppState;
  ready: boolean;
  me: Account | null;
  signIn: (id: string) => void;
  signOut: () => void;
  setLang: (lang: Lang) => void;
  completeLesson: (studentId: string, lessonId: string) => void;
  saveResult: (studentId: string, lessonId: string, score: number, total: number) => void;
  addEscalation: (studentId: string, question: string, lang: Lang) => void;
  answerEscalation: (id: string, answer: string) => void;
  setConsent: (studentId: string, key: keyof ConsentState, value: boolean) => void;
  requestDeletion: (studentId: string) => void;
}

const StoreContext = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(initialState);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<AppState>;
        setState((prev) => ({
          ...prev,
          ...parsed,
          // Old quizzes had 3 questions and new ones have 6. Rebuild the
          // history so each student keeps the best percentage, not the best
          // raw score, and drop records that cannot be compared.
          results:
            parsed.results === undefined ? prev.results : migrateResults(parsed.results),
        }));
      }
    } catch {
      // ignore a broken demo store
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [ready, state]);

  const signIn = useCallback((id: string) => {
    const account = accountById(id);
    setState((prev) => ({ ...prev, userId: id, lang: account?.lang ?? prev.lang }));
  }, []);

  const signOut = useCallback(() => {
    setState((prev) => ({ ...prev, userId: null }));
  }, []);

  const setLang = useCallback((lang: Lang) => {
    setState((prev) => ({ ...prev, lang }));
  }, []);

  const completeLesson = useCallback((studentId: string, lessonId: string) => {
    setState((prev) => {
      const done = prev.progress[studentId] ?? [];
      if (done.includes(lessonId)) return prev;
      return { ...prev, progress: { ...prev.progress, [studentId]: [...done, lessonId] } };
    });
  }, []);

  // One result per student and lesson. A retry keeps the best percentage, so
  // the history and the average cannot be inflated by submitting many times,
  // and a 3-question result is never beaten by a worse 6-question result.
  const saveResult = useCallback(
    (studentId: string, lessonId: string, score: number, total: number) => {
      setState((prev) => {
        const results = applyResult(prev.results, {
          id: `r-${Date.now()}`,
          studentId,
          lessonId,
          score,
          total,
          at: new Date().toISOString(),
        });
        if (results === prev.results) return prev;
        return { ...prev, results };
      });
    },
    [],
  );

  const addEscalation = useCallback((studentId: string, question: string, lang: Lang) => {
    setState((prev) => ({
      ...prev,
      escalations: [
        { id: `e-${Date.now()}`, studentId, question, lang, status: "open", at: new Date().toISOString() },
        ...prev.escalations,
      ],
    }));
  }, []);

  const answerEscalation = useCallback((id: string, answer: string) => {
    setState((prev) => ({
      ...prev,
      escalations: prev.escalations.map((e) =>
        e.id === id ? { ...e, status: "answered", answer } : e,
      ),
    }));
  }, []);

  const setConsent = useCallback(
    (studentId: string, key: keyof ConsentState, value: boolean) => {
      setState((prev) => ({
        ...prev,
        consents: {
          ...prev.consents,
          [studentId]: {
            data: prev.consents[studentId]?.data ?? true,
            ai: prev.consents[studentId]?.ai ?? false,
            [key]: value,
          },
        },
      }));
    },
    [],
  );

  const requestDeletion = useCallback((studentId: string) => {
    setState((prev) => ({
      ...prev,
      deletionRequests: [
        ...prev.deletionRequests.filter((d) => d.studentId !== studentId),
        { studentId, at: new Date().toISOString() },
      ],
    }));
  }, []);

  const me = useMemo(() => (state.userId ? accountById(state.userId) ?? null : null), [state.userId]);

  const value: StoreValue = {
    state,
    ready,
    me,
    signIn,
    signOut,
    setLang,
    completeLesson,
    saveResult,
    addEscalation,
    answerEscalation,
    setConsent,
    requestDeletion,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}

/* ---------- selectors ---------- */

export function useStudents(): Student[] {
  const { me } = useStore();
  if (!me) return [];
  if (me.role === "student") return [me];
  if (me.role === "parent") return childrenOf(me.id);
  return ACCOUNTS.filter(
    (a): a is Student => a.role === "student" && me.classLabels.includes(a.classLabel),
  );
}

export function completedLessons(progress: Record<string, string[]>, studentId: string): number {
  return (progress[studentId] ?? []).length;
}

export function quizAverage(results: QuizResult[], studentId: string): number | null {
  const mine = results.filter((r) => r.studentId === studentId);
  if (mine.length === 0) return null;
  const totalScore = mine.reduce((sum, r) => sum + resultPercent(r.score, r.total), 0);
  return Math.round((totalScore / mine.length) * 100);
}

export function attendancePercent(present: number, total: number): number {
  return total === 0 ? 0 : Math.round((present / total) * 100);
}

export function nextLessonId(progress: Record<string, string[]>, studentId: string): string {
  const done = progress[studentId] ?? [];
  return LESSONS.find((l) => !done.includes(l.id))?.id ?? LESSONS[0].id;
}
