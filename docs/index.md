---
layout: default
title: Hello TypeScript
nav_order: 1
---

# Hello TypeScript

This site is a beginner-first guide to small TypeScript projects.

The examples in this repository are designed to teach one idea at a time. Each lesson is small, runnable, and focused on helping a new learner understand both the TypeScript syntax and the program output.

## Start Here

- [Learning Path](./learning-path.md)
- [Hello World](./01-getting-started-hello-world.md)
- [Variables and Primitive Types](./02-core-types-variables-and-primitives.md)
- [Function Basics](./03-functions-function-basics.md)

## How to Use This Site

1. Start with the first lesson and move forward in order.
2. Read the short explanation before looking at the code.
3. Run the project locally.
4. Compare the code with the output.
5. Change one small thing and run it again.

## Repository Layout

The learning projects live under `topics/`.

Each project is self-contained and includes:

- `src/` for TypeScript code
- `doc/` for lesson notes
- `package.json` for scripts
- `tsconfig.json` for TypeScript configuration

## Local Run Pattern

Most projects in this repository follow the same basic steps:

```bash
npm install
npm run build
npm run start
```

If a project already has `node_modules` installed, you usually only need:

```bash
npm run build
npm run start
```
