type EntityType = "customer" | "kitchen" | "order" | "case" | "request" | "dish" | "driver" | "payment" | "invoice" | "subscription" | "voucher" | "review";
declare const ENTITY_PREFIX_MAP: Record<EntityType, string>;
interface GenerateRefOptions {
    length?: number;
}
declare const DEFAULT_LENGTH = 8;
declare const MIN_LENGTH = 6;
declare const MAX_LENGTH = 12;

declare function generateRef(entityTypeOrPrefix: EntityType | string, options?: GenerateRefOptions): string;

declare function isValidRef(ref: string, prefix?: string, length?: number): boolean;
declare function parseRef(ref: string): {
    prefix: string;
    id: string;
} | null;

export { DEFAULT_LENGTH, ENTITY_PREFIX_MAP, type EntityType, type GenerateRefOptions, MAX_LENGTH, MIN_LENGTH, generateRef, isValidRef, parseRef };
