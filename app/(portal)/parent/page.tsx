"use client";

import { useState } from "react";
import { lessonById } from "@/lib/content";
import { shortDate } from "@/lib/format";
import { pick, t } from "@/lib/i18n";
import {
  attendancePercent,
  completedLessons,
  quizAverage,
  useStore,
  useStudents,
} from "@/lib/store";
import type { ConsentState, Student } from "@/lib/types";
import { LESSONS } from "@/lib/content";

export default function ParentPage() {
  const { state, me, setConsent, requestDeletion } = useStore();
  const lang = state.lang;
  const children = useStudents();
  const [openChild, setOpenChild] = useState<string | null>(children[0]?.id ?? null);
  const [deletionMsg, setDeletionMsg] = useState<string | null>(null);

  if (!me || me.role !== "parent") return null;

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">{t(lang, "greeting", { name: me.name.split(" ")[0] })}</h1>
        <p className="text-sm text-slate-600">{t(lang, "parentNote")}</p>
      </div>

      {children.length === 0 && <div className="card">{t(lang, "noChildren")}</div>}

      <div className="space-y-4">
        {children.map((child) => (
          <ChildCard
            key={child.id}
            child={child}
            open={openChild === child.id}
            onToggle={() => setOpenChild(openChild === child.id ? null : child.id)}
            lessonsDone={completedLessons(state.progress, child.id)}
            avg={quizAverage(state.results, child.id)}
            results={state.results.filter((r) => r.studentId === child.id).slice(0, 4)}
            consent={state.consents[child.id] ?? { data: true, ai: false }}
            onConsent={(key, value) => setConsent(child.id, key, value)}
            deletionRequested={state.deletionRequests.some((d) => d.studentId === child.id)}
            onDelete={() => {
              requestDeletion(child.id);
              setDeletionMsg(child.id);
            }}
            deletionMsg={deletionMsg === child.id}
          />
        ))}
      </div>

      <p className="text-xs text-slate-500">{t(lang, "privacyNote")}</p>
    </div>
  );
}

function ChildCard({
  child,
  open,
  onToggle,
  lessonsDone,
  avg,
  results,
  consent,
  onConsent,
  deletionRequested,
  onDelete,
  deletionMsg,
}: {
  child: Student;
  open: boolean;
  onToggle: () => void;
  lessonsDone: number;
  avg: number | null;
  results: { id: string; lessonId: string; score: number; total: number; at: string }[];
  consent: ConsentState;
  onConsent: (key: keyof ConsentState, value: boolean) => void;
  deletionRequested: boolean;
  onDelete: () => void;
  deletionMsg: boolean;
}) {
  const { state } = useStore();
  const lang = state.lang;
  const attendance = attendancePercent(child.attendancePresent, child.attendanceTotal);

  return (
    <section className="card">
      <div className="flex flex-wrap items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-50 text-sm font-bold text-brand-700">
          {child.name
            .split(" ")
            .map((p) => p[0])
            .join("")}
        </span>
        <div className="min-w-0">
          <h2 className="font-bold">{child.name}</h2>
          <p className="text-xs text-slate-500">
            {child.classLabel} · {t(lang, "roleStudent")} · {child.age}
          </p>
        </div>
        <button onClick={onToggle} className="btn-quiet ms-auto text-xs">
          {open ? "−" : "+"} {t(lang, "viewReport")}
        </button>
      </div>

      <dl className="mt-4 grid gap-3 sm:grid-cols-3">
        {[
          { k: t(lang, "lessonsDone"), v: `${lessonsDone} / ${LESSONS.length}` },
          { k: t(lang, "quizAverage"), v: avg === null ? "—" : `${avg}%` },
          { k: t(lang, "attendance"), v: `${attendance}% (${child.attendancePresent}/${child.attendanceTotal})` },
        ].map((item) => (
          <div key={item.k} className="rounded-xl bg-slate-50 p-3">
            <dt className="label">{item.k}</dt>
            <dd className="mt-1 font-semibold">{item.v}</dd>
          </div>
        ))}
      </dl>

      {open && (
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <div>
            <p className="label">{t(lang, "quizAverage")}</p>
            {results.length === 0 ? (
              <p className="mt-2 text-sm text-slate-500">{t(lang, "noResults")}</p>
            ) : (
              <ul className="mt-2 space-y-2">
                {results.map((r) => (
                  <li key={r.id} className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm">
                    <span className="min-w-0 truncate">{pick(lang, lessonById(r.lessonId)?.title)}</span>
                    <span className="shrink-0 text-xs text-slate-500">
                      {r.score}/{r.total} · {shortDate(r.at)}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div>
            <p className="label">{t(lang, "consent")}</p>
            <div className="mt-2 space-y-2">
              <ConsentRow
                label={t(lang, "consentData")}
                value={consent.data}
                onChange={(v) => onConsent("data", v)}
              />
              <ConsentRow
                label={t(lang, "consentAI")}
                value={consent.ai}
                onChange={(v) => onConsent("ai", v)}
              />
            </div>
            <div className="mt-3">
              {deletionRequested || deletionMsg ? (
                <p className="rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
                  {t(lang, "deletionDone")}
                </p>
              ) : (
                <button onClick={onDelete} className="btn-quiet text-xs">
                  {t(lang, "requestDeletion")}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function ConsentRow({
  label,
  value,
  onChange,
}: {
  label: string;
  value: boolean;
  onChange: (value: boolean) => void;
}) {
  const { state } = useStore();
  const lang = state.lang;
  return (
    <div className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 px-3 py-2 text-sm">
      <span>{label}</span>
      <button
        onClick={() => onChange(!value)}
        aria-pressed={value}
        className={`pill ${value ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"}`}
      >
        {value ? t(lang, "on") : t(lang, "off")}
      </button>
    </div>
  );
}
