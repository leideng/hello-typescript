# Generic Classes

## What this project teaches

- How a class can use a generic type parameter.
- How that type stays connected across the class's members.
- Why generic classes are useful for simple containers.

## Run the project

From this project folder, run:

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `class StorageBox<T>`
- `constructor(private value: T)`
- `getValue(): T`

## Key code explanation

Code:

```ts
class StorageBox<T> {
  constructor(private value: T) {}

  getValue(): T {
    return this.value;
  }
}

console.log(new StorageBox<string>("notes").getValue());
console.log(new StorageBox<number>(12).getValue());
```

Key line 1: `class StorageBox<T> {`
This class works with a type placeholder named `T`.

Key line 2: `constructor(private value: T) {}`
The class stores one value, and that value must match `T`.

Key line 3: `getValue(): T`
The method returns the same type the box was created with.

Key line 4: `new StorageBox<string>("notes")`
This creates a box that stores strings.

## Expected output

```text
notes
12
```

## Common beginner mistakes

- Mixing multiple unrelated types in one class instance.
- Forgetting that the constructor value and return type are linked.
- Thinking generic classes are only for advanced code. They can be simple containers too.
