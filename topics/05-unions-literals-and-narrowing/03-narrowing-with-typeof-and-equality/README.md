# Narrowing with typeof and Equality

## What this project teaches

- How `typeof` narrows a `string | number | boolean` union.
- How equality checks (`=== true`) help narrow a `boolean`.
- That TypeScript understands the control flow of `if`/`else` and picks the right branch.

## Run the project

From this project folder, run:

```bash
npm install
npm run build
npm run start
```

## Important TypeScript syntax

- `if (typeof value === "string")` narrows the union to `string` inside that block.
- `else if (value === true)` reuses equality to narrow the remaining `boolean`.

## Key code explanation

```ts
type Input = string | number | boolean;

function describe(value: Input) {
  if (typeof value === "string") {
    console.log("Text length:", value.length);
  } else if (typeof value === "number") {
    console.log("Rounded number:", value.toFixed(1));
  } else if (value === true) {
    console.log("Boolean is true");
  } else {
    console.log("Boolean is false");
  }
}

const sampleValues: Input[] = ["Hello", 3.14, true, false];
sampleValues.forEach(describe);
```

- Key lines 1‑8: `type Input` makes the union, and the `if`/`else if` chain gives each branch a narrower type.
- Key lines 9‑12: The `value === true` check leaves only `true`, letting TypeScript print the right message; the final `else` handles `false`.
- Key line 15: `sampleValues` shows how the same function handles every union member.

## Expected output

```text
Text length: 5
Rounded number: 3.1
Boolean is true
Boolean is false
```

## Common beginner mistakes

- Relying on `typeof` but forgetting to handle the last option, leaving the compiler confused.
- Using `==` instead of `===`, which still works but teaches a weaker equality check.
- Trying to call `length` before TypeScript knows the value is a string.
