# Module Resolution Basics

## What this project teaches

- How TypeScript finds the file behind an import.
- Why relative paths like `./helpers` matter.

## Run the project

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `import { unit } from "./helpers"`
- `./helpers` is a relative path to another file in the same project.

## Key code explanation

Code:

```ts
import { unit } from "./helpers";

console.log(`Study time is measured in ${unit}.`);
```

Key line 1: `import { unit } from "./helpers";`
TypeScript resolves this path to the nearby `helpers.ts` file.

Key line 2: `console.log(...)`
The imported value is used just like any other variable.

## Expected output

```text
Study time is measured in minutes.
```

## Common beginner mistakes

- Using the wrong relative path.
- Forgetting that module resolution is about finding files, not only about types.
