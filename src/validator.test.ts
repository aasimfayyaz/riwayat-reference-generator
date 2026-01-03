import { isValidRef, parseRef } from "./validator";
import { generateRef } from "./generator";

describe("isValidRef", () => {
  describe("valid references", () => {
    it("should validate a correctly formatted ref", () => {
      expect(isValidRef("CUST-8X0SA7FQ")).toBe(true);
    });

    it("should validate ref with specific prefix", () => {
      expect(isValidRef("ORD-Z18P0KD9", "ORD")).toBe(true);
    });

    it("should validate generated refs", () => {
      const ref = generateRef("customer");
      expect(isValidRef(ref)).toBe(true);
      expect(isValidRef(ref, "CUST")).toBe(true);
    });

    it("should validate refs with custom length", () => {
      const ref = generateRef("customer", { length: 10 });
      expect(isValidRef(ref, "CUST", 10)).toBe(true);
    });
  });

  describe("invalid references", () => {
    it("should reject empty string", () => {
      expect(isValidRef("")).toBe(false);
    });

    it("should reject null/undefined", () => {
      expect(isValidRef(null as any)).toBe(false);
      expect(isValidRef(undefined as any)).toBe(false);
    });

    it("should reject ref without hyphen", () => {
      expect(isValidRef("CUST8X0SA7FQ")).toBe(false);
    });

    it("should reject ref with wrong prefix", () => {
      expect(isValidRef("CUST-8X0SA7FQ", "ORD")).toBe(false);
    });

    it("should reject ref with wrong length", () => {
      expect(isValidRef("CUST-8X0SA7F")).toBe(false); // 7 chars
      expect(isValidRef("CUST-8X0SA7FQX")).toBe(false); // 9 chars
    });

    it("should reject ref with lowercase chars", () => {
      expect(isValidRef("CUST-8x0sa7fq")).toBe(false);
    });

    it("should reject ref with invalid chars", () => {
      expect(isValidRef("CUST-8X0SA7F!")).toBe(false);
      expect(isValidRef("CUST-8X0SA7F@")).toBe(false);
    });

    it("should reject ref with multiple hyphens", () => {
      expect(isValidRef("CUST-8X0-A7FQ")).toBe(false);
    });
  });
});

describe("parseRef", () => {
  it("should parse valid ref", () => {
    const result = parseRef("CUST-8X0SA7FQ");
    expect(result).toEqual({ prefix: "CUST", id: "8X0SA7FQ" });
  });

  it("should return null for invalid ref", () => {
    expect(parseRef("")).toBeNull();
    expect(parseRef("invalid")).toBeNull();
    expect(parseRef(null as any)).toBeNull();
  });
});
