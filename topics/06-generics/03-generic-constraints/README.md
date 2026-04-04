# Generic Constraints

## What this project teaches

- How `extends` limits what a generic can accept.
- Why constraints let generic code safely use known properties.
- How to avoid unsafe assumptions in reusable functions.

## Run the project

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `T extends { length: number }`

## Key code explanation

The constraint guarantees that `value.length` exists before the function uses it.

## Expected output

```text
5
3
```

## Common beginner mistakes

- Writing a generic without telling TypeScript what properties it needs.
- Confusing `extends` here with class inheritance.
