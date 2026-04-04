# Conditional Types

## What this project teaches

- How TypeScript can choose one type or another with a type-level condition.
- Why conditional types feel like an `if` statement for types.

## Run the project

From this project folder, run:

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `T extends string ? "text" : "other"`
- `? :` chooses between two type results.

## Key code explanation

Code:

```ts
type Label<T> = T extends string ? "text" : "other";

const first: Label<string> = "text";
const second: Label<number> = "other";
```

Key line 1: `type Label<T> = ...`
This creates a conditional type.

Key line 2: `T extends string ? "text" : "other"`
If `T` is a string type, the result becomes `"text"`. Otherwise it becomes `"other"`.

Key line 3: `const first: Label<string> = "text";`
Because `T` is `string`, this variable must use the `"text"` result.

## Expected output

```text
text
other
```

## Common beginner mistakes

- Thinking this runs while the program executes. It only affects types.
- Forgetting that the result depends on the type argument, not the value.
