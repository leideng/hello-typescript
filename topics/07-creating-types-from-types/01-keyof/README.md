# keyof

## What this project teaches

- How `keyof` turns property names into a union.
- Why this is useful for safer keys.

## Run the project

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `type UserKey = keyof User`

## Key code explanation

`keyof User` becomes `"name" | "age"` for this object type.

## Expected output

```text
name
age
```
