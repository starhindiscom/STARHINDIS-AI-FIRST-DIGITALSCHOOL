import { describe, expect, it } from "vitest";
import {
  ANGLE_MAX,
  ANGLE_MIN,
  classifyAngle,
  clampDegrees,
  isValidAngle,
} from "../lib/angles";

describe("classifyAngle boundaries", () => {
  // The seven values the reviewer asked for, in order.
  it.each([
    [5, "acute"],
    [90, "right"],
    [95, "obtuse"],
    [180, "straight"],
    [185, "reflex"],
    [355, "reflex"],
    [360, "full"],
  ] as const)("classifies %d° as %s", (degrees, kind) => {
    expect(classifyAngle(degrees)).toBe(kind);
  });

  it.each([
    [5.1, "acute"],
    [45, "acute"],
    [89, "acute"],
    [89.9, "acute"],
    [90.1, "obtuse"],
    [179, "obtuse"],
    [179.9, "obtuse"],
    [180.1, "reflex"],
    [270, "reflex"],
    [359, "reflex"],
    [359.9, "reflex"],
  ] as const)("classifies %d° as %s", (degrees, kind) => {
    expect(classifyAngle(degrees)).toBe(kind);
  });
});

describe("classifyAngle rejects values that are not angles", () => {
  // 0°, negatives, values below 5°, values above 360°, NaN and Infinity are
  // outside the supported range. They get no angle type at all.
  it.each([0, -1, -45, 4, 4.9, 0.5, 360.1, 400, 720])("returns null for %d°", (degrees) => {
    expect(classifyAngle(degrees)).toBeNull();
  });

  it.each([Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY])(
    "returns null for the non-finite value %s",
    (degrees) => {
      expect(classifyAngle(degrees)).toBeNull();
    },
  );
});

describe("isValidAngle", () => {
  it("accepts the supported range only", () => {
    expect(isValidAngle(5)).toBe(true);
    expect(isValidAngle(180)).toBe(true);
    expect(isValidAngle(360)).toBe(true);
    expect(isValidAngle(4.99)).toBe(false);
    expect(isValidAngle(360.01)).toBe(false);
    expect(isValidAngle(0)).toBe(false);
    expect(isValidAngle(-90)).toBe(false);
    expect(isValidAngle(Number.NaN)).toBe(false);
    expect(isValidAngle(Number.POSITIVE_INFINITY)).toBe(false);
  });
});

describe("clampDegrees", () => {
  it("keeps values inside the slider range", () => {
    expect(clampDegrees(ANGLE_MIN - 100)).toBe(ANGLE_MIN);
    expect(clampDegrees(ANGLE_MAX + 100)).toBe(ANGLE_MAX);
    expect(clampDegrees(120)).toBe(120);
  });

  it("falls back to the minimum for a broken number", () => {
    expect(clampDegrees(Number.NaN)).toBe(ANGLE_MIN);
  });

  it("always returns a value that can be classified", () => {
    for (const value of [Number.NaN, -90, 0, 1000, Number.POSITIVE_INFINITY]) {
      expect(classifyAngle(clampDegrees(value))).not.toBeNull();
    }
  });
});
