---
layout: default
title: Hello World
nav_order: 3
---

# Hello World

This lesson introduces the smallest possible TypeScript program in this repository.

## What You Learn

- How to declare a variable with a type annotation
- How to print a value with `console.log`
- How to build and run a TypeScript project

## Project Folder

`topics/01-getting-started/01-hello-world`

## Code

```ts
const message: string = "Hello, TypeScript!";

console.log(message);
```

## Important Syntax

- `const` creates a variable that should not be reassigned.
- `message` is the variable name.
- `: string` means the variable must contain text.
- `console.log(...)` prints output to the terminal.

## How to Run It

From `topics/01-getting-started/01-hello-world`, run:

```bash
npm run build
npm run start
```

## Expected Output

```text
Hello, TypeScript!
```

## Common Beginner Mistakes

- Forgetting to run the build step before start
- Misspelling `console.log`
- Using `let` when the value does not need to change

## Try a Small Change

Change the text inside `"Hello, TypeScript!"` and run the project again. This is a simple way to confirm you understand where the output comes from.
