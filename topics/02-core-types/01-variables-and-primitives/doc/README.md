# Variables and Primitive Types

## What this project teaches

- How to create typed variables in TypeScript.
- The primitive types `string`, `number`, and `boolean`.
- How TypeScript checks variable types at compile time.

## Run the project

From this project folder, run:

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `const studentName: string = "Leo";`
- `const age: number = 21;`
- `const isLearningTypeScript: boolean = true;`

Type annotations after `:` tell TypeScript what values are allowed.

## Expected output

```text
Name: Leo
Age: 21
Learning TypeScript: true
```

## Common beginner mistakes

- Using quotes around numbers, like `"21"`, when the type is `number`.
- Forgetting that `true` and `false` are booleans, not strings.
- Trying to reassign a `const` variable.
