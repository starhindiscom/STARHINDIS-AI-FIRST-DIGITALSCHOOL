import type { QuizResult } from "./types";

/**
 * A result as a percentage of the questions actually asked.
 *
 * The old fractions quiz had 3 questions and the angles quiz has 6, so a raw
 * score cannot be compared across quizes. Every comparison uses this value.
 * A total of 0 (corrupt or very old data) gives 0, never NaN or Infinity.
 */
export function resultPercent(score: number, total: number): number {
  if (!Number.isFinite(score) || !Number.isFinite(total) || total <= 0) return 0;
  const percent = (score / total) * 100;
  if (!Number.isFinite(percent)) return 0;
  return Math.min(100, Math.max(0, percent));
}

/** True when the candidate attempt beats the stored attempt by percentage. */
export function isBetterResult(
  candidate: Pick<QuizResult, "score" | "total">,
  existing: Pick<QuizResult, "score" | "total">,
): boolean {
  return resultPercent(candidate.score, candidate.total) > resultPercent(existing.score, existing.total);
}

/**
 * The date of an attempt as a number, or the oldest possible date.
 *
 * A missing or broken date is not 1970: a valid date can be before 1970, and a
 * broken date must lose to every valid date, including an old one. Two broken
 * dates tie, so the stored record stays.
 */
function timeOf(result: Pick<QuizResult, "at">): number {
  const parsed = Date.parse(result.at);
  return Number.isFinite(parsed) ? parsed : Number.NEGATIVE_INFINITY;
}

/**
 * True when the candidate attempt should replace the stored attempt.
 *
 * A higher percentage always wins. When the two attempts have the same
 * percentage, the more recent attempt wins, so the shown date is the date of
 * the last time the student matched their best result. A missing or broken
 * date counts as the oldest possible date and never replaces a dated record.
 */
export function shouldReplace(
  candidate: Pick<QuizResult, "score" | "total" | "at">,
  existing: Pick<QuizResult, "score" | "total" | "at">,
): boolean {
  const candidatePercent = resultPercent(candidate.score, candidate.total);
  const existingPercent = resultPercent(existing.score, existing.total);
  if (candidatePercent > existingPercent) return true;
  if (candidatePercent < existingPercent) return false;
  return timeOf(candidate) > timeOf(existing);
}

function toCount(value: unknown): number {
  if (typeof value !== "number" || !Number.isFinite(value)) return 0;
  return Math.max(0, Math.round(value));
}

function toTimestamp(value: unknown): string {
  if (typeof value === "string") {
    const parsed = Date.parse(value);
    if (!Number.isNaN(parsed)) return new Date(parsed).toISOString();
  }
  return new Date(0).toISOString();
}

/**
 * Turn one stored record into a safe result. Records without a usable total
 * cannot produce a percentage, so they are dropped instead of counted as 0%.
 */
export function migrateResult(raw: unknown): QuizResult | null {
  if (!raw || typeof raw !== "object") return null;
  const record = raw as Record<string, unknown>;
  if (typeof record.studentId !== "string" || record.studentId === "") return null;
  if (typeof record.lessonId !== "string" || record.lessonId === "") return null;

  const total = toCount(record.total);
  if (total <= 0) return null;
  const score = Math.min(total, toCount(record.score));

  return {
    id:
      typeof record.id === "string" && record.id !== ""
        ? record.id
        : `r-${record.studentId}-${record.lessonId}`,
    studentId: record.studentId,
    lessonId: record.lessonId,
    score,
    total,
    at: toTimestamp(record.at),
  };
}

function attemptOf(entry: { result: QuizResult; at: string }): Pick<QuizResult, "score" | "total" | "at"> {
  return { score: entry.result.score, total: entry.result.total, at: entry.at };
}

/**
 * Migrate a stored results array. When old code stored more than one attempt
 * for the same student and lesson, only the highest percentage survives.
 */
export function migrateResults(raw: unknown): QuizResult[] {
  if (!Array.isArray(raw)) return [];
  // Keep the date as stored, because migration replaces a broken date with
  // 1970 and that would hide the broken date from the comparison.
  const best = new Map<string, { result: QuizResult; at: string }>();
  for (const item of raw) {
    const result = migrateResult(item);
    if (!result) continue;
    const key = `${result.studentId}::${result.lessonId}`;
    const stored = item as Record<string, unknown>;
    const candidate = { result, at: typeof stored.at === "string" ? stored.at : "" };
    const current = best.get(key);
    if (!current || shouldReplace(attemptOf(candidate), attemptOf(current))) {
      best.set(key, candidate);
    }
  }
  return [...best.values()]
    .map((entry) => entry.result)
    .sort((a, b) => timeOf(b) - timeOf(a));
}

/**
 * Add one attempt to the history. A retry keeps the best percentage only, so
 * submitting again can neither lower nor inflate the record.
 *
 * The input is not assumed to be clean: if the array already holds more than
 * one attempt for this student and lesson, the duplicates are removed and only
 * the best one stays, even when the new attempt is not an improvement.
 */
export function applyResult(results: QuizResult[], incoming: QuizResult): QuizResult[] {
  const matches = (r: QuizResult) =>
    r.studentId === incoming.studentId && r.lessonId === incoming.lessonId;
  const sameLesson = results.filter(matches);
  if (sameLesson.length === 0) return [incoming, ...results];

  const best = sameLesson.reduce((acc, r) => (shouldReplace(r, acc) ? r : acc));
  const improved = shouldReplace(incoming, best);
  // One clean record and no improvement: keep the array as it is.
  if (sameLesson.length === 1 && !improved) return results;

  const winner: QuizResult = improved ? { ...incoming, id: best.id } : best;
  const next: QuizResult[] = [];
  for (const r of results) {
    if (!matches(r)) next.push(r);
    else if (r === best) next.push(winner);
  }
  return next;
}
