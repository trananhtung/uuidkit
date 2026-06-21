import { describe, it, expect } from "vitest";
import { validate, version, parse, stringify, NIL, MAX, v4 } from "../src/index.js";

describe("validate", () => {
  it("accepts valid versioned UUIDs (case-insensitive)", () => {
    expect(validate("f47ac10b-58cc-4372-a567-0e02b2c3d479")).toBe(true);
    expect(validate("F47AC10B-58CC-4372-A567-0E02B2C3D479")).toBe(true);
  });

  it("accepts NIL and MAX", () => {
    expect(validate(NIL)).toBe(true);
    expect(validate(MAX)).toBe(true);
  });

  it("rejects malformed strings and non-strings", () => {
    expect(validate("not-a-uuid")).toBe(false);
    expect(validate("f47ac10b58cc4372a5670e02b2c3d479")).toBe(false); // no dashes
    expect(validate("f47ac10b-58cc-9372-a567-0e02b2c3d479")).toBe(false); // version 9
    expect(validate("f47ac10b-58cc-4372-c567-0e02b2c3d479")).toBe(false); // bad variant
    expect(validate(123)).toBe(false);
    expect(validate(null)).toBe(false);
  });
});

describe("version", () => {
  it("extracts the version digit", () => {
    expect(version(v4())).toBe(4);
    expect(version("018f8e7a-1c2d-7abc-8def-0123456789ab")).toBe(7);
    expect(version(NIL)).toBe(0);
  });

  it("returns null for invalid input", () => {
    expect(version("nope")).toBeNull();
  });
});

describe("parse / stringify", () => {
  it("round-trips", () => {
    const id = v4();
    expect(stringify(parse(id))).toBe(id);
  });

  it("parses NIL and MAX", () => {
    expect(Array.from(parse(NIL))).toEqual(new Array(16).fill(0));
    expect(Array.from(parse(MAX))).toEqual(new Array(16).fill(255));
  });

  it("stringify formats bytes canonically", () => {
    const bytes = new Uint8Array([
      0xf4, 0x7a, 0xc1, 0x0b, 0x58, 0xcc, 0x43, 0x72, 0xa5, 0x67, 0x0e, 0x02, 0xb2, 0xc3, 0xd4,
      0x79,
    ]);
    expect(stringify(bytes)).toBe("f47ac10b-58cc-4372-a567-0e02b2c3d479");
  });

  it("throws on invalid parse input or short byte arrays", () => {
    expect(() => parse("xyz")).toThrow(TypeError);
    expect(() => stringify(new Uint8Array(8))).toThrow(TypeError);
  });
});
