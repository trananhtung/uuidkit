// Precomputed byte → 2-char hex for fast stringify.
const BYTE_TO_HEX = /* @__PURE__ */ (() => {
  const table = new Array<string>(256);
  for (let i = 0; i < 256; i++) table[i] = (i + 0x100).toString(16).slice(1);
  return table;
})();

/** The all-zero UUID. */
export const NIL = "00000000-0000-0000-0000-000000000000";
/** The all-ones UUID. */
export const MAX = "ffffffff-ffff-ffff-ffff-ffffffffffff";

/**
 * Format 16 bytes as a canonical UUID string (`8-4-4-4-12`).
 *
 * ```ts
 * stringify(new Uint8Array(16)); // "00000000-0000-0000-0000-000000000000"
 * ```
 */
export function stringify(bytes: Uint8Array): string {
  if (bytes.length < 16) throw new TypeError("stringify: need at least 16 bytes");
  const h = BYTE_TO_HEX;
  return (
    h[bytes[0]!]! +
    h[bytes[1]!]! +
    h[bytes[2]!]! +
    h[bytes[3]!]! +
    "-" +
    h[bytes[4]!]! +
    h[bytes[5]!]! +
    "-" +
    h[bytes[6]!]! +
    h[bytes[7]!]! +
    "-" +
    h[bytes[8]!]! +
    h[bytes[9]!]! +
    "-" +
    h[bytes[10]!]! +
    h[bytes[11]!]! +
    h[bytes[12]!]! +
    h[bytes[13]!]! +
    h[bytes[14]!]! +
    h[bytes[15]!]!
  );
}

/**
 * Parse a UUID string into its 16 bytes.
 *
 * ```ts
 * parse("00000000-0000-0000-0000-000000000000"); // Uint8Array(16)
 * ```
 */
export function parse(uuid: string): Uint8Array {
  const hex = uuid.replace(/-/g, "");
  if (hex.length !== 32 || /[^0-9a-f]/i.test(hex)) {
    throw new TypeError(`parse: invalid UUID "${uuid}"`);
  }
  const bytes = new Uint8Array(16);
  for (let i = 0; i < 16; i++) bytes[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  return bytes;
}
