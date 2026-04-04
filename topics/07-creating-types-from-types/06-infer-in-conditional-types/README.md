# infer in Conditional Types

## What this project teaches

- How `infer` extracts part of another type.
- Why this is useful in reusable helpers.

## Run the project

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `T extends Array<infer U> ? U : T`

## Key code explanation

The helper extracts the item type from an array type.

## Expected output

```text
7
done
```
