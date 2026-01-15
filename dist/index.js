// src/generator.js
import { randomBytes } from "crypto";

// src/types.js
var ENTITY_PREFIX_MAP = {
  customer: "CUST",
  kitchen: "KCH",
  order: "ORD",
  case: "CASE",
  request: "REQ",
  dish: "DISH",
  driver: "DRV",
  payment: "PAY",
  invoice: "INV",
  subscription: "SUB",
  voucher: "VCH",
  review: "REV"
};
var DEFAULT_LENGTH = 8;
var MIN_LENGTH = 6;
var MAX_LENGTH = 12;
var BASE36_CHARS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

// src/generator.js
function isEntityType(value) {
  return value in ENTITY_PREFIX_MAP;
}
function resolvePrefix(entityTypeOrPrefix) {
  if (isEntityType(entityTypeOrPrefix)) {
    return ENTITY_PREFIX_MAP[entityTypeOrPrefix];
  }
  return entityTypeOrPrefix.toUpperCase();
}
function generateBase36Id(length) {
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
function generateRef(entityTypeOrPrefix, options) {
  const prefix = resolvePrefix(entityTypeOrPrefix);
  let length = (options == null ? void 0 : options.length) ?? DEFAULT_LENGTH;
  if (length < MIN_LENGTH) {
    length = MIN_LENGTH;
  } else if (length > MAX_LENGTH) {
    length = MAX_LENGTH;
  }
  const id = generateBase36Id(length);
  return `${prefix}-${id}`;
}

// src/validator.js
var BASE36_PATTERN = /^[0-9A-Z]+$/;
function isValidRef(ref, prefix, length) {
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
function parseRef(ref) {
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
export {
  DEFAULT_LENGTH,
  ENTITY_PREFIX_MAP,
  MAX_LENGTH,
  MIN_LENGTH,
  generateRef,
  isValidRef,
  parseRef
};
