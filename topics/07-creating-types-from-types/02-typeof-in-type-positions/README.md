# typeof in Type Positions

## What this project teaches

- How to reuse the type of a real value.
- Why `typeof` in a type position is different from JavaScript's runtime `typeof`.

## Run the project

From this project folder, run:

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `type Settings = typeof settings`
- `typeof` here means "use the type of this value".

## Key code explanation

Code:

```ts
const settings = {
  theme: "dark",
  fontSize: 16,
};

type Settings = typeof settings;
```

Key line 1: `const settings = ...`
This is a normal JavaScript object value.

Key line 2: `type Settings = typeof settings;`
This creates a type from that object's shape instead of rewriting it by hand.

Key line 3: `const savedSettings: Settings = ...`
Now the new object must match the same structure.

## Expected output

```text
dark
```

## Common beginner mistakes

- Mixing up runtime `typeof value` with type-position `typeof value`.
- Rewriting a type by hand when the value already shows the shape clearly.
