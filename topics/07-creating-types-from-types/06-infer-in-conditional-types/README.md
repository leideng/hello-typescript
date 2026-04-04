# infer in Conditional Types

## What this project teaches

- How `infer` can pull out part of another type.
- Why `infer` is useful inside conditional types.

## Run the project

From this project folder, run:

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `T extends Array<infer U> ? U : T`
- `infer U` means "figure out this type from the array".

## Key code explanation

Code:

```ts
type ItemType<T> = T extends Array<infer U> ? U : T;

const numberItem: ItemType<number[]> = 7;
const stringItem: ItemType<string[]> = "done";
```

Key line 1: `type ItemType<T> = ...`
This creates a helper type that tries to find the item type inside an array.

Key line 2: `infer U`
This asks TypeScript to figure out the array's item type automatically.

Key line 3: `ItemType<number[]>`
For `number[]`, the result becomes `number`.

## Expected output

```text
7
done
```

## Common beginner mistakes

- Thinking `infer` creates a runtime variable. It only works in types.
- Forgetting that this example only extracts the type inside an array.
