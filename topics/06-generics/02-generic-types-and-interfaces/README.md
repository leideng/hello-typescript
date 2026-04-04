# Generic Types and Interfaces

## What this project teaches

- How generics also work in named object shapes.
- How `Box<T>` can store different value types.
- How generic interfaces and type aliases look similar.

## Run the project

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `type Box<T> = { value: T }`
- `interface Pair<T> { first: T; second: T }`

## Key code explanation

`Box<string>` creates a box that must hold text, while `Pair<number>` creates a pair that must hold numbers.

## Expected output

```text
lesson
30
```

## Common beginner mistakes

- Forgetting to fill in the generic type argument.
- Mixing different value types where one generic type is expected.
