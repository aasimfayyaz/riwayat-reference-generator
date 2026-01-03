import { randomBytes } from "crypto";
import {
  EntityType,
  ENTITY_PREFIX_MAP,
  GenerateRefOptions,
  DEFAULT_LENGTH,
  MIN_LENGTH,
  MAX_LENGTH,
  BASE36_CHARS,
} from "./types";

function isEntityType(value: string): value is EntityType {
  return value in ENTITY_PREFIX_MAP;
}

function resolvePrefix(entityTypeOrPrefix: EntityType | string): string {
  if (isEntityType(entityTypeOrPrefix)) {
    return ENTITY_PREFIX_MAP[entityTypeOrPrefix];
  }
  return entityTypeOrPrefix.toUpperCase();
}

function generateBase36Id(length: number): string {
  const timestamp = Date.now();
  const randomBuffer = randomBytes(8);
  const randomBigInt = randomBuffer.readBigUInt64BE();
  const combined = BigInt(timestamp) * BigInt(2 ** 32) + randomBigInt;
  let encoded = "";
  let value = combined;
  const base = BigInt(36);

  while (value > 0n) {
    const remainder = Number(value % base);
    encoded = BASE36_CHARS[remainder] + encoded;
    value = value / base;
  }

  if (encoded.length > length) {
    return encoded.slice(-length);
  }

  return encoded.padStart(length, "0");
}

export function generateRef(
  entityTypeOrPrefix: EntityType | string,
  options?: GenerateRefOptions
): string {
  const prefix = resolvePrefix(entityTypeOrPrefix);
  let length = options?.length ?? DEFAULT_LENGTH;

  if (length < MIN_LENGTH) {
    length = MIN_LENGTH;
  } else if (length > MAX_LENGTH) {
    length = MAX_LENGTH;
  }

  const id = generateBase36Id(length);
  return `${prefix}-${id}`;
}
