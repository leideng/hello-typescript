# any, unknown, and never

## What this project teaches

- Why `any` turns off useful type checking.
- Why `unknown` is safer for values you have not checked yet.
- What `never` means for code that should be impossible to reach.

## Run the project

From this project folder, run:

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `let unsafeValue: any` allows anything, even mistakes.
- `let input: unknown` means the value must be checked before use.
- `function fail(message: string): never` never returns normally.

## Key code explanation

Code:

```ts
let unsafeValue: any = "12";
unsafeValue = 12;

const input: unknown = "ready";

function fail(message: string): never {
  throw new Error(message);
}

if (typeof input === "string") {
  console.log("Uppercase:", input.toUpperCase());
}

console.log("Unsafe value:", unsafeValue);
```

Key line 1: `let unsafeValue: any = "12";`
`any` accepts any kind of value, so TypeScript stops protecting this variable.

Key line 2: `const input: unknown = "ready";`
`unknown` still stores a value, but we must check its type before using string methods.

Key line 3: `function fail(message: string): never`
`never` means this function does not finish normally because it always throws.

## Expected output

```text
Uppercase: READY
Unsafe value: 12
```

## Common beginner mistakes

- Using `any` when `unknown` would be safer.
- Calling methods on an `unknown` value before checking it.
- Thinking `never` means "no value yet." It means "this code path does not return."
