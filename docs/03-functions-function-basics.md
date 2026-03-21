---
layout: default
title: Function Basics
nav_order: 5
---

# Function Basics

This lesson introduces functions with typed parameters and typed return values.

## What You Learn

- How to define a function
- How to type function parameters
- How to type the value a function returns
- How to call a function and print the result

## Project Folder

`topics/03-functions/01-function-basics`

## Code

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

## Important Syntax

- `name: string` means the `name` parameter must be text
- `a: number` and `b: number` mean both inputs must be numbers
- `): string` means `greet` must return text
- `): number` means `add` must return a number

The return type appears after the closing parenthesis of the parameter list.

## How to Run It

From `topics/03-functions/01-function-basics`, run:

```bash
npm run build
npm run start
```

## Expected Output

```text
Hello, Leo!
2 + 3 = 5
```

## Common Beginner Mistakes

- Forgetting to return a value when a return type is declared
- Passing text to a parameter that expects a number
- Mixing up parameter names and argument values

## Try a Small Change

Call `greet("Ada")` instead of `greet("Leo")`. Then try changing `add(2, 3)` to `add(10, 5)` and confirm the output changes as expected.
