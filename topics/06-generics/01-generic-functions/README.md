# Generic Functions

## What this project teaches

- How one function can work with different value types.
- What a generic type parameter like `<T>` means.
- Why generics keep type safety better than `any`.

## Run the project

From this project folder, run:

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `function identity<T>(value: T): T`
- `<T>` is a placeholder for a type.
- `: T` on the return type means the function returns the same type it received.

## Key code explanation

Code:

```ts
function identity<T>(value: T): T {
  return value;
}

console.log(identity("book"));
console.log(identity(3));
```

Key line 1: `function identity<T>(value: T): T {`
This declares a generic function.
`T` stands for "some type" that will be decided when the function is called.

Key line 2: `return value;`
The function gives back the same value, so the return type stays matched to the input type.

Key line 3: `console.log(identity("book"));`
Here `T` becomes `string`, so the function returns a string.

Key line 4: `console.log(identity(3));`
Here `T` becomes `number`, so the function returns a number.

## Expected output

```text
book
3
```

## Common beginner mistakes

- Using `any` instead of a generic when you want to preserve the input type.
- Thinking `T` means only one fixed type forever. It can be different on each call.
- Forgetting that the parameter type and return type are connected in this example.
