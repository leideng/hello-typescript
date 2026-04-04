# Function Basics

## What this project teaches

- How to define functions with typed parameters.
- How to define a function return type.
- How to call functions and print the result.

## Run the project

From this project folder, run:

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `function greet(name: string): string { ... }`
- `name: string` means `name` must be text.
- `): string` means the function must return text.

## Line-by-line code explanation

Code:

```ts
function greet(name: string): string {
  return `Hello, ${name}!`;
}

function add(a: number, b: number): number {
  return a + b;
}

console.log(greet("Leo"));
console.log("2 + 3 =", add(2, 3));
```

Line 1: `function greet(name: string): string {`
This defines a function named `greet`.
The parameter `name` must be a string.
The `: string` after the parentheses means the function must return a string.

Line 2: `  return \`Hello, ${name}!\`;`
This sends a string back from the function.
The backticks create a template string.
`${name}` inserts the value of `name` into the text.

Line 3: `}`
This closes the `greet` function.

Line 4: This is a blank line.
It separates the two function definitions.

Line 5: `function add(a: number, b: number): number {`
This defines a function named `add`.
It takes two parameters, `a` and `b`, and both must be numbers.
The return type is also `number`.

Line 6: `  return a + b;`
This adds `a` and `b` together and returns the result.

Line 7: `}`
This closes the `add` function.

Line 8: This is a blank line.
It separates the function definitions from the code that uses them.

Line 9: `console.log(greet("Leo"));`
This calls `greet` with the string `"Leo"`.
The returned text is then printed to the terminal.

Line 10: `console.log("2 + 3 =", add(2, 3));`
This calls `add` with `2` and `3`.
The result is printed after the label `"2 + 3 ="`.

## Expected output

```text
Hello, Leo!
2 + 3 = 5
```

## Common beginner mistakes

- Forgetting to return a value when a return type is declared.
- Passing a string to a parameter that expects a number.
- Mixing up parameter names and argument values.
