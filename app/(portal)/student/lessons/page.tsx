"use client";

import Link from "next/link";
import { useState } from "react";
import { LESSONS, SUBJECTS, subjectById } from "@/lib/content";
import { pick, t } from "@/lib/i18n";
import { useStore } from "@/lib/store";

export default function LessonsPage() {
  const { state, me } = useStore();
  const lang = state.lang;
  const [subject, setSubject] = useState<string>("all");

  if (!me || me.role !== "student") return null;
  const done = state.progress[me.id] ?? [];
  const list = subject === "all" ? LESSONS : LESSONS.filter((l) => l.subjectId === subject);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">{t(lang, "navLessons")}</h1>
        <p className="text-sm text-slate-600">
          {done.length} / {LESSONS.length} {t(lang, "completed").toLowerCase()}
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setSubject("all")}
          className={`pill border px-3 py-1.5 ${
            subject === "all" ? "border-brand-600 bg-brand-50 text-brand-700" : "border-slate-300 bg-white"
          }`}
        >
          {t(lang, "allLessons")}
        </button>
        {SUBJECTS.map((s) => (
          <button
            key={s.id}
            onClick={() => setSubject(s.id)}
            className={`pill border px-3 py-1.5 ${
              subject === s.id ? "border-brand-600 bg-brand-50 text-brand-700" : "border-slate-300 bg-white"
            }`}
          >
            <span aria-hidden="true">{s.emoji}</span> {pick(lang, s.name)}
          </button>
        ))}
      </div>

      <ul className="space-y-3">
        {list.map((lesson) => {
          const isDone = done.includes(lesson.id);
          return (
            <li key={lesson.id}>
              <Link
                href={`/student/lessons/${lesson.id}`}
                className="card flex flex-wrap items-center gap-4 hover:border-brand-500"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-xl" aria-hidden="true">
                  {subjectById(lesson.subjectId)?.emoji}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{pick(lang, lesson.title)}</p>
                  <p className="line-clamp-1 text-sm text-slate-600">{pick(lang, lesson.summary)}</p>
                  <p className="mt-1 text-xs text-slate-500">
                    {pick(lang, subjectById(lesson.subjectId)?.name)} · {lesson.classLabel} · {lesson.minutes}{" "}
                    {t(lang, "minutes")}
                  </p>
                </div>
                <span
                  className={`pill ${
                    isDone ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {isDone ? `✓ ${t(lang, "completed")}` : t(lang, "start")}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
