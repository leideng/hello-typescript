# Using Existing Type Definitions

## What this project teaches

- That many libraries already ship with TypeScript types.

## Run the project

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `new Date()`
- `today.getFullYear()`

## Key code explanation

This example uses the built-in `Date` type.
TypeScript already knows the available methods because the platform provides type definitions.

## Expected behavior

The program prints the current year as a number.

## Common beginner mistakes

- Assuming every library needs handwritten types.
- Forgetting that built-in JavaScript objects already come with known type information.
