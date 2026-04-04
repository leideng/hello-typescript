# Interfaces

## What this project teaches

- How to describe an object shape with `interface`.
- How interfaces and type aliases can both describe object shapes.
- Why `interface` is a readable choice for object-focused code.

## Run the project

From this project folder, run:

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `interface Teacher { ... }` defines an object shape.
- `const teacher: Teacher = ...` uses the interface to check a value.

## Key code explanation

Code:

```ts
interface Teacher {
  name: string;
  subject: string;
}

const teacher: Teacher = {
  name: "Mr. Lee",
  subject: "science",
};

console.log(`${teacher.name} teaches ${teacher.subject}.`);
```

Key line 1: `interface Teacher { ... }` names the shape of the object.

Key line 2: `const teacher: Teacher = ...` checks that the object matches the interface.

Key line 3: The template string reads the typed properties and prints them.

## Expected output

```text
Mr. Lee teaches science.
```

## Common beginner mistakes

- Thinking `interface` creates a runtime object. It does not.
- Forgetting required properties when making a value with the interface.
- Mixing up `interface` and `implements`, which appears later with classes.
