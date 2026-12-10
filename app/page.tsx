"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import LangSwitch from "@/components/LangSwitch";
import { t, type TKey } from "@/lib/i18n";
import { ACCOUNTS } from "@/lib/seed";
import { useStore } from "@/lib/store";
import type { Account, Role } from "@/lib/types";

const GROUPS: { role: Role; ids: string[] }[] = [
  { role: "student", ids: ["s-arjun", "s-meera", "s-ravi"] },
  { role: "parent", ids: ["p-lakshmi", "p-suresh"] },
  { role: "teacher", ids: ["t-fatima"] },
];

const roleKey: Record<Role, TKey> = {
  student: "roleStudent",
  parent: "roleParent",
  teacher: "roleTeacher",
};

const homeFor = (role: Role) => (role === "student" ? "/student" : `/${role}`);

export default function SignInPage() {
  const { state, ready, me, signIn } = useStore();
  const lang = state.lang;
  const router = useRouter();

  useEffect(() => {
    if (ready && me) router.replace(homeFor(me.role));
  }, [ready, me, router]);

  function choose(account: Account) {
    signIn(account.id);
    router.push(homeFor(account.role));
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-brand-700 via-brand-600 to-slate-900 text-white">
      <header className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/star-hindis-original.png"
          alt="Star Hindis Digital School"
          width={48}
          height={48}
          className="h-10 w-10 shrink-0 sm:h-12 sm:w-12"
        />
        <div className="leading-tight">
          <p className="text-sm font-bold sm:text-base">{t(lang, "appName")}</p>
          <p className="text-xs text-white/70">{t(lang, "pilot")}</p>
        </div>
        <div className="ms-auto">
          <LangSwitch dark />
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl gap-8 px-4 pb-16 pt-6 lg:grid-cols-[1.1fr_1fr] lg:pt-14">
        <section>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/star-hindis-original.png"
            alt="Star Hindis Digital School"
            width={96}
            height={96}
            className="mb-4 h-16 w-16 sm:h-24 sm:w-24"
          />
          <p className="pill bg-white/15 text-white">{t(lang, "pilot")}</p>
          <h1 className="mt-4 text-4xl font-black leading-tight sm:text-5xl">
            {t(lang, "tagline")}
          </h1>
          <p className="mt-4 max-w-xl text-white/80">{t(lang, "heroIntro")}</p>

          <ul className="mt-8 space-y-3 text-sm text-white/90">
            {(
              [
                ["🎓", t(lang, "roleStudent"), t(lang, "navLessons")],
                ["👨‍👩‍👧", t(lang, "roleParent"), t(lang, "children")],
                ["🧑‍🏫", t(lang, "roleTeacher"), t(lang, "teacherWaiting")],
              ] as [string, string, string][]
            ).map(([icon, title, text]) => (
              <li key={title} className="flex items-start gap-3">
                <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/15">
                  {icon}
                </span>
                <span>
                  <span className="font-semibold">{title}. </span>
                  {text}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-xl border border-white/15 bg-white/10 p-4 text-xs text-white/80">
            <p>{t(lang, "privacyNote")}</p>
            <p className="mt-2">{t(lang, "aiSafetyNote")}</p>
          </div>
        </section>

        <section className="rounded-3xl bg-white p-5 text-ink shadow-xl sm:p-6">
          <h2 className="text-xl font-bold">{t(lang, "signInTitle")}</h2>
          <p className="mt-1 text-sm text-slate-600">{t(lang, "signInNote")}</p>

          <div className="mt-5 space-y-5">
            {GROUPS.map((group) => (
              <div key={group.role}>
                <p className="label">{t(lang, roleKey[group.role])}</p>
                <ul className="mt-2 space-y-2">
                  {group.ids.map((id) => {
                    const account = ACCOUNTS.find((a) => a.id === id);
                    if (!account) return null;
                    const meta =
                      account.role === "student"
                        ? `${account.classLabel} · Age ${account.age}`
                        : account.role === "teacher"
                          ? account.subjects
                          : `${account.role === "parent" ? "Guardian" : ""}`;
                    return (
                      <li key={id}>
                        <button
                          onClick={() => choose(account)}
                          className="flex w-full items-center gap-3 rounded-xl border border-slate-200 px-3 py-2.5 text-start hover:border-brand-500 hover:bg-brand-50"
                        >
                          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-slate-100 text-sm font-bold text-slate-600">
                            {account.name
                              .split(" ")
                              .map((p) => p[0])
                              .join("")}
                          </span>
                          <span className="min-w-0">
                            <span className="block truncate text-sm font-semibold">{account.name}</span>
                            <span className="block truncate text-xs text-slate-500">{meta}</span>
                          </span>
                          <span aria-hidden="true" className="ms-auto text-slate-400">→</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
