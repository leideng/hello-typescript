# extends, implements, and abstract Classes

## What this project teaches

- How classes can inherit behavior.
- How `implements` checks a class shape.
- How abstract classes require subclasses to finish the design.

## Run the project

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `class Student extends Person`
- `implements Greeter`
- `abstract role(): string`

## Key code explanation

Code:

```ts
interface Greeter {
  greet(): string;
}

abstract class Person {
  constructor(public name: string) {}
  abstract role(): string;
}
```

Key line 1: `implements Greeter`
This means the class must provide a `greet` method.

Key line 2: `abstract class Person`
This class is a base design and cannot be created directly.

Key line 3: `class Student extends Person`
This class inherits from `Person` and fills in the missing `role` method.

## Expected output

```text
Mia is a student.
```

## Common beginner mistakes

- Trying to create an instance of an abstract class directly.
- Confusing `extends` with `implements`. `extends` inherits; `implements` checks a shape.
