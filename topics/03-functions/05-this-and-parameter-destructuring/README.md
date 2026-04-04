# this and Parameter Destructuring

## What this project teaches

- How a function can describe the type of `this`.
- How parameter destructuring pulls object properties into local variables.
- Why typed object parameters make both patterns easier to understand.

## Run the project

From this project folder, run:

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `this: { prefix: string }` types the function's `this` value.
- `({ name, score }: { name: string; score: number })` destructures a typed object parameter.

## Key code explanation

Code:

```ts
function announce(this: { prefix: string }, name: string): void {
  console.log(`${this.prefix} ${name}`);
}

function printScore(
  { name, score }: { name: string; score: number }
): void {
  console.log(`${name} scored ${score}`);
}

announce.call({ prefix: "Winner:" }, "Mina");
printScore({ name: "Mina", score: 98 });
```

Key line 1: `this: { prefix: string }` tells TypeScript what object must be used as `this`.

Key line 2: The destructured parameter pulls `name` and `score` out of one object.

Key line 3: `announce.call(...)` passes the correct `this` object at runtime.

## Expected output

```text
Winner: Mina
Mina scored 98
```

## Common beginner mistakes

- Forgetting that `this` is declared as a special first parameter in TypeScript.
- Destructuring an object without describing its property types.
- Calling a `this`-typed function without the correct object.
