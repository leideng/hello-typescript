# Generic Functions

## What this project teaches

- How one function can keep the type of different inputs.
- What the `<T>` generic type parameter means.
- Why generics are safer than `any` for reusable code.

## Run the project

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `function identity<T>(value: T): T`
- `T` stands for "the same type that came in"

## Key code explanation

`identity` returns the same value type it receives, so a string stays a string and a number stays a number.

## Expected output

```text
book
3
```

## Common beginner mistakes

- Using `any` when you want to preserve a type.
- Forgetting that `T` can represent different types on different calls.
