# Record, Pick, and Omit

## What this project teaches

- How utility types reuse or remove object properties.

## Run the project

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `Record<string, number>`
- `Pick<User, "name" | "city">`
- `Omit<User, "age">`

## Key code explanation

Code:

```ts
const scores: Record<string, number> = { Ava: 95, Ben: 88 };
const summary: Pick<User, "name" | "city"> = { name: "Ava", city: "Busan" };
const noAge: Omit<User, "age"> = { name: "Ava", city: "Busan" };
```

Key line 1: `Record<string, number>`
This creates an object type where string keys map to numbers.

Key line 2: `Pick<User, "name" | "city">`
This keeps only the chosen properties from `User`.

Key line 3: `Omit<User, "age">`
This removes the `age` property from the type.

## Expected output

```text
95
Busan
Ava
```

## Common beginner mistakes

- Mixing up `Pick` and `Omit`.
- Forgetting that `Record` creates a whole object shape, not a single property.
