# module, target, and lib

## What this project teaches

- How these compiler options describe output and environment support.
- Why they matter for modern JavaScript features.

## Run the project

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `"module": "CommonJS"`
- `"target": "ES2020"`
- `"lib": ["ES2020", "DOM"]`

## Key code explanation

This project keeps the code simple because the lesson is about compiler options.
`module` affects module output, `target` affects emitted JavaScript features, and `lib` tells TypeScript which built-in APIs exist.

## Expected output

```text
module, target, and lib describe how TypeScript emits code.
```

## Common beginner mistakes

- Changing `target` and expecting that to also change the available library types.
- Setting `lib` too narrowly and accidentally removing built-in globals from type checking.
