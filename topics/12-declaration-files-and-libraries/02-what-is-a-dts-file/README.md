# What Is a .d.ts File

## What this project teaches

- How declaration files describe code without implementing it.

## Run the project

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `declare function add(a: number, b: number): number;`
- `.d.ts` files describe types without real implementation code.

## Key code explanation

Code:

```ts
declare function add(a: number, b: number): number;
```

Key line 1: `declare function add(...)`
This tells TypeScript the shape of a function without defining how it works.

Key line 2: `function add(a: number, b: number): number { ... }`
The real implementation lives in the `.ts` file.

## Expected output

```text
5
```

## Common beginner mistakes

- Expecting `.d.ts` files to run code.
- Putting runtime logic into a declaration file.
