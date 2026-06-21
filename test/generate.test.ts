import { describe, it, expect } from "vitest";
import { v4, v7, validate, version, parse } from "../src/index.js";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

describe("v4", () => {
  it("produces a valid version-4 UUID", () => {
    const id = v4();
    expect(UUID_RE.test(id)).toBe(true);
    expect(validate(id)).toBe(true);
    expect(version(id)).toBe(4);
    expect(id[14]).toBe("4"); // version nibble
    expect("89ab").toContain(id[19]); // variant nibble
  });

  it("is effectively unique", () => {
    const seen = new Set<string>();
    for (let i = 0; i < 50_000; i++) seen.add(v4());
    expect(seen.size).toBe(50_000);
  });
});

describe("v7", () => {
  it("produces a valid version-7 UUID", () => {
    const id = v7();
    expect(UUID_RE.test(id)).toBe(true);
    expect(validate(id)).toBe(true);
    expect(version(id)).toBe(7);
    expect("89ab").toContain(id[19]);
  });

  it("encodes the timestamp in the high 48 bits", () => {
    const ts = 0x0192_3456_789a; // arbitrary 48-bit value
    const bytes = parse(v7(ts));
    const decoded =
      bytes[0]! * 2 ** 40 +
      bytes[1]! * 2 ** 32 +
      bytes[2]! * 2 ** 24 +
      bytes[3]! * 2 ** 16 +
      bytes[4]! * 2 ** 8 +
      bytes[5]!;
    expect(decoded).toBe(ts);
  });

  it("sorts lexicographically by time", () => {
    const a = v7(1000);
    const b = v7(2000);
    const c = v7(3000);
    expect([c, a, b].sort()).toEqual([a, b, c]);
  });

  it("is unique within the same millisecond", () => {
    const seen = new Set<string>();
    for (let i = 0; i < 10_000; i++) seen.add(v7(123456));
    expect(seen.size).toBe(10_000);
  });
});
