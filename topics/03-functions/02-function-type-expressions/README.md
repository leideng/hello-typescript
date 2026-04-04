# Function Type Expressions

## What this project teaches

- How to write a type that describes a function's shape.
- How to assign different callbacks to the same variable using that type.
- How to pass a typed callback to another function.

## Run the project

From this project folder, run:

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `type StringTransformer = (text: string) => string;` creates an alias for any function that takes text and returns text.
- `const whisper: StringTransformer = ...` binds a callback to that alias so the compiler can check its shape.
- `function applyTransform(..., transform: StringTransformer)` uses a typed parameter to describe the callback it expects.

## Key code explanation

Code:

```ts
type StringTransformer = (text: string) => string;

const whisper: StringTransformer = (text) => text.toLowerCase();
const shout: StringTransformer = (text) => text.toUpperCase();

function applyTransform(message: string, transform: StringTransformer) {
  console.log(transform(message));
}

applyTransform("Hello", whisper);
applyTransform("Hello", shout);
```

Key line 1: `type StringTransformer = (text: string) => string;`
This tells TypeScript what the function must accept and what it must return.

Key line 2: `const whisper: StringTransformer = (text) => text.toLowerCase();`
The variable gets the alias so only text-to-text callbacks can be assigned.

Key line 3: `function applyTransform(message: string, transform: StringTransformer) {`
The `transform` parameter must match the `StringTransformer` signature, so mistakes are caught before running.

Key line 4: `applyTransform("Hello", shout);`
We call `applyTransform` with a callback that uppercases the message, which reuses the same function structure.

## Expected output

```text
hello
HELLO
```

## Common beginner mistakes

- Forgetting to give the callback the same parameters as the type alias.
- Passing a number where the callback expects text.
- Trying to call the callback without passing a string first.
