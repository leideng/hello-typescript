# keyof with Generics

## What this project teaches

- How `keyof` works with a generic object type.
- How to limit a key to valid property names.
- Why this pattern is common in real APIs.

## Run the project

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `K extends keyof T`

## Key code explanation

The generic key `K` can only be one of the real property names from `T`.

## Expected output

```text
Ada
21
```

## Common beginner mistakes

- Using `string` for the key and losing property-name checking.
- Forgetting that `keyof T` depends on the object type `T`.
