"use client";

import Link from "next/link";
import { LESSONS, subjectById } from "@/lib/content";
import { pick, t } from "@/lib/i18n";
import {
  attendancePercent,
  completedLessons,
  nextLessonId,
  quizAverage,
  useStore,
} from "@/lib/store";

export default function StudentHome() {
  const { state, me } = useStore();
  const lang = state.lang;

  if (!me || me.role !== "student") return null;
  const student = me;
  const done = completedLessons(state.progress, student.id);
  const avg = quizAverage(state.results, student.id);
  const next = LESSONS.find((l) => l.id === nextLessonId(state.progress, student.id)) ?? LESSONS[0];

  const stats = [
    { label: t(lang, "lessonsDone"), value: `${done} / ${LESSONS.length}`, icon: "📘" },
    { label: t(lang, "quizAverage"), value: avg === null ? "—" : `${avg}%`, icon: "🎯" },
    {
      label: t(lang, "attendance"),
      value: `${attendancePercent(student.attendancePresent, student.attendanceTotal)}%`,
      icon: "🗓️",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold sm:text-3xl">
          {t(lang, "greeting", { name: student.name.split(" ")[0] })}
        </h1>
        <p className="mt-1 text-slate-600">
          {student.classLabel} · {t(lang, "roleStudent")} · {pick(lang, subjectById("math")!.name)}
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className="card">
            <p className="label flex items-center gap-2">
              <span aria-hidden="true">{s.icon}</span>
              {s.label}
            </p>
            <p className="mt-2 text-2xl font-bold">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="card">
          <p className="label">{t(lang, "continueLearning")}</p>
          <h2 className="mt-2 text-lg font-bold">{pick(lang, next.title)}</h2>
          <p className="mt-1 text-sm text-slate-600">{pick(lang, next.summary)}</p>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="pill bg-slate-100">{pick(lang, subjectById(next.subjectId)!.name)}</span>
            <span className="pill bg-slate-100">
              {next.minutes} {t(lang, "minutes")}
            </span>
            <span className="pill bg-emerald-50 text-emerald-700">✓ {t(lang, "reviewedLesson")}</span>
          </div>
          <Link href={`/student/lessons/${next.id}`} className="btn-primary mt-4">
            {done === 0 ? t(lang, "start") : t(lang, "resume")}
          </Link>
        </section>

        <section className="card bg-brand-50/60">
          <p className="label">✨ {t(lang, "tutorTitle")}</p>
          <p className="mt-2 text-sm text-slate-700">{t(lang, "tutorIntro")}</p>
          <Link href="/student/tutor" className="btn-primary mt-4">
            {t(lang, "navTutor")}
          </Link>
          <p className="mt-3 text-xs text-slate-500">{t(lang, "tutorDisclaimer")}</p>
        </section>
      </div>

      <section>
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold">{t(lang, "allLessons")}</h2>
          <Link href="/student/lessons" className="text-sm font-semibold text-brand-700">
            {t(lang, "allLessons")} →
          </Link>
        </div>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {LESSONS.map((lesson) => {
            const isDone = (state.progress[student.id] ?? []).includes(lesson.id);
            return (
              <li key={lesson.id}>
                <Link href={`/student/lessons/${lesson.id}`} className="card block h-full hover:border-brand-500">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>
                      {subjectById(lesson.subjectId)?.emoji} {pick(lang, subjectById(lesson.subjectId)?.name)}
                    </span>
                    <span>{lesson.minutes} {t(lang, "minutes")}</span>
                  </div>
                  <p className="mt-2 font-semibold">{pick(lang, lesson.title)}</p>
                  <p className="mt-1 line-clamp-2 text-sm text-slate-600">{pick(lang, lesson.summary)}</p>
                  <p className={`mt-3 text-xs font-semibold ${isDone ? "text-emerald-700" : "text-slate-400"}`}>
                    {isDone ? `✓ ${t(lang, "completed")}` : t(lang, "notStarted")}
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
