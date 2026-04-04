# Object Types

## What this project teaches

- How to describe an object shape directly with property names and types.
- How to store that object in a variable and pass it to a function.
- Why object type checks help catch missing or incorrect properties.

## Run the project

From this project folder, run:

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `{ name: string; age: number }` declares the object's required properties.
- `const profile: { ... } = ...` checks the object when it is created.
- `function describeProfile(user: { ... }): string` checks function input and output.

## Key code explanation

Code:

```ts
const profile: { name: string; age: number } = {
  name: "Sora",
  age: 32,
};

function describeProfile(user: { name: string; age: number }): string {
  return `${user.name} is ${user.age} years old.`;
}

console.log(describeProfile(profile));
```

Key line 1: `const profile: { name: string; age: number } = ...;`
This uses an inline object type to show the shape directly where the object is created.

Key line 2: `function describeProfile(user: { name: string; age: number }): string {`
The parameter uses the same object shape, so the function only accepts the right properties.

Key line 4: `console.log(describeProfile(profile));`
This runs the function and prints a sentence built from the typed object.

## Expected output

```text
Sora is 32 years old.
```

## Common beginner mistakes

- Forgetting to declare every required property when creating an object of a typed shape.
- Letting a function accept `any` instead of a typed object, which makes it harder to catch misused values.
- Mixing up property order (TypeScript allows any order, but clarity matters when you read the object).
