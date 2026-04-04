# Mapped Types

## What this project teaches

- How to build a new type by looping over each property in another type.
- Why mapped types build on `keyof`.

## Run the project

From this project folder, run:

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `[K in keyof T]`
- `keyof T` gives the property names, and `in` walks through them.

## Key code explanation

Code:

```ts
type Flags<T> = {
  [K in keyof T]: boolean;
};
```

Key line 1: `type Flags<T> = {`
This starts a reusable mapped type.

Key line 2: `[K in keyof T]: boolean;`
For every property name in `T`, the new type creates a property with the same name and a `boolean` value.

Key line 3: `const taskFlags: Flags<Task> = ...`
This applies the mapped type to the `Task` type.

## Expected output

```text
true
false
```

## Common beginner mistakes

- Forgetting that mapped types work at the type level, not at runtime.
- Mixing up `keyof` and mapped types. `keyof` gets keys; mapped types transform them.
