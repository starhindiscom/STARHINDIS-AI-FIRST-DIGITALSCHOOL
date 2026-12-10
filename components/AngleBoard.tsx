"use client";

import { useId, useState } from "react";
import { ANGLE_MAX, ANGLE_MIN, classifyAngle, type AngleKind } from "@/lib/angles";
import { t } from "@/lib/i18n";
import { useStore } from "@/lib/store";
import type { Lang } from "@/lib/types";

const KIND_KEY = {
  acute: "angleAcute",
  right: "angleRight",
  obtuse: "angleObtuse",
  straight: "angleStraight",
  reflex: "angleReflex",
  full: "angleFullTurn",
} as const satisfies Record<AngleKind, string>;

const EXAMPLE_DEGREES = [45, 90, 135, 180, 250];
const PRESET_DEGREES = [45, 90, 135, 180, 250];
const MIN = ANGLE_MIN;
const MAX = ANGLE_MAX;

const toRad = (d: number) => (d * Math.PI) / 180;

/** A simple angle drawing. Only the size changes, so the shape is easy to compare. */
function AngleFigure({ degrees, label }: { degrees: number; label?: string }) {
  const vx = 64;
  const vy = 84;
  const arm = 46;
  const arc = 28;
  const at = (deg: number, r: number) =>
    `${Math.round((vx + Math.cos(toRad(deg)) * r) * 100) / 100},${
      Math.round((vy - Math.sin(toRad(deg)) * r) * 100) / 100
    }`;
  const steps = Math.max(2, Math.round(degrees / 4));
  const arcPoints = Array.from({ length: steps + 1 }, (_, i) =>
    at((degrees * i) / steps, arc),
  ).join(" ");

  return (
    <svg
      viewBox="0 0 128 140"
      className="h-28 w-auto"
      role={label ? "img" : "presentation"}
      aria-label={label}
      focusable="false"
    >
      <circle cx={vx} cy={vy} r={arc + 12} fill="none" stroke="#e2e8f0" strokeDasharray="2 4" />
      <line
        x1={vx}
        y1={vy}
        x2={vx + arm}
        y2={vy}
        stroke="#334155"
        strokeWidth={2.5}
        strokeLinecap="round"
      />
      <line
        x1={vx}
        y1={vy}
        x2={vx + Math.cos(toRad(degrees)) * arm}
        y2={vy - Math.sin(toRad(degrees)) * arm}
        stroke="#4f46e5"
        strokeWidth={2.5}
        strokeLinecap="round"
      />
      <polyline points={arcPoints} fill="none" stroke="#f59e0b" strokeWidth={2} />
      <circle cx={vx} cy={vy} r={3} fill="#334155" />
    </svg>
  );
}

export default function AngleBoard() {
  const { state } = useStore();
  const lang: Lang = state.lang;
  const [degrees, setDegrees] = useState(120);
  const sliderId = useId();
  const kind = classifyAngle(degrees);
  // The slider and the presets stay inside the valid range, so the name is
  // always present here; the fallback guards the type only.
  const kindName = kind ? t(lang, KIND_KEY[kind]) : "";

  const set = (value: number) => setDegrees(Math.min(MAX, Math.max(MIN, value)));

  return (
    <div className="space-y-5">
      <section className="card" aria-labelledby="angle-explorer-title">
        <h2 id="angle-explorer-title" className="text-lg font-bold">
          {t(lang, "angleExplorer")}
        </h2>
        <p className="mt-1 text-sm text-slate-600">{t(lang, "angleExplorerHint")}</p>

        <div className="mt-4 grid items-center gap-4 sm:grid-cols-[160px_1fr]">
          <AngleFigure degrees={degrees} />

          <div>
            <div aria-live="polite" aria-atomic="true">
              <p className="text-3xl font-bold tabular-nums">{degrees}°</p>
              <p className="mt-1">
                <span className="pill bg-brand-50 text-brand-700">{kindName}</span>
              </p>
            </div>

            <label htmlFor={sliderId} className="label mt-4 block">
              {t(lang, "degreesLabel")}
            </label>
            <input
              id={sliderId}
              type="range"
              min={MIN}
              max={MAX}
              step={5}
              value={degrees}
              aria-valuetext={kindName ? `${degrees}° ${kindName}` : `${degrees}°`}
              onChange={(event) => setDegrees(Number(event.target.value))}
              className="mt-1 w-full accent-indigo-600"
            />

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button type="button" onClick={() => set(degrees - 15)} className="btn-quiet text-xs">
                −15° <span className="sr-only">{t(lang, "angleSmaller")}</span>
              </button>
              <button type="button" onClick={() => set(degrees + 15)} className="btn-quiet text-xs">
                +15° <span className="sr-only">{t(lang, "angleLarger")}</span>
              </button>

              <span className="mx-1 text-xs text-slate-400" aria-hidden="true">
                |
              </span>
              <span className="text-xs text-slate-500">{t(lang, "quickPick")}:</span>
              {PRESET_DEGREES.map((deg) => (
                <button
                  key={deg}
                  type="button"
                  onClick={() => set(deg)}
                  aria-pressed={degrees === deg}
                  className={`pill border ${
                    degrees === deg
                      ? "border-brand-600 bg-brand-50 text-brand-700"
                      : "border-slate-300 bg-white text-slate-700"
                  }`}
                >
                  {deg}°
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="card" aria-labelledby="angle-types-title">
        <h2 id="angle-types-title" className="text-lg font-bold">
          {t(lang, "angleExamples")}
        </h2>
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
          {EXAMPLE_DEGREES.map((deg) => {
            const exampleKind = classifyAngle(deg);
            if (!exampleKind) return null;
            return (
              <li key={deg} className="rounded-xl border border-slate-200 p-2 text-center">
                <AngleFigure
                  degrees={deg}
                  label={t(lang, "angleFigure", {
                    deg: String(deg),
                    kind: t(lang, KIND_KEY[exampleKind]),
                  })}
                />
                <p className="mt-1 text-xs font-semibold tabular-nums">{deg}°</p>
                <p className="text-xs text-slate-600">{t(lang, KIND_KEY[exampleKind])}</p>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
