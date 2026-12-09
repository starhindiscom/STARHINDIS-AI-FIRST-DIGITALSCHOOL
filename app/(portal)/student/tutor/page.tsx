"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { pick, t } from "@/lib/i18n";
import { shortDate } from "@/lib/format";
import { useStore } from "@/lib/store";
import { askTutor, SUGGESTED_QUESTIONS, type TutorAnswer } from "@/lib/tutor";

interface Msg {
  id: string;
  role: "user" | "assistant";
  text?: string;
  answer?: TutorAnswer;
  askedTeacher?: boolean;
}

export default function TutorPage() {
  const { state, me, addEscalation } = useStore();
  const lang = state.lang;
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const bottom = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottom.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, thinking]);

  if (!me || me.role !== "student") return null;

  const studentId = me.id;
  const consent = state.consents[studentId];
  const allowed = consent?.ai ?? false;
  const myEscalations = state.escalations.filter((e) => e.studentId === studentId);

  async function send(question: string) {
    const text = question.trim();
    if (!text || !allowed) return;
    setMessages((m) => [...m, { id: `u-${Date.now()}`, role: "user", text }]);
    setInput("");
    setThinking(true);
    await new Promise((r) => setTimeout(r, 450));
    const answer = askTutor(text, lang);
    setThinking(false);
    setMessages((m) => [
      ...m,
      {
        id: `a-${Date.now()}`,
        role: "assistant",
        answer: answer ?? undefined,
        text: answer ? undefined : t(lang, "notSure"),
      },
    ]);
  }

  function escalate(messageId: string, question: string) {
    addEscalation(studentId, question, lang);
    setMessages((m) => m.map((msg) => (msg.id === messageId ? { ...msg, askedTeacher: true } : msg)));
  }

  const lastQuestion = (messageId: string) => {
    const index = messages.findIndex((m) => m.id === messageId);
    for (let i = index; i >= 0; i--) {
      if (messages[i].role === "user" && messages[i].text) return messages[i].text!;
    }
    return "";
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_300px]">
      <div className="space-y-4">
        <div>
          <h1 className="text-2xl font-bold">✨ {t(lang, "tutorTitle")}</h1>
          <p className="mt-1 text-sm text-slate-600">{t(lang, "tutorIntro")}</p>
        </div>

        {!allowed ? (
          <div className="card border-amber-300 bg-amber-50">
            <p className="font-semibold text-amber-900">{t(lang, "consentAI")}</p>
            <p className="mt-1 text-sm text-amber-800">{t(lang, "consentBlocked")}</p>
            <Link href="/student/lessons" className="btn-quiet mt-3">
              {t(lang, "backToLessons")}
            </Link>
          </div>
        ) : (
          <>
            <div className="space-y-4">
              {messages.length === 0 && (
                <div className="card text-sm text-slate-600">
                  {t(lang, "tutorDisclaimer")}
                </div>
              )}

              {messages.map((msg) =>
                msg.role === "user" ? (
                  <div key={msg.id} className="flex justify-end">
                    <p className="max-w-[85%] rounded-2xl rounded-tr-md bg-brand-600 px-4 py-2.5 text-sm text-white">
                      {msg.text}
                    </p>
                  </div>
                ) : (
                  <div key={msg.id} className="max-w-[95%]">
                    <div className="card">
                      {msg.answer ? (
                        <>
                          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                            {t(lang, "source")}: {msg.answer.title}
                          </p>
                          <div className="mt-2 space-y-2 text-sm leading-6">
                            {msg.answer.passages.map((p, i) => (
                              <p key={i}>{p}</p>
                            ))}
                          </div>
                          {!msg.answer.translated && (
                            <p className="mt-2 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800">
                              {t(lang, "reviewInProgress")}
                            </p>
                          )}
                          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                            <span className="pill bg-slate-100">
                              {t(lang, "confidence")}:{" "}
                              {t(lang, msg.answer.confidence === "high" ? "high" : "medium")}
                            </span>
                            <Link
                              href={`/student/lessons/${msg.answer.lesson.id}`}
                              className="font-semibold text-brand-700"
                            >
                              {t(lang, "reviewedLesson")} →
                            </Link>
                          </div>
                        </>
                      ) : (
                        <p className="text-sm text-slate-700">{msg.text}</p>
                      )}

                      {msg.askedTeacher ? (
                        <p className="mt-3 rounded-lg bg-emerald-50 px-3 py-2 text-xs text-emerald-800">
                          ✓ {t(lang, "escalationSent")}
                        </p>
                      ) : (
                        <button
                          onClick={() => escalate(msg.id, lastQuestion(msg.id))}
                          className="btn-quiet mt-3 text-xs"
                        >
                          🧑‍🏫 {t(lang, "askTeacher")}
                        </button>
                      )}
                    </div>
                  </div>
                ),
              )}

              {thinking && (
                <div className="card text-sm text-slate-500" role="status">
                  <span className="inline-flex items-center gap-2">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-brand-500" />
                    {t(lang, "thinking")}
                  </span>
                </div>
              )}
              <div ref={bottom} />
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="card sticky bottom-3 flex gap-2"
            >
              <label htmlFor="tutor-input" className="sr-only">
                {t(lang, "tutorPlaceholder")}
              </label>
              <input
                id="tutor-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t(lang, "tutorPlaceholder")}
                className="min-w-0 flex-1 rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
              />
              <button type="submit" className="btn-primary" disabled={!input.trim()}>
                {t(lang, "send")}
              </button>
            </form>

            <p className="text-xs text-slate-500">{t(lang, "tutorDisclaimer")}</p>
          </>
        )}
      </div>

      <aside className="space-y-4">
        <section className="card">
          <p className="label">{t(lang, "suggested")}</p>
          <ul className="mt-2 space-y-2">
            {SUGGESTED_QUESTIONS[lang].map((q) => (
              <li key={q}>
                <button
                  onClick={() => send(q)}
                  disabled={!allowed}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-start text-sm hover:border-brand-500 disabled:opacity-50"
                >
                  {q}
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section className="card">
          <p className="label">{t(lang, "roleTeacher")}</p>
          {myEscalations.length === 0 ? (
            <p className="mt-2 text-sm text-slate-500">{t(lang, "noWaiting")}</p>
          ) : (
            <ul className="mt-2 space-y-3">
              {myEscalations.map((e) => (
                <li key={e.id} className="rounded-lg border border-slate-200 p-3 text-sm">
                  <p className="font-medium">{e.question}</p>
                  <p className="mt-1 text-xs text-slate-500">{shortDate(e.at)}</p>
                  {e.status === "answered" ? (
                    <p className="mt-2 rounded bg-emerald-50 px-2 py-1.5 text-emerald-900">
                      <span className="font-semibold">{t(lang, "answer")}: </span>
                      {e.answer}
                    </p>
                  ) : (
                    <p className="mt-2 text-xs text-amber-700">{t(lang, "escalationSent")}</p>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>

        <p className="text-xs text-slate-500">{t(lang, "privacyNote")}</p>
      </aside>
    </div>
  );
}
