import { generateRef } from "./generator";
import { isValidRef } from "./validator";
import { ENTITY_PREFIX_MAP, EntityType } from "./types";

describe("generateRef", () => {
  describe("prefix handling", () => {
    it("should generate ref with entity type prefix", () => {
      const ref = generateRef("customer");
      expect(ref).toMatch(/^CUST-[0-9A-Z]{8}$/);
    });

    it("should generate ref with custom prefix", () => {
      const ref = generateRef("MYTAG");
      expect(ref).toMatch(/^MYTAG-[0-9A-Z]{8}$/);
    });

    it("should uppercase custom prefix", () => {
      const ref = generateRef("mytag");
      expect(ref).toMatch(/^MYTAG-[0-9A-Z]{8}$/);
    });

    it("should map all entity types correctly", () => {
      const entityTypes: EntityType[] = [
        "customer",
        "kitchen",
        "order",
        "case",
        "request",
        "dish",
        "driver",
        "payment",
        "invoice",
        "subscription",
        "voucher",
        "review",
      ];

      for (const entityType of entityTypes) {
        const ref = generateRef(entityType);
        const expectedPrefix = ENTITY_PREFIX_MAP[entityType];
        expect(ref.startsWith(`${expectedPrefix}-`)).toBe(true);
      }
    });
  });

  describe("length handling", () => {
    it("should generate 8-char ID by default", () => {
      const ref = generateRef("customer");
      const id = ref.split("-")[1];
      expect(id).toHaveLength(8);
    });

    it("should respect custom length option", () => {
      const ref = generateRef("customer", { length: 10 });
      const id = ref.split("-")[1];
      expect(id).toHaveLength(10);
    });

    it("should enforce minimum length of 6", () => {
      const ref = generateRef("customer", { length: 3 });
      const id = ref.split("-")[1];
      expect(id).toHaveLength(6);
    });

    it("should enforce maximum length of 12", () => {
      const ref = generateRef("customer", { length: 20 });
      const id = ref.split("-")[1];
      expect(id).toHaveLength(12);
    });
  });

  describe("format validation", () => {
    it("should only contain Base36 uppercase characters", () => {
      for (let i = 0; i < 100; i++) {
        const ref = generateRef("order");
        const id = ref.split("-")[1];
        expect(id).toMatch(/^[0-9A-Z]+$/);
      }
    });

    it("should pass validation", () => {
      const ref = generateRef("customer");
      expect(isValidRef(ref, "CUST")).toBe(true);
    });
  });

  describe("uniqueness", () => {
    it("should generate unique refs across 100k generations", () => {
      const refs = new Set<string>();
      const count = 100000;

      for (let i = 0; i < count; i++) {
        refs.add(generateRef("order"));
      }

      expect(refs.size).toBe(count);
    });

    it("should generate unique refs across different entity types", () => {
      const refs = new Set<string>();
      const count = 10000;

      for (let i = 0; i < count; i++) {
        refs.add(generateRef("customer"));
        refs.add(generateRef("order"));
        refs.add(generateRef("kitchen"));
      }

      expect(refs.size).toBe(count * 3);
    });
  });
});
