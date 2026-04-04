# Import and Export Basics

## What this project teaches

- How files share code with `export` and `import`.
- Why modules help split code into smaller pieces.

## Run the project

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `export function greet(name: string): string`
- `import { greet } from "./helpers"`

## Key code explanation

Code:

```ts
export function greet(name: string): string {
  return `Hello, ${name}!`;
}
```

Key line 1: `export function greet(...)`
This makes the function available to other files.

Key line 2: `import { greet } from "./helpers"`
This pulls the exported function into `index.ts`.

Key line 3: `console.log(greet("Tariq"));`
The main file calls the imported function and prints the result.

## Expected output

```text
Hello, Tariq!
```

## Common beginner mistakes

- Forgetting `./` in a relative import path.
- Exporting a value but not importing it in the other file.
