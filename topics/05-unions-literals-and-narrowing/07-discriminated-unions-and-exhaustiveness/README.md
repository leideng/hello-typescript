# Discriminated Unions and Exhaustiveness

## What this project teaches

- How related object variants can share one discriminating property.
- How checking that property narrows to the correct variant.
- Why an exhaustiveness check helps catch missing cases.

## Run the project

From this project folder, run:

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `kind: "circle"` and `kind: "square"` are discriminants.
- `const _unused: never = shape;` checks that every case was handled.

## Key code explanation

Code:

```ts
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; side: number };

function area(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius * shape.radius;
    case "square":
      return shape.side * shape.side;
    default: {
      const _unused: never = shape;
      return _unused;
    }
  }
}
```

Key line 1: The shared `kind` property makes the union easy to narrow.

Key line 2: Each `case` gives TypeScript a more specific shape.

Key line 3: `never` in the `default` branch helps catch missing variants later.

## Expected output

```text
Circle area: 12.57
Square area: 9.00
```

## Common beginner mistakes

- Forgetting to add a shared discriminant property.
- Using a plain `string` instead of exact literals like `"circle"`.
- Skipping the exhaustiveness check and missing a future case.
