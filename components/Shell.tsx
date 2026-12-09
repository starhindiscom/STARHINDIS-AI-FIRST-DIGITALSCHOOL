"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import LangSwitch from "./LangSwitch";
import { dirFor, t, type TKey } from "@/lib/i18n";
import { useStore } from "@/lib/store";

const NAV: Record<string, { href: string; key: TKey; icon: string }[]> = {
  student: [
    { href: "/student", key: "navHome", icon: "🏠" },
    { href: "/student/lessons", key: "navLessons", icon: "📚" },
    { href: "/student/tutor", key: "navTutor", icon: "✨" },
  ],
  parent: [{ href: "/parent", key: "navParent", icon: "👨‍👩‍👧" }],
  teacher: [{ href: "/teacher", key: "navTeacher", icon: "🎓" }],
};

export default function Shell({ children }: { children: React.ReactNode }) {
  const { me, state, ready, signOut } = useStore();
  const lang = state.lang;
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (ready && !me) router.replace("/");
  }, [ready, me, router]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dirFor(lang);
  }, [lang]);

  if (!ready || !me) {
    return (
      <div className="grid min-h-screen place-items-center text-sm text-slate-500">
        Loading…
      </div>
    );
  }

  const nav = NAV[me.role];

  return (
    <div className="min-h-screen">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-3">
          <Link href={`/${me.role === "student" ? "student" : me.role}`} className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 text-sm font-bold text-white">
              SH
            </span>
            <span className="text-sm font-bold leading-tight sm:text-base">{t(lang, "appName")}</span>
          </Link>

          <div className="ms-auto flex items-center gap-3">
            <LangSwitch />
            <div className="hidden text-end sm:block">
              <p className="text-sm font-semibold leading-tight">{me.name}</p>
              <p className="text-xs text-slate-500">
                {t(lang, me.role === "student" ? "roleStudent" : me.role === "parent" ? "roleParent" : "roleTeacher")}
              </p>
            </div>
            <button
              onClick={() => {
                signOut();
                router.push("/");
              }}
              className="btn-quiet"
            >
              {t(lang, "signOut")}
            </button>
          </div>
        </div>

        {nav.length > 1 && (
          <nav className="mx-auto max-w-6xl overflow-x-auto px-4 pb-2">
            <ul className="flex gap-1">
              {nav.map((item) => {
                const active =
                  pathname === item.href ||
                  (item.href !== "/student" && pathname.startsWith(`${item.href}/`));
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium ${
                        active
                          ? "bg-brand-50 text-brand-700"
                          : "text-slate-600 hover:bg-slate-100"
                      }`}
                      aria-current={active ? "page" : undefined}
                    >
                      <span aria-hidden="true">{item.icon}</span>
                      {t(lang, item.key)}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">{children}</main>

      <footer className="mx-auto max-w-6xl px-4 pb-8 text-xs text-slate-500">
        <p className="rounded-xl border border-slate-200 bg-white p-3">{t(lang, "aiSafetyNote")}</p>
      </footer>
    </div>
  );
}
