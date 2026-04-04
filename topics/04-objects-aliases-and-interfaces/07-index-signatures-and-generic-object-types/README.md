# Index Signatures and Generic Object Types

## What this project teaches

- How an index signature describes objects used like maps.
- How a generic type can keep the value type reusable.
- Why object maps are useful for everyday keyed data.

## Run the project

From this project folder, run:

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `{ [name: string]: number }` says any string key must map to a number.
- `type Box<T> = { value: T }` creates a reusable generic object type.

## Key code explanation

Code:

```ts
type ScoreMap = {
  [name: string]: number;
};

type Box<T> = {
  value: T;
};

const scores: ScoreMap = {
  Ava: 95,
  Ben: 88,
};

const messageBox: Box<string> = {
  value: "Stored safely",
};
```

Key line 1: The index signature lets any string key point to a number value.

Key line 2: `Box<T>` keeps one property shape but allows different value types later.

Key line 3: `Box<string>` fills in `T` with `string` for this example.

## Expected output

```text
Ava score: 95
Box message: Stored safely
```

## Common beginner mistakes

- Forgetting that every indexed value must match the declared value type.
- Thinking generic syntax changes runtime behavior. It only changes type checking.
- Introducing generics before the learner understands plain object types.
