# strict Mode and noImplicitAny

## What this project teaches

- Why strict checking helps catch mistakes early.
- How `noImplicitAny` pushes you to write clearer code.

## Run the project

```bash
npm run build
npm run check
```

## Important TypeScript syntax

- `"strict": true`
- `"noImplicitAny": true`
- `function double(value: number): number`

## Key code explanation

Code:

```ts
function double(value: number): number {
  return value * 2;
}
```

Key line 1: `value: number`
This avoids an implicit `any` parameter.

Key line 2: `: number`
This makes the return type clear too.

## Expected output

```text
8
```

## Common beginner mistakes

- Leaving parameters untyped and being surprised when strict settings reject them.
- Thinking strict mode is only for advanced projects.
