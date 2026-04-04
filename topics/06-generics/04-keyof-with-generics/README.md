# keyof with Generics

## What this project teaches

- How `keyof` turns an object type into a set of valid property names.
- How a generic key can be limited to those valid names.
- Why this pattern is useful when writing reusable helper functions.

## Run the project

From this project folder, run:

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `K extends keyof T`
- `T[K]` means "the type of property `K` on object type `T`".

## Key code explanation

Code:

```ts
function getValue<T, K extends keyof T>(item: T, key: K): T[K] {
  return item[key];
}

const user = { name: "Ada", age: 21 };

console.log(getValue(user, "name"));
console.log(getValue(user, "age"));
```

Key line 1: `K extends keyof T`
This limits `key` so it can only be a real property name from `item`.

Key line 2: `return item[key];`
Because the key is valid, TypeScript can safely read that property.

Key line 3: `getValue(user, "name")`
This returns the `name` property, which is a string.

Key line 4: `getValue(user, "age")`
This returns the `age` property, which is a number.

## Expected output

```text
Ada
21
```

## Common beginner mistakes

- Typing the key as plain `string` and losing safety.
- Forgetting that `keyof T` depends on the specific object type.
- Expecting every property access to return the same type.
