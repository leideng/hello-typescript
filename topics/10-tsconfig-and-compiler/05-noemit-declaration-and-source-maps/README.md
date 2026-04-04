# noEmit, declaration, and Source Maps

## What this project teaches

- How some projects check types without emitting files.
- How declaration files and source maps support other workflows.

## Run the project

```bash
npm run build
npm run check
```

## Important TypeScript syntax

- `"declaration": true`
- `"sourceMap": true`
- `--noEmit`

## Key code explanation

This lesson focuses on output settings rather than code complexity.
The important part is understanding that some compiler options change what files TypeScript writes.

## Expected behavior

- `npm run build` writes JavaScript, a declaration file, and a source map.
- `npm run check` checks types without writing files.

## Common beginner mistakes

- Thinking every project should emit the same files.
- Forgetting that `--noEmit` is useful when you only want type checking.
