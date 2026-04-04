# Extending Types and Intersections

## What this project teaches

- How interfaces can extend other interfaces.
- How intersections combine multiple type pieces.
- How bigger object shapes can be built from smaller ones.

## Run the project

From this project folder, run:

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `interface StudentContact extends NamedPerson` copies properties into a new interface.
- `NamedPerson & HasGrade` combines two object types into one.

## Key code explanation

Code:

```ts
interface NamedPerson {
  name: string;
}

interface StudentContact extends NamedPerson {
  email: string;
}

type HasGrade = {
  grade: number;
};

const report: StudentContact & HasGrade = {
  name: "Lina",
  email: "lina@example.com",
  grade: 5,
};
```

Key line 1: `extends` builds a new interface from a smaller one.

Key line 2: `StudentContact & HasGrade` joins two type pieces into one value shape.

Key line 3: The final object must satisfy all required properties from both parts.

## Expected output

```text
Lina | lina@example.com | grade 5
```

## Common beginner mistakes

- Thinking `extends` and `&` do the same job in every situation.
- Forgetting that intersections require all properties from every side.
- Building very large types before learners understand the smaller pieces.
