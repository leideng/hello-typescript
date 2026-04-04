# Literal Types

## What this project teaches

- That literal unions limit a value to a small set of exact strings.
- How to reuse the literal `type` so functions refuse typos.
- Why literal unions are more precise than a plain `string`.

## Run the project

From this project folder, run:

```bash
npm install
npm run build
npm run start
```

## Important TypeScript syntax

- `type Direction = "left" | "right" | "center";` keeps the allowed values crystal clear.
- Reusing `Direction` as a parameter type makes the API assert its contract.

## Key code explanation

```ts
type Direction = "left" | "right" | "center";

function move(direction: Direction) {
  console.log(`Moving ${direction}`);
}

move("left");
move("center");
const nextDirection: Direction = "right";
move(nextDirection);
```

- Key line 1: `Direction` is a literal union, so only three exact words are allowed.
- Key line 4: The `move` function reuses the literal type to accept just those words.
- Key lines 7‑9: The calls show each allowed literal in action.

## Expected output

```text
Moving left
Moving center
Moving right
```

## Common beginner mistakes

- Accepting any string so typos silently pass through.
- Assigning a string like `"far left"` that is not listed in the union.
- Forgetting to share the literal `type` between the declaration and the parameter.
