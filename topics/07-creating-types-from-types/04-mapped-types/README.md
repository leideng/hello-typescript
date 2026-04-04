# Mapped Types

## What this project teaches

- How to transform each property in a type.
- Why mapped types build on `keyof`.

## Run the project

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `[K in keyof T]`

## Key code explanation

This mapped type turns every property in `Task` into a boolean flag.

## Expected output

```text
true
false
```
