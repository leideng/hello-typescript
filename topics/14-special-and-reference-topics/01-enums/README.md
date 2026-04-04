# Enums

## What this project teaches

- How enums group named constants.

## Run the project

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `enum Direction { Left, Right }`

## Key code explanation

Code:

```ts
enum Direction {
  Left,
  Right,
}
```

Key line 1: `enum Direction`
This groups related named constants under one type.

Key line 2: `Left` and `Right`
These members become numeric values by default.

## Expected output

```text
0
1
```

## Common beginner mistakes

- Expecting enum members to be strings by default.
- Using enums too early when a simpler union might be enough for a beginner lesson.
