# Function Overloads

## What this project teaches

- How one function can support more than one call shape.
- Why overload signatures are written above the real implementation.
- How runtime checks match the overloads.

## Run the project

From this project folder, run:

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `function format(value: string): string;` is one overload signature.
- `function format(value: number): string;` is another overload signature.
- The final implementation handles both cases with one function body.

## Key code explanation

Code:

```ts
function format(value: string): string;
function format(value: number): string;
function format(value: string | number): string {
  if (typeof value === "number") {
    return `Number: ${value.toFixed(0)}`;
  }
  return `Text: ${value.toUpperCase()}`;
}

console.log(format("hello"));
console.log(format(42));
```

Key line 1: The overload signatures describe the valid ways callers can use the function.

Key line 2: The implementation uses `string | number` because it must handle both cases at runtime.

Key line 3: The `typeof` check narrows the value so each branch can use the correct methods.

## Expected output

```text
Text: HELLO
Number: 42
```

## Common beginner mistakes

- Writing overload signatures but forgetting the real implementation.
- Making the implementation narrower than the overloads.
- Expecting overloads to create two runtime functions. They only affect type checking.
