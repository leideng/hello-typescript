# Mixins

## What this project teaches

- How a function can add reusable class behavior.
- Why mixins are an advanced composition pattern.

## Run the project

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `function Timestamped<TBase extends Constructor>(Base: TBase)`
- `return class extends Base`

## Key code explanation

Code:

```ts
type Constructor = new (...args: any[]) => {};

function Timestamped<TBase extends Constructor>(Base: TBase) {
  return class extends Base {
    createdAt = "2026-04-04";
  };
}
```

Key line 1: `type Constructor = ...`
This describes the kind of class that can be passed into the mixin.

Key line 2: `function Timestamped(...)`
This mixin takes a class and returns a new class.

Key line 3: `return class extends Base`
The new class keeps the old behavior and adds `createdAt`.

## Expected output

```text
2026-04-04
```

## Common beginner mistakes

- Expecting a mixin to replace the original class instead of extending it.
- Forgetting that mixins are an advanced pattern and should stay small at first.
