# Union Types

## What this project teaches

- That a single value can be one of several allowed types.
- How to declare a `type` alias that combines primitives and string literals.
- How to use `typeof` checks to tell TypeScript which branch is active.

## Run the project

From this project folder, run:

```bash
npm install
npm run build
npm run start
```

## Important TypeScript syntax

- `type Result = number | "perfect" | "keep trying";` declares a union of two primitive kinds and a string literal set.
- The union explains that each `Result` must be either a number or one of the exact strings.

## Key code explanation

```ts
type Result = number | "perfect" | "keep trying";

const numberResult: Result = 97;
const labelResult: Result = "perfect";
const encouragement: Result = "keep trying";

function describe(result: Result) {
  if (typeof result === "number") {
    console.log("Number score:", result.toFixed(1));
  } else {
    console.log("Label:", result.toUpperCase());
  }
}

describe(numberResult);
describe(labelResult);
describe(encouragement);
```

- Key line 1: `type Result = ...` introduces the union so later code can accept either a number or specific words.
- Key lines 4‑6: Each `const` maps to one branch of the union to keep examples concrete.
- Key lines 8‑12: The `typeof` check narrows to `number`, letting `toFixed` run without errors.
- Key lines 15‑17: Calling `describe` with each sample shows the function handling every allowed type.

## Expected output

```text
Number score: 97.0
Label: PERFECT
Label: KEEP TRYING
```

## Common beginner mistakes

- Writing `Result` as `number | string` and losing informative string literals.
- Calling `toFixed` before TypeScript knows the value is a `number`.
- Using a string literal that does not exactly match the union definitions.
