# Module Declarations

## What this project teaches

- How a declaration can describe an imported module.

## Run the project

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `declare module "simple-math" { ... }`

## Key code explanation

This example shows the shape of a module declaration in `types.d.ts`.
The lesson is about how TypeScript can describe the API of a module even when the implementation is somewhere else.

## Expected output

```text
16
```

## Common beginner mistakes

- Thinking module declarations automatically install or load a package.
- Forgetting that the declaration only describes the module's types.
