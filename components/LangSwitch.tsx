"use client";

import { LANGUAGES } from "@/lib/i18n";
import { useStore } from "@/lib/store";
import type { Lang } from "@/lib/types";

export default function LangSwitch({ dark = false }: { dark?: boolean }) {
  const { state, setLang } = useStore();

  return (
    <label className="inline-flex items-center gap-2">
      <span className="sr-only">Language</span>
      <span aria-hidden="true" className="text-base">🌐</span>
      <select
        value={state.lang}
        onChange={(e) => setLang(e.target.value as Lang)}
        className={`rounded-lg border px-2 py-1.5 text-sm font-medium ${
          dark
            ? "border-white/20 bg-white/10 text-white"
            : "border-slate-300 bg-white text-slate-700"
        }`}
      >
        {LANGUAGES.map((l) => (
          <option key={l.code} value={l.code} className="text-ink">
            {l.native}
          </option>
        ))}
      </select>
    </label>
  );
}
