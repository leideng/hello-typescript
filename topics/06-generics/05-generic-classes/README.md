# Generic Classes

## What this project teaches

- How a class can keep one type parameter across its members.
- How a generic class works like a generic function with state.
- Why this is useful for simple containers.

## Run the project

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `class StorageBox<T>`

## Key code explanation

The class keeps the same type `T` for the constructor value and the `getValue` method.

## Expected output

```text
notes
12
```

## Common beginner mistakes

- Expecting one instance to hold multiple unrelated types.
- Forgetting to provide the generic type argument when it is helpful.
