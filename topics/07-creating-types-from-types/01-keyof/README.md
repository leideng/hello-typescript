# keyof

## What this project teaches

- How `keyof` turns an object type into a union of property names.
- Why that union is useful for safer code.

## Run the project

From this project folder, run:

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `type UserKey = keyof User`
- `keyof` reads property names from an existing type.

## Key code explanation

Code:

```ts
type User = {
  name: string;
  age: number;
};

type UserKey = keyof User;

const firstKey: UserKey = "name";
const secondKey: UserKey = "age";
```

Key line 1: `type User = { ... }`
This defines an object type with two properties.

Key line 2: `type UserKey = keyof User;`
This turns the property names into the union `"name" | "age"`.

Key line 3: `const firstKey: UserKey = "name";`
This works because `"name"` is one of the allowed keys.

## Expected output

```text
name
age
```

## Common beginner mistakes

- Thinking `keyof` reads property values. It reads property names.
- Forgetting that the result is a union of exact strings.
