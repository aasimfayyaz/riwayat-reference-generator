export type EntityType =
  | "customer"
  | "kitchen"
  | "order"
  | "case"
  | "request"
  | "dish"
  | "driver"
  | "payment"
  | "invoice"
  | "subscription"
  | "voucher"
  | "review";

export const ENTITY_PREFIX_MAP: Record<EntityType, string> = {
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
  review: "REV",
};

export interface GenerateRefOptions {
  length?: number;
}

export const DEFAULT_LENGTH = 8;
export const MIN_LENGTH = 6;
export const MAX_LENGTH = 12;

export const BASE36_CHARS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
