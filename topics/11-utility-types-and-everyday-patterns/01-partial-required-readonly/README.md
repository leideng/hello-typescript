# Partial, Required, and Readonly

## What this project teaches

- How built-in utility types change an object shape.

## Run the project

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `Partial<Profile>`
- `Required<Profile>`
- `Readonly<Profile>`

## Key code explanation

Code:

```ts
type Profile = {
  name: string;
  city?: string;
};

const draft: Partial<Profile> = { name: "Ava" };
const complete: Required<Profile> = { name: "Ava", city: "Seoul" };
const locked: Readonly<Profile> = complete;
```

Key line 1: `Partial<Profile>`
This makes every property optional.

Key line 2: `Required<Profile>`
This makes every property required.

Key line 3: `Readonly<Profile>`
This prevents reassignment of the properties.

## Expected output

```text
Ava
Seoul
```

## Common beginner mistakes

- Thinking utility types change runtime objects. They only change type checking.
- Forgetting what each utility does to optional or writable properties.
