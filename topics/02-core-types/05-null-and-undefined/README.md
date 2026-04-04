# null and undefined

## What this project teaches

- How TypeScript treats `null` and `undefined` as distinct values.
- How to write union types that include `null` or `undefined`.
- How the `??` nullish coalescing operator fills in safe defaults.

## Run the project

From this project folder, run:

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `const nickname: string | null = null;`
- `const nameToShow = nickname ?? "guest";`
- `function greet(name: string | null | undefined): string { ... }`

## Key code explanation

Code:

```ts
const nickname: string | null = null;
const nameToShow = nickname ?? "guest";

function greet(name: string | null | undefined): string {
  const safeName = name ?? "visitor";
  return `Hello, ${safeName}!`;
}

console.log("Nickname result:", nameToShow);
console.log(greet("Nikita"));
console.log(greet(undefined));
```

Key line 1: `const nameToShow = nickname ?? "guest";`
`??` only kicks in when the left side is `null` or `undefined`, so `"guest"` prints when students forget to set `nickname`.

Key line 2: `function greet(name: string | null | undefined): string {...}`
Listing `null` and `undefined` in the parameter type forces callers to handle both missing cases.

Key line 3: `const safeName = name ?? "visitor";`
This mirrors the earlier expression but inside a function to keep the return type safe.

Key line 4: `console.log(greet(undefined));`
Calling `greet` with `undefined` proves the function still works because the default kicks in.

## Expected output

```text
Nickname result: guest
Hello, Nikita!
Hello, visitor!
```

## Common beginner mistakes

- Assigning `null` to a `string` or `undefined` without a union.
- Using `||` instead of `??` and accidentally overriding valid falsy values like `""`.
- Not enabling `strictNullChecks`, which would let these mistakes slip by.
