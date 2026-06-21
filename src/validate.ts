import { NIL, MAX } from "./bytes.js";

// Versioned UUID: version 1–8, variant 8/9/a/b.
const VERSIONED_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

/**
 * Validate a UUID string. Accepts versions 1–8 (correct variant bits) plus the
 * special NIL and MAX UUIDs. Case-insensitive.
 *
 * ```ts
 * validate("f47ac10b-58cc-4372-a567-0e02b2c3d479"); // true
 * validate("not-a-uuid");                            // false
 * ```
 */
export function validate(uuid: unknown): uuid is string {
  if (typeof uuid !== "string") return false;
  const lower = uuid.toLowerCase();
  return lower === NIL || lower === MAX || VERSIONED_RE.test(uuid);
}

/**
 * Return a UUID's version digit (`1`–`8`), `0` for NIL, or `null` if the string
 * is not a valid UUID.
 *
 * ```ts
 * version("018f8e7a-1c2d-7abc-8def-0123456789ab"); // 7
 * ```
 */
export function version(uuid: string): number | null {
  if (!validate(uuid)) return null;
  return parseInt(uuid[14]!, 16);
}
