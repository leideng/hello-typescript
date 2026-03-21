---
layout: default
title: Variables and Primitive Types
nav_order: 4
---

# Variables and Primitive Types

This lesson shows how TypeScript checks simple values such as text, numbers, and booleans.

## What You Learn

- How to write typed variables
- The primitive types `string`, `number`, and `boolean`
- How TypeScript catches type mismatches before the program runs

## Project Folder

`topics/02-core-types/01-variables-and-primitives`

## Code

```ts
const studentName: string = "Leo";
const age: number = 21;
const isLearningTypeScript: boolean = true;

console.log("Name:", studentName);
console.log("Age:", age);
console.log("Learning TypeScript:", isLearningTypeScript);
```

## Important Syntax

- `: string` means the value must be text
- `: number` means the value must be a number
- `: boolean` means the value must be either `true` or `false`

Type annotations come after the variable name and a colon. They tell TypeScript what kind of value is allowed.

## How to Run It

From `topics/02-core-types/01-variables-and-primitives`, run:

```bash
npm run build
npm run start
```

## Expected Output

```text
Name: Leo
Age: 21
Learning TypeScript: true
```

## Common Beginner Mistakes

- Writing `"21"` when the type should be `number`
- Writing `"true"` when the type should be `boolean`
- Trying to reassign a `const` variable

## Try a Small Change

Change `age` to another number and rerun the program. Then try changing it to text and notice what TypeScript reports during the build.
