"use client";

import { useState } from "react";
import { hasTranslation, pick, t } from "@/lib/i18n";
import { useStore } from "@/lib/store";
import type { Lesson } from "@/lib/types";

export default function Quiz({ lesson, studentId }: { lesson: Lesson; studentId: string }) {
  const { state, saveResult, completeLesson } = useStore();
  const lang = state.lang;
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const score = lesson.quiz.filter((q) => answers[q.id] === q.answer).length;
  const allAnswered = lesson.quiz.every((q) => answers[q.id]);
  const passed = score / lesson.quiz.length >= 0.6;

  function submit() {
    setSubmitted(true);
    saveResult(studentId, lesson.id, score, lesson.quiz.length);
    if (passed) completeLesson(studentId, lesson.id);
  }

  function reset() {
    setAnswers({});
    setSubmitted(false);
  }

  return (
    <section className="card" aria-labelledby="quiz-title">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="quiz-title" className="text-lg font-bold">
          {t(lang, "practiceQuiz")}
        </h2>
        <span className="pill bg-brand-50 text-brand-700">
          {lesson.quiz.length} × {t(lang, "question")}
        </span>
      </div>
      <p className="mt-1 text-xs text-slate-500">{t(lang, "retryNote")}</p>

      <ol className="mt-4 space-y-5">
        {lesson.quiz.map((q, index) => {
          const chosen = answers[q.id];
          return (
            <li key={q.id}>
              <fieldset disabled={submitted}>
                <legend className="font-medium">
                  <span className="me-2 text-slate-400">{index + 1}.</span>
                  {pick(lang, q.prompt)}
                </legend>
                {!hasTranslation(lang, q.prompt) && (
                  <p className="mt-1 text-xs text-amber-700">{t(lang, "reviewInProgress")}</p>
                )}
                <div className="mt-2 grid gap-2">
                  {q.options.map((opt) => {
                    const isChosen = chosen === opt.id;
                    const isCorrect = q.answer === opt.id;
                    let tone = "border-slate-200 hover:border-brand-500";
                    if (submitted && isCorrect) tone = "border-emerald-500 bg-emerald-50";
                    else if (submitted && isChosen && !isCorrect)
                      tone = "border-rose-400 bg-rose-50";
                    else if (isChosen) tone = "border-brand-600 bg-brand-50";
                    return (
                      <label
                        key={opt.id}
                        className={`flex cursor-pointer items-center gap-3 rounded-xl border px-3 py-2 text-sm ${tone}`}
                      >
                        <input
                          type="radio"
                          name={q.id}
                          value={opt.id}
                          checked={isChosen ?? false}
                          onChange={() => setAnswers((a) => ({ ...a, [q.id]: opt.id }))}
                          disabled={submitted}
                          className="h-4 w-4 accent-indigo-600"
                        />
                        <span>{pick(lang, opt.text)}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
              {submitted && (
                <p className="mt-2 text-sm">
                  {chosen === q.answer ? (
                    <span className="font-medium text-emerald-700">
                      ✓ {t(lang, "correctAnswer")}
                    </span>
                  ) : (
                    <span className="text-rose-700">
                      {t(lang, "correctAnswer")}:{" "}
                      <span className="font-medium">
                        {pick(lang, q.options.find((o) => o.id === q.answer)?.text)}
                      </span>
                    </span>
                  )}
                </p>
              )}
            </li>
          );
        })}
      </ol>

      {!submitted ? (
        <button onClick={submit} disabled={!allAnswered} className="btn-primary mt-5">
          {t(lang, "submitAnswers")}
        </button>
      ) : (
        <div
          role="status"
          aria-live="polite"
          className="mt-5 flex flex-wrap items-center gap-3 rounded-xl bg-slate-100 p-4"
        >
          <p className="font-semibold">
            {t(lang, "yourScore")}: {score} / {lesson.quiz.length}
          </p>
          <p className="text-sm text-slate-600">
            {passed ? t(lang, "passed") : t(lang, "needsPractice")}
          </p>
          <button onClick={reset} className="btn-quiet ms-auto">
            {t(lang, "retryQuiz")}
          </button>
        </div>
      )}
    </section>
  );
}
