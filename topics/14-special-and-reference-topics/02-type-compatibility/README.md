# Type Compatibility

## What this project teaches

- How TypeScript compares shapes instead of exact names.

## Run the project

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `type Named = { name: string }`
- `const person: Named = student`

## Key code explanation

Code:

```ts
type Named = { name: string };
type NamedWithAge = { name: string; age: number };

const student: NamedWithAge = { name: "Noa", age: 14 };
const person: Named = student;
```

Key line 1: `NamedWithAge` has all the properties of `Named`, plus one more.

Key line 2: `const person: Named = student;`
This works because TypeScript checks whether the needed shape is present.

## Expected output

```text
Noa
```

## Common beginner mistakes

- Thinking two types must have the same name to be compatible.
- Forgetting that TypeScript often compares object shapes structurally.
