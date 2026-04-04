# Constructors and Parameter Properties

## What this project teaches

- How constructors set up a new class instance.
- How parameter properties reduce repeated code.

## Run the project

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `constructor(public title: string, public pages: number)`
- `public` in the constructor creates and assigns the fields at the same time.

## Key code explanation

Code:

```ts
class Book {
  constructor(public title: string, public pages: number) {}
}

const book = new Book("Type Notes", 80);
console.log(`${book.title}: ${book.pages}`);
```

Key line 1: `constructor(...)`
The constructor runs when a new object is created.

Key line 2: `public title: string`
This is a parameter property, so it creates a field and stores the argument automatically.

Key line 3: `new Book("Type Notes", 80)`
This builds a new `Book` object with the given values.

## Expected output

```text
Type Notes: 80
```

## Common beginner mistakes

- Writing separate field assignments when parameter properties already handle them.
- Forgetting that constructor parameters still need types.
