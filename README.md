# @riwayat/reference-generator

Generate short, unique business reference numbers for Riwayat entities.

## Installation

```bash
npm install @riwayat/reference-generator
```

## Usage

### Generate References

```typescript
import { generateRef } from "@riwayat/reference-generator";

// Using entity type (maps to predefined prefix)
const customerRef = generateRef("customer");  // CUST-8X0SA7FQ
const orderRef = generateRef("order");        // ORD-Z18P0KD9
const kitchenRef = generateRef("kitchen");    // KCH-4M1J8ZQ2

// Using custom prefix
const customRef = generateRef("TXN");         // TXN-7K2P9M4X

// Custom length (min: 6, max: 12, default: 8)
const shortRef = generateRef("order", { length: 6 });   // ORD-A7FQ2K
const longRef = generateRef("order", { length: 12 });   // ORD-8X0SA7FQ2K1P
```

### Entity Type Mappings

| Entity Type   | Prefix |
|---------------|--------|
| customer      | CUST   |
| kitchen       | KCH    |
| order         | ORD    |
| case          | CASE   |
| request       | REQ    |
| dish          | DISH   |
| driver        | DRV    |
| payment       | PAY    |
| invoice       | INV    |
| subscription  | SUB    |
| voucher       | VCH    |
| review        | REV    |

### Validate References

```typescript
import { isValidRef, parseRef } from "@riwayat/reference-generator";

// Basic validation
isValidRef("CUST-8X0SA7FQ");           // true
isValidRef("CUST-invalid!");           // false

// Validate with specific prefix
isValidRef("CUST-8X0SA7FQ", "CUST");   // true
isValidRef("CUST-8X0SA7FQ", "ORD");    // false

// Validate with custom length
isValidRef("ORD-A7FQ2K", "ORD", 6);    // true

// Parse reference
const { prefix, id } = parseRef("CUST-8X0SA7FQ");
// { prefix: "CUST", id: "8X0SA7FQ" }
```

## Algorithm

The reference ID is generated using:

1. **Time Component**: Current timestamp in milliseconds
2. **Random Component**: 8 bytes of cryptographically secure randomness (`crypto.randomBytes`)
3. **Encoding**: Combined value is encoded to Base36 (0-9, A-Z)
4. **Normalization**: Output is trimmed or padded to exactly the requested length

### Collision Probability

- Uses high-resolution timestamp + 64 bits of crypto randomness
- Extremely low collision probability (~2^-64 for same millisecond)
- Safe for multi-instance deployment without coordination
- **Recommendation**: Still maintain a UNIQUE constraint in DB and retry once on conflict

## Format

```
PREFIX-XXXXXXXX
│      └── 8 Base36 uppercase characters (configurable 6-12)
└── Entity prefix (e.g., CUST, ORD, KCH)
```

Examples:
- `CUST-8X0SA7FQ`
- `ORD-Z18P0KD9`
- `KCH-4M1J8ZQ2`

## API Reference

### `generateRef(entityTypeOrPrefix, options?)`

Generate a reference number.

| Parameter          | Type                    | Description                              |
|--------------------|-------------------------|------------------------------------------|
| entityTypeOrPrefix | `EntityType \| string`  | Entity type or custom prefix             |
| options.length     | `number`                | ID length (default: 8, min: 6, max: 12)  |

**Returns**: `string` - The generated reference (e.g., `CUST-8X0SA7FQ`)

### `isValidRef(ref, prefix?, length?)`

Validate a reference number format.

| Parameter | Type     | Description                           |
|-----------|----------|---------------------------------------|
| ref       | `string` | Reference to validate                 |
| prefix    | `string` | Optional expected prefix              |
| length    | `number` | Optional expected ID length (default: 8) |

**Returns**: `boolean`

### `parseRef(ref)`

Parse a reference into its components.

**Returns**: `{ prefix: string, id: string } | null`

## License

MIT
