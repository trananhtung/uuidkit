import { stringify } from "./bytes.js";

function randomBytes(size: number): Uint8Array {
  return crypto.getRandomValues(new Uint8Array(size));
}

/**
 * Generate a random **UUID v4** (RFC 9562) using the Web Crypto RNG. Works the
 * same in Node 18+, Deno, Bun, and browsers.
 *
 * ```ts
 * v4(); // "f47ac10b-58cc-4372-a567-0e02b2c3d479"
 * ```
 */
export function v4(): string {
  const bytes = randomBytes(16);
  bytes[6] = (bytes[6]! & 0x0f) | 0x40; // version 4
  bytes[8] = (bytes[8]! & 0x3f) | 0x80; // variant 10
  return stringify(bytes);
}

/**
 * Generate a **UUID v7** (RFC 9562): a 48-bit Unix-millisecond timestamp followed
 * by random bits. UUID v7 values are **time-ordered**, so they sort by creation
 * time and make excellent database primary keys.
 *
 * ```ts
 * v7(); // "018f8e7a-1c2d-7abc-8def-0123456789ab"
 * ```
 *
 * Pass `timestamp` to pin the time component (e.g. for tests).
 */
export function v7(timestamp: number = Date.now()): string {
  const bytes = randomBytes(16);

  // 48-bit big-endian millisecond timestamp.
  bytes[0] = Math.floor(timestamp / 2 ** 40) & 0xff;
  bytes[1] = Math.floor(timestamp / 2 ** 32) & 0xff;
  bytes[2] = Math.floor(timestamp / 2 ** 24) & 0xff;
  bytes[3] = Math.floor(timestamp / 2 ** 16) & 0xff;
  bytes[4] = Math.floor(timestamp / 2 ** 8) & 0xff;
  bytes[5] = timestamp & 0xff;

  bytes[6] = (bytes[6]! & 0x0f) | 0x70; // version 7
  bytes[8] = (bytes[8]! & 0x3f) | 0x80; // variant 10
  return stringify(bytes);
}
