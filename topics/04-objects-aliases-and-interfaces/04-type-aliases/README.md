# Type Aliases

## What this project teaches

- How to give a reusable name to a type.
- Why aliases reduce repeated type writing.
- How a named type can be used in variables and functions.

## Run the project

From this project folder, run:

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `type Book = { ... }` creates a reusable type alias.
- `const book: Book = ...` applies that alias to a value.

## Key code explanation

Code:

```ts
type Book = {
  title: string;
  pages: number;
};

const book: Book = {
  title: "Type Basics",
  pages: 120,
};

function describeBook(item: Book): string {
  return `${item.title} has ${item.pages} pages.`;
}
```

Key line 1: `type Book = ...` gives the object shape a short reusable name.

Key line 2: `const book: Book = ...` checks the object against that named type.

Key line 3: `describeBook(item: Book)` reuses the same type in a function.

## Expected output

```text
Type Basics has 120 pages.
```

## Common beginner mistakes

- Treating a type alias like a runtime value. It only exists during type checking.
- Repeating the same object type instead of reusing the alias.
- Forgetting required properties when creating a value of that type.
