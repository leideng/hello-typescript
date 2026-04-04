# Truthiness and Control Flow Analysis

## What this project teaches

- How TypeScript follows control flow so the compiler knows which type is safe in each branch.
- That a truthiness guard stops a function early, letting the rest of the code treat the value as `string`.
- Why being explicit about `null | undefined` prevents surprises later.

## Run the project

From this project folder, run:

```bash
npm install
npm run build
npm run start
```

## Important TypeScript syntax

- `type OptionalComment = string | null | undefined;` lists every value kind the function sees.
- `if (!comment) { return; }` keeps the rest of the function inside the `string` branch.

## Key code explanation

```ts
type OptionalComment = string | null | undefined;

function printComment(comment: OptionalComment) {
  if (!comment) {
    console.log("No comment yet.");
    return;
  }
  console.log("Comment length:", comment.length);
}

const responses: OptionalComment[] = ["Great work", null, undefined, ""];
responses.forEach(printComment);
```

- Key line 1: The union highlights that comments can be missing, so callers must handle those cases.
- Key lines 4‑10: The truthiness check and `return` make sure `comment` is a `string` before using `length`.
- Key lines 12‑13: The sample array includes `null`, `undefined`, and the empty string so each branch prints.

## Expected output

```text
Comment length: 10
No comment yet.
No comment yet.
No comment yet.
```

## Common beginner mistakes

- Relying on truthiness but letting the function keep running, which still leaves non-string types to the compiler.
- Forgetting that both `null` and `undefined` can appear in optional values.
- Calling string methods before the guard so TypeScript reports errors.
