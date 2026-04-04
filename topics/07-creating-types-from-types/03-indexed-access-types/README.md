# Indexed Access Types

## What this project teaches

- How to read one property type from another type.
- Why this avoids repeating type information.

## Run the project

From this project folder, run:

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `type NameType = User["name"]`
- `User["name"]` means "the type of the `name` property on `User`".

## Key code explanation

Code:

```ts
type User = {
  name: string;
  age: number;
};

type NameType = User["name"];
const userName: NameType = "Nora";
```

Key line 1: `type User = { ... }`
This gives us an object type to read from.

Key line 2: `type NameType = User["name"];`
This looks up the type of the `name` property, which is `string`.

Key line 3: `const userName: NameType = "Nora";`
Now the variable must follow that looked-up type.

## Expected output

```text
Nora
```

## Common beginner mistakes

- Thinking `User["name"]` reads a runtime value. It only reads a type.
- Forgetting the property name must already exist on the type.
