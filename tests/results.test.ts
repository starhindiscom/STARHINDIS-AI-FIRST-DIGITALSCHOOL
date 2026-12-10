import { describe, expect, it } from "vitest";
import {
  applyResult,
  isBetterResult,
  migrateResults,
  resultPercent,
  shouldReplace,
} from "../lib/results";
import type { QuizResult } from "../lib/types";

const at = (day: number) => new Date(Date.UTC(2026, 11, day, 9, 0, 0)).toISOString();

const result = (over: Partial<QuizResult> = {}): QuizResult => ({
  id: "r1",
  studentId: "s-arjun",
  lessonId: "math-angles",
  score: 2,
  total: 6,
  at: at(1),
  ...over,
});

describe("resultPercent", () => {
  it("converts a score to a percentage of the questions asked", () => {
    expect(resultPercent(2, 3)).toBeCloseTo(66.67, 1);
    expect(resultPercent(4, 6)).toBeCloseTo(66.67, 1);
    expect(resultPercent(6, 6)).toBe(100);
    expect(resultPercent(0, 6)).toBe(0);
  });

  it("never returns NaN or Infinity for broken data", () => {
    expect(resultPercent(1, 0)).toBe(0);
    expect(resultPercent(1, -3)).toBe(0);
    expect(resultPercent(Number.NaN, 6)).toBe(0);
    expect(resultPercent(2, Number.POSITIVE_INFINITY)).toBe(0);
    expect(resultPercent(9, 6)).toBe(100);
  });
});

describe("isBetterResult compares percentages, not raw scores", () => {
  it("keeps 2 of 3 over 3 of 6", () => {
    expect(isBetterResult({ score: 3, total: 6 }, { score: 2, total: 3 })).toBe(false);
  });

  it("accepts 5 of 6 over 2 of 3", () => {
    expect(isBetterResult({ score: 5, total: 6 }, { score: 2, total: 3 })).toBe(true);
  });

  it("treats equal percentages as no improvement", () => {
    expect(isBetterResult({ score: 4, total: 6 }, { score: 2, total: 3 })).toBe(false);
    expect(isBetterResult({ score: 3, total: 6 }, { score: 3, total: 6 })).toBe(false);
  });
});

describe("shouldReplace: equal percentages use the newer date", () => {
  it("replaces an older attempt with the same percentage", () => {
    expect(
      shouldReplace(
        { score: 4, total: 6, at: at(5) },
        { score: 2, total: 3, at: at(2) },
      ),
    ).toBe(true);
  });

  it("keeps the stored attempt when the equal attempt is older", () => {
    expect(
      shouldReplace(
        { score: 2, total: 3, at: at(2) },
        { score: 4, total: 6, at: at(5) },
      ),
    ).toBe(false);
  });

  it("keeps the stored attempt when the dates are the same", () => {
    expect(
      shouldReplace(
        { score: 4, total: 6, at: at(5) },
        { score: 2, total: 3, at: at(5) },
      ),
    ).toBe(false);
  });

  it("lets a higher percentage win even when it is older", () => {
    expect(
      shouldReplace(
        { score: 5, total: 6, at: at(1) },
        { score: 1, total: 6, at: at(9) },
      ),
    ).toBe(true);
  });

  it("lets a lower percentage lose even when it is newer", () => {
    expect(
      shouldReplace(
        { score: 1, total: 6, at: at(9) },
        { score: 5, total: 6, at: at(1) },
      ),
    ).toBe(false);
  });

  it("never replaces a dated record with an equal attempt that has a broken date", () => {
    expect(
      shouldReplace({ score: 2, total: 3, at: "not a date" }, { score: 4, total: 6, at: at(2) }),
    ).toBe(false);
  });

  it("never replaces a pre-1970 record with an equal attempt that has a broken date", () => {
    const old = "1969-12-31T09:00:00.000Z";
    expect(
      shouldReplace({ score: 2, total: 3, at: "not a date" }, { score: 4, total: 6, at: old }),
    ).toBe(false);
    expect(
      shouldReplace({ score: 4, total: 6, at: old }, { score: 2, total: 3, at: "not a date" }),
    ).toBe(true);
  });

  it("keeps the stored record when both dates are broken", () => {
    expect(
      shouldReplace({ score: 4, total: 6, at: "bad" }, { score: 2, total: 3, at: "worse" }),
    ).toBe(false);
  });
});

describe("migrateResults on existing localStorage records", () => {
  it("keeps legacy 3-question results with their own total", () => {
    const migrated = migrateResults([
      { id: "old1", studentId: "s-arjun", lessonId: "math-fractions", score: 2, total: 3, at: at(2) },
    ]);
    expect(migrated).toEqual([
      { id: "old1", studentId: "s-arjun", lessonId: "math-fractions", score: 2, total: 3, at: at(2) },
    ]);
    expect(resultPercent(migrated[0].score, migrated[0].total)).toBeCloseTo(66.67, 1);
  });

  it("keeps the highest percentage when old data holds two attempts", () => {
    const migrated = migrateResults([
      { id: "a", studentId: "s-arjun", lessonId: "math-angles", score: 3, total: 6, at: at(3) },
      { id: "b", studentId: "s-arjun", lessonId: "math-angles", score: 2, total: 3, at: at(2) },
    ]);
    expect(migrated).toHaveLength(1);
    expect(migrated[0].id).toBe("b");
    expect(migrated[0].total).toBe(3);
  });

  it("keeps the higher percentage whatever the order", () => {
    const migrated = migrateResults([
      { id: "b", studentId: "s-arjun", lessonId: "math-angles", score: 2, total: 3, at: at(2) },
      { id: "a", studentId: "s-arjun", lessonId: "math-angles", score: 5, total: 6, at: at(3) },
    ]);
    expect(migrated).toHaveLength(1);
    expect(migrated[0].score).toBe(5);
    expect(migrated[0].total).toBe(6);
  });

  it("keeps separate students and lessons apart", () => {
    const migrated = migrateResults([
      { studentId: "s-arjun", lessonId: "math-angles", score: 2, total: 6, at: at(2) },
      { studentId: "s-meera", lessonId: "math-angles", score: 5, total: 6, at: at(3) },
      { studentId: "s-arjun", lessonId: "math-fractions", score: 2, total: 3, at: at(4) },
    ]);
    expect(migrated).toHaveLength(3);
  });

  it("drops records that cannot give a percentage", () => {
    const migrated = migrateResults([
      null,
      "nonsense",
      42,
      {},
      { studentId: "s-arjun", lessonId: "math-angles" },
      { studentId: "s-arjun", lessonId: "math-angles", score: 3, total: 0 },
      { studentId: "s-arjun", lessonId: "math-angles", score: 3, total: -6 },
    ]);
    expect(migrated).toEqual([]);
  });

  it("repairs partial records instead of throwing", () => {
    const migrated = migrateResults([
      { studentId: "s-ravi", lessonId: "math-angles", score: 9, total: 6 },
    ]);
    expect(migrated).toHaveLength(1);
    expect(migrated[0].score).toBe(6);
    expect(migrated[0].id).toBe("r-s-ravi-math-angles");
    expect(migrated[0].at).toBe("1970-01-01T00:00:00.000Z");
  });

  it("keeps the newest attempt when two old records have the same percentage", () => {
    const migrated = migrateResults([
      { id: "older", studentId: "s-arjun", lessonId: "math-angles", score: 2, total: 3, at: at(2) },
      { id: "newer", studentId: "s-arjun", lessonId: "math-angles", score: 4, total: 6, at: at(6) },
    ]);
    expect(migrated).toHaveLength(1);
    expect(migrated[0].id).toBe("newer");
    expect(migrated[0].at).toBe(at(6));
  });

  it("keeps a pre-1970 attempt over an equal attempt with a broken date", () => {
    const migrated = migrateResults([
      { id: "broken", studentId: "s-arjun", lessonId: "math-angles", score: 4, total: 6, at: "not a date" },
      { id: "old", studentId: "s-arjun", lessonId: "math-angles", score: 2, total: 3, at: "1969-12-31T09:00:00.000Z" },
    ]);
    expect(migrated).toHaveLength(1);
    expect(migrated[0].id).toBe("old");
    expect(migrated[0].at).toBe("1969-12-31T09:00:00.000Z");
  });

  it("returns an empty history for a missing or broken array", () => {
    expect(migrateResults(undefined)).toEqual([]);
    expect(migrateResults(null)).toEqual([]);
    expect(migrateResults({ results: [] })).toEqual([]);
  });
});

describe("quiz retries", () => {
  it("adds the first attempt", () => {
    const next = applyResult([], result());
    expect(next).toHaveLength(1);
  });

  it("does not replace a better older percentage with a worse new one", () => {
    const existing = [result({ id: "r1", score: 2, total: 3 })];
    const next = applyResult(existing, result({ id: "r2", score: 3, total: 6 }));
    expect(next).toBe(existing);
    expect(next[0].score).toBe(2);
    expect(next[0].total).toBe(3);
  });

  it("replaces a worse attempt and keeps one record", () => {
    const existing = [result({ id: "r1", score: 2, total: 3 })];
    const next = applyResult(existing, result({ id: "r2", score: 5, total: 6, at: at(5) }));
    expect(next).toHaveLength(1);
    expect(next[0].score).toBe(5);
    expect(next[0].id).toBe("r1");
    expect(next[0].at).toBe(at(5));
  });

  it("removes duplicates that were never migrated", () => {
    const messy = [
      result({ id: "a", score: 1, total: 6 }),
      result({ id: "b", score: 4, total: 6 }),
      result({ id: "c", score: 2, total: 6 }),
    ];
    const next = applyResult(messy, result({ id: "d", score: 3, total: 6 }));
    expect(next).toHaveLength(1);
    expect(next[0].score).toBe(4);
  });

  it("removes duplicates and keeps the new best attempt", () => {
    const messy = [
      result({ id: "a", score: 1, total: 6 }),
      result({ id: "b", score: 2, total: 6 }),
    ];
    const next = applyResult(messy, result({ id: "c", score: 5, total: 6, at: at(6) }));
    expect(next).toHaveLength(1);
    expect(next[0].score).toBe(5);
    expect(next[0].at).toBe(at(6));
  });

  it("leaves other lessons and students untouched when it removes duplicates", () => {
    const messy = [
      result({ id: "a", score: 1, total: 6 }),
      result({ id: "b", score: 2, total: 6 }),
      result({ id: "x", lessonId: "math-fractions", score: 2, total: 3 }),
      result({ id: "y", studentId: "s-meera", score: 5, total: 6 }),
    ];
    const next = applyResult(messy, result({ id: "c", score: 3, total: 6 }));
    expect(next).toHaveLength(3);
    expect(next.filter((r) => r.id === "x" || r.id === "y")).toHaveLength(2);
    expect(next.filter((r) => r.studentId === "s-arjun" && r.lessonId === "math-angles")).toHaveLength(1);
    expect(next.find((r) => r.studentId === "s-arjun" && r.lessonId === "math-angles")?.score).toBe(3);
  });

  it("replaces an equal percentage from an earlier date and keeps one record", () => {
    const existing = [result({ id: "r1", score: 2, total: 3, at: at(2) })];
    const next = applyResult(existing, result({ id: "r2", score: 4, total: 6, at: at(6) }));
    expect(next).toHaveLength(1);
    expect(next[0].id).toBe("r1");
    expect(next[0].score).toBe(4);
    expect(next[0].total).toBe(6);
    expect(next[0].at).toBe(at(6));
  });

  it("keeps the stored date when an equal attempt is older", () => {
    const existing = [result({ id: "r1", score: 4, total: 6, at: at(6) })];
    const next = applyResult(existing, result({ id: "r2", score: 2, total: 3, at: at(2) }));
    expect(next).toBe(existing);
    expect(next[0].at).toBe(at(6));
  });

  it("cannot be inflated by submitting the same quiz many times", () => {
    let results = applyResult([], result({ id: "r1", score: 4, total: 6 }));
    results = applyResult(results, result({ id: "r2", score: 2, total: 6 }));
    results = applyResult(results, result({ id: "r3", score: 1, total: 6 }));
    results = applyResult(results, result({ id: "r4", score: 4, total: 6 }));
    expect(results).toHaveLength(1);
    expect(results[0].score).toBe(4);
  });

  it("follows a full retry sequence across both quiz lengths", () => {
    let results = applyResult([], result({ id: "r1", score: 1, total: 3 }));
    // 33% -> 50%: the new 6-question quiz wins.
    results = applyResult(results, result({ id: "r2", score: 3, total: 6 }));
    expect(resultPercent(results[0].score, results[0].total)).toBe(50);
    // 50% -> 67%: a better retry replaces it.
    results = applyResult(results, result({ id: "r3", score: 4, total: 6 }));
    expect(resultPercent(results[0].score, results[0].total)).toBeCloseTo(66.67, 1);
    // 67% -> 50%: a worse retry is ignored.
    results = applyResult(results, result({ id: "r4", score: 3, total: 6 }));
    expect(results[0].score).toBe(4);
    expect(results).toHaveLength(1);
  });
});
