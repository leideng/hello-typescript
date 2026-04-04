# Generic Types and Interfaces

## What this project teaches

- How generics can be used in object types, not only in functions.
- How a type alias and an interface can both be generic.
- How one generic parameter keeps related values consistent.

## Run the project

From this project folder, run:

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `type Box<T> = { value: T }`
- `interface Pair<T> { first: T; second: T }`
- `Box<string>` fills in `T` with `string`.

## Key code explanation

Code:

```ts
type Box<T> = { value: T };

interface Pair<T> {
  first: T;
  second: T;
}

const messageBox: Box<string> = { value: "lesson" };
const scorePair: Pair<number> = { first: 10, second: 20 };

console.log(messageBox.value);
console.log(scorePair.first + scorePair.second);
```

Key line 1: `type Box<T> = { value: T };`
This creates a reusable object shape where the type of `value` can change.

Key line 2: `interface Pair<T> { ... }`
This interface does the same idea with two properties that must use the same type.

Key line 3: `const messageBox: Box<string> = ...`
Here `T` becomes `string`, so `messageBox.value` must be text.

Key line 4: `const scorePair: Pair<number> = ...`
Here `T` becomes `number`, so both `first` and `second` must be numbers.

## Expected output

```text
lesson
30
```

## Common beginner mistakes

- Forgetting to provide a generic type argument when it helps readability.
- Mixing types inside a generic shape that is supposed to stay consistent.
- Thinking type aliases can be generic but interfaces cannot. Both can.
