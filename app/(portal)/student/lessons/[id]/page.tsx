"use client";

import Link from "next/link";
import AngleBoard from "@/components/AngleBoard";
import Quiz from "@/components/Quiz";
import { lessonById, subjectById } from "@/lib/content";
import { hasTranslation, pick, pickLines, t } from "@/lib/i18n";
import { useStore } from "@/lib/store";

export default function LessonPage({ params }: { params: { id: string } }) {
  const { state, me } = useStore();
  const lang = state.lang;
  const lesson = lessonById(params.id);

  if (!me || me.role !== "student") return null;
  if (!lesson) {
    return (
      <div className="card">
        <p className="font-semibold">{t(lang, "notFound")}</p>
        <Link href="/student/lessons" className="btn-quiet mt-3">
          {t(lang, "backToLessons")}
        </Link>
      </div>
    );
  }

  const paragraphs = pickLines(lang, lesson.body);
  const isDone = (state.progress[me.id] ?? []).includes(lesson.id);
  const translated = hasTranslation(lang, lesson.body);
  const terminologyPending = (lesson.pendingTerminology ?? []).includes(lang);

  return (
    <div className="space-y-5">
      <Link href="/student/lessons" className="text-sm font-semibold text-brand-700">
        ← {t(lang, "backToLessons")}
      </Link>

      <header className="card">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="pill bg-brand-50 text-brand-700">
            {subjectById(lesson.subjectId)?.emoji} {pick(lang, subjectById(lesson.subjectId)?.name)}
          </span>
          <span className="pill bg-slate-100">{lesson.classLabel}</span>
          <span className="pill bg-slate-100">
            {lesson.minutes} {t(lang, "minutes")}
          </span>
          {lesson.reviewed && (
            <span className="pill bg-emerald-50 text-emerald-700">✓ {t(lang, "reviewedLesson")}</span>
          )}
          {isDone && <span className="pill bg-emerald-50 text-emerald-700">✓ {t(lang, "completed")}</span>}
        </div>
        <h1 className="mt-3 text-2xl font-bold sm:text-3xl">{pick(lang, lesson.title)}</h1>
        <p className="mt-2 text-slate-600">{pick(lang, lesson.summary)}</p>

        {!translated && (
          <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-800">
            {t(lang, "reviewInProgress")}
          </p>
        )}

        {terminologyPending && (
          <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-800">
            {t(lang, "terminologyPending")}
          </p>
        )}
      </header>

      <article className="card">
        <h2 className="text-lg font-bold">{t(lang, "objective")}</h2>
        <div className="mt-3 space-y-3 text-[15px] leading-7">
          {paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <p className="mt-4 border-t border-slate-200 pt-3 text-xs text-slate-500">
          {t(lang, "subject")}: {lesson.board}
        </p>
      </article>

      {lesson.interactive === "angles" && <AngleBoard />}

      <Quiz lesson={lesson} studentId={me.id} />

      <div className="flex flex-wrap gap-3">
        <Link href="/student/tutor" className="btn-quiet">
          ✨ {t(lang, "navTutor")}
        </Link>
        <Link href="/student/lessons" className="btn-quiet">
          {t(lang, "backToLessons")}
        </Link>
      </div>
    </div>
  );
}
