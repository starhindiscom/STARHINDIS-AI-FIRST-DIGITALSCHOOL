"use client";

import { useState } from "react";
import { accountById } from "@/lib/seed";
import { shortDate } from "@/lib/format";
import { t } from "@/lib/i18n";
import { LESSONS } from "@/lib/content";
import {
  attendancePercent,
  completedLessons,
  quizAverage,
  useStore,
  useStudents,
} from "@/lib/store";

export default function TeacherPage() {
  const { state, me, answerEscalation } = useStore();
  const lang = state.lang;
  const students = useStudents();
  const [drafts, setDrafts] = useState<Record<string, string>>({});

  if (!me || me.role !== "teacher") return null;

  const open = state.escalations.filter(
    (e) => e.status === "open" && students.some((s) => s.id === e.studentId),
  );
  const answered = state.escalations.filter(
    (e) => e.status === "answered" && students.some((s) => s.id === e.studentId),
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">{t(lang, "greeting", { name: me.name.split(" ")[0] })}</h1>
        <p className="text-sm text-slate-600">
          {me.classLabels.join(", ")} · {me.subjects}
        </p>
      </div>

      <section className="card">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold">{t(lang, "teacherStudents")}</h2>
          <span className="pill bg-slate-100">{students.length}</span>
        </div>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-start text-xs uppercase tracking-wide text-slate-500">
                <th className="py-2 pe-3 text-start">{t(lang, "roleStudent")}</th>
                <th className="py-2 pe-3 text-start">{t(lang, "classLabel")}</th>
                <th className="py-2 pe-3 text-start">{t(lang, "lessonsDone")}</th>
                <th className="py-2 pe-3 text-start">{t(lang, "quizAverage")}</th>
                <th className="py-2 text-start">{t(lang, "attendance")}</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => {
                const avg = quizAverage(state.results, s.id);
                return (
                  <tr key={s.id} className="border-t border-slate-100">
                    <td className="py-2 pe-3 font-medium">{s.name}</td>
                    <td className="py-2 pe-3 text-slate-600">{s.classLabel}</td>
                    <td className="py-2 pe-3">
                      {completedLessons(state.progress, s.id)} / {LESSONS.length}
                    </td>
                    <td className="py-2 pe-3">{avg === null ? "—" : `${avg}%`}</td>
                    <td className="py-2">
                      {attendancePercent(s.attendancePresent, s.attendanceTotal)}%
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="card">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold">{t(lang, "teacherWaiting")}</h2>
          <span className="pill bg-amber-50 text-amber-800">{open.length}</span>
        </div>
        <p className="mt-1 text-xs text-slate-500">{t(lang, "teacherNote")}</p>

        {open.length === 0 ? (
          <p className="mt-3 text-sm text-slate-500">{t(lang, "noWaiting")}</p>
        ) : (
          <ul className="mt-3 space-y-3">
            {open.map((e) => {
              const student = accountById(e.studentId);
              return (
                <li key={e.id} className="rounded-xl border border-slate-200 p-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="pill bg-brand-50 text-brand-700">{student?.name}</span>
                    <span>{shortDate(e.at)}</span>
                  </div>
                  <p className="mt-2 font-medium">{e.question}</p>
                  <textarea
                    value={drafts[e.id] ?? ""}
                    onChange={(ev) => setDrafts((d) => ({ ...d, [e.id]: ev.target.value }))}
                    placeholder={t(lang, "answer")}
                    rows={2}
                    className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
                  />
                  <button
                    onClick={() => {
                      const answer = (drafts[e.id] ?? "").trim();
                      if (!answer) return;
                      answerEscalation(e.id, answer);
                      setDrafts((d) => ({ ...d, [e.id]: "" }));
                    }}
                    disabled={!(drafts[e.id] ?? "").trim()}
                    className="btn-primary mt-2 text-xs"
                  >
                    {t(lang, "sendAnswer")}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {answered.length > 0 && (
        <section className="card">
          <h2 className="text-sm font-bold uppercase tracking-wide text-slate-500">
            {t(lang, "answer")}
          </h2>
          <ul className="mt-2 space-y-2">
            {answered.map((e) => (
              <li key={e.id} className="rounded-lg bg-slate-50 p-3 text-sm">
                <p className="font-medium">{e.question}</p>
                <p className="mt-1 text-emerald-800">
                  {accountById(e.studentId)?.name}: {e.answer}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
