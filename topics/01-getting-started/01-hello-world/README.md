# Hello World

## What this project teaches

- How to run a tiny TypeScript program.
- How to declare a variable with a type annotation.
- How to print output with `console.log`.

## Run the project

From this project folder, run:

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `const message: string = "Hello, TypeScript!";`
- `: string` means the variable must hold text.

## Key code explanation

Code:

```ts
const message: string = "Hello, TypeScript!";

console.log(message);
```

Key line 1: `const message: string = "Hello, TypeScript!";`
This creates a variable named `message`.
`const` means the variable will not be reassigned.
`: string` tells TypeScript that the value must be text.
The text `"Hello, TypeScript!"` is stored in the variable.

Key line 2: `console.log(message);`
This prints the value of `message` to the terminal.
Because `message` contains `"Hello, TypeScript!"`, that is what you will see in the output.

## Expected output

```text
Hello, TypeScript!
```

## Common beginner mistakes

- Forgetting to build before start.
- Misspelling `console.log`.
- Using `let` when the value never changes.
