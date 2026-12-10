export type AngleKind = "acute" | "right" | "obtuse" | "straight" | "reflex" | "full";

/** The explorer never shows an angle outside this range. */
export const ANGLE_MIN = 5;
export const ANGLE_MAX = 360;

/**
 * True only for a real angle inside the range the explorer can show.
 * 0°, negative values, NaN and Infinity are not angles, so they are rejected.
 */
export function isValidAngle(degrees: number): boolean {
  return Number.isFinite(degrees) && degrees >= ANGLE_MIN && degrees <= ANGLE_MAX;
}

/** Keep a degree value inside the range the explorer can draw. */
export function clampDegrees(degrees: number): number {
  if (!Number.isFinite(degrees)) return ANGLE_MIN;
  return Math.min(ANGLE_MAX, Math.max(ANGLE_MIN, degrees));
}

/**
 * Name an angle in degrees, or return null when the value is not a valid angle.
 *
 * The order of the checks is part of the contract: 90 is a right angle and 180
 * is straight, but 90.1 and 180.1 are not.
 */
export function classifyAngle(degrees: number): AngleKind | null {
  if (!isValidAngle(degrees)) return null;
  if (degrees >= 360) return "full";
  if (degrees > 180) return "reflex";
  if (degrees === 180) return "straight";
  if (degrees > 90) return "obtuse";
  if (degrees === 90) return "right";
  return "acute";
}
