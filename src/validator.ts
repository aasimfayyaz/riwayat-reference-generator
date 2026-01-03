import { DEFAULT_LENGTH, MIN_LENGTH, MAX_LENGTH } from "./types";

const BASE36_PATTERN = /^[0-9A-Z]+$/;

export function isValidRef(ref: string, prefix?: string, length?: number): boolean {
  if (!ref || typeof ref !== "string") {
    return false;
  }

  const parts = ref.split("-");
  if (parts.length !== 2) {
    return false;
  }

  const [refPrefix, id] = parts;

  if (prefix && refPrefix !== prefix.toUpperCase()) {
    return false;
  }

  if (!refPrefix || refPrefix.length === 0) {
    return false;
  }

  const expectedLength = length ?? DEFAULT_LENGTH;
  if (expectedLength < MIN_LENGTH || expectedLength > MAX_LENGTH) {
    return false;
  }

  if (id.length !== expectedLength) {
    return false;
  }

  return BASE36_PATTERN.test(id);
}

export function parseRef(ref: string): { prefix: string; id: string } | null {
  if (!ref || typeof ref !== "string") {
    return null;
  }

  const parts = ref.split("-");
  if (parts.length !== 2) {
    return null;
  }

  const [prefix, id] = parts;
  if (!prefix || !id) {
    return null;
  }

  return { prefix, id };
}
