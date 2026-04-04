# Indexed Access Types

## What this project teaches

- How to look up one property type from another type.
- Why this avoids repeating property types by hand.

## Run the project

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `type NameType = User["name"]`

## Key code explanation

The type is read from the `name` property of `User`.

## Expected output

```text
Nora
```
