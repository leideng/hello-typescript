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

## Line-by-line code explanation

Code:

```ts
const studentName: string = "Leo";
const age: number = 21;
const isLearningTypeScript: boolean = true;

console.log("Name:", studentName);
console.log("Age:", age);
console.log("Learning TypeScript:", isLearningTypeScript);
```

Line 1: `const studentName: string = "Leo";`
This creates a variable named `studentName`.
`: string` means the variable must store text.
The value `"Leo"` is a string, so it matches the type.

Line 2: `const age: number = 21;`
This creates a variable named `age`.
`: number` means the variable must store a number.
The value `21` is a number, so it is valid.

Line 3: `const isLearningTypeScript: boolean = true;`
This creates a variable named `isLearningTypeScript`.
`: boolean` means the variable must be either `true` or `false`.
Here the value is `true`.

Line 4: This is a blank line.
It separates the variable declarations from the output statements.

Line 5: `console.log("Name:", studentName);`
This prints the label `"Name:"` and then the value stored in `studentName`.

Line 6: `console.log("Age:", age);`
This prints the label `"Age:"` and then the value stored in `age`.

Line 7: `console.log("Learning TypeScript:", isLearningTypeScript);`
This prints the label `"Learning TypeScript:"` and then the boolean value stored in `isLearningTypeScript`.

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
