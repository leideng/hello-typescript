# Optional and Readonly Properties

## What this project teaches

- How `?` makes an object property optional.
- How `readonly` prevents reassignment after creation.
- Why these modifiers are useful for everyday object data.

## Run the project

From this project folder, run:

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `nickname?: string` means the property may be missing.
- `readonly id: number` means the property cannot be reassigned.

## Key code explanation

Code:

```ts
type Student = {
  readonly id: number;
  name: string;
  nickname?: string;
};

const student: Student = {
  id: 101,
  name: "Ava",
};

console.log(student.id);
console.log(student.nickname ?? "No nickname yet");
```

Key line 1: `readonly id: number` protects the ID from reassignment.

Key line 2: `nickname?: string` means the property is allowed to be missing.

Key line 3: `student.nickname ?? "No nickname yet"` prints a fallback when the optional property is not present.

## Expected output

```text
101
No nickname yet
```

## Common beginner mistakes

- Forgetting `?` and then omitting the property.
- Expecting `readonly` to freeze the whole object. It only affects that property.
- Using an optional property without checking for `undefined`.
