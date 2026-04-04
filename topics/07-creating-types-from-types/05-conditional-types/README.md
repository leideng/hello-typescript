# Conditional Types

## What this project teaches

- How a type-level `if` works.
- How `extends ? :` chooses between two types.

## Run the project

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `T extends string ? "text" : "other"`

## Key code explanation

The conditional type picks one result when `T` is a string and another result otherwise.

## Expected output

```text
text
other
```
