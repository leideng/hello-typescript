# Build, Check, and Watch

## What this project teaches

- The difference between building output and checking only.
- Why watch mode is useful while learning.

## Run the project

```bash
npm run build
npm run check
```

## Important TypeScript syntax

- `npm run build` emits JavaScript.
- `npm run check` checks types without emitting files.
- `npm run watch` reruns the compiler when files change.

## Key code explanation

The TypeScript file is tiny on purpose.
This lesson is mostly about the compiler workflow, not about new language syntax.

## Expected behavior

- `npm run build` creates `dist/index.js`.
- `npm run check` reports type problems without writing files.
- `npm run watch` keeps checking while you edit.

## Common beginner mistakes

- Thinking `check` and `build` always do the same thing.
- Forgetting to rebuild before running the output.
