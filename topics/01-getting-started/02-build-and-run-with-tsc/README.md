# Build and Run with tsc

## What this project teaches

- How to edit a TypeScript file, compile it with `tsc`, and run the emitted JavaScript with `node`.
- Where to put the TypeScript output (`dist/index.js`) so `node` can run it.
- How typed functions keep the editor feedback and build phase clean before you run the code.

## Run the project

From this project folder, run:

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `function buildMessage(name: string): string` shows a typed parameter and typed result.
- Types such as `string` guide `tsc` to check the function before emitting JavaScript.

## Key code explanation

Code:

```ts
const targetName: string = "Node learner";

function buildMessage(name: string): string {
  return `Building TypeScript code for ${name}`;
}

const message = buildMessage(targetName);

console.log(message);
```

Key line 1: `const targetName: string = "Node learner";`
`const` locks the variable so it cannot be reassigned, and `: string` tells TypeScript we expect text.

Key line 2: `function buildMessage(name: string): string { … }`
This defines a simple function where both the input (`name`) and output (function return) are typed as `string`, so `tsc` can catch mistakes before running.

Key line 3: `console.log(message);`
After building, the emitted JavaScript still calls `console.log`, so the output stays readable in the terminal.

## Expected output

```text
Building TypeScript code for Node learner
```

## Common beginner mistakes

- Running `node` directly against `index.ts` instead of the compiled `dist/index.js`.
- Forgetting to run `npm run build` after changing the TypeScript source.
- Calling `buildMessage` without a string argument, which `tsc` would block when `strict` is enabled.
