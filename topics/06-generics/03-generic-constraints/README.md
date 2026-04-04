# Generic Constraints

## What this project teaches

- How to limit what kinds of values a generic can accept.
- Why a constraint lets TypeScript safely use known properties.
- How `extends` in a generic is about type limits, not inheritance behavior at runtime.

## Run the project

From this project folder, run:

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `T extends { length: number }`
- `{ length: number }` means the value must have a `length` property.

## Key code explanation

Code:

```ts
function logLength<T extends { length: number }>(value: T): number {
  return value.length;
}

console.log(logLength("hello"));
console.log(logLength([1, 2, 3]));
```

Key line 1: `function logLength<T extends { length: number }>(value: T): number {`
This says `T` can be any type, but only if it has a `length` property.

Key line 2: `return value.length;`
Because of the constraint, TypeScript knows this property is safe to use.

Key line 3: `logLength("hello")`
A string works because strings have a `length`.

Key line 4: `logLength([1, 2, 3])`
An array also works because arrays have a `length`.

## Expected output

```text
5
3
```

## Common beginner mistakes

- Writing a generic function that uses a property without constraining the type first.
- Thinking `extends` here creates a subclass relationship.
- Passing a value that does not have the required property.
