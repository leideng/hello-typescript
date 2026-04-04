# AGENTS.md

This repository is a beginner-first TypeScript learning workspace.

## Goal

- Keep examples small, runnable, and easy to read.
- Teach one TypeScript topic at a time.
- Prefer clarity over cleverness.
- Assume the reader is new to TypeScript and may also be new to JavaScript tooling.
- Build understanding piece by piece through small projects.

## Repository Structure

- Treat `topics.yaml` as the canonical curriculum guideline for topic order, project paths, status, and later automation.
- Put each learning topic in its own folder under `topics/`.
- Put each example project in a subfolder inside that topic.
- Keep each project self-contained so it can be read and run on its own.
- Put TypeScript source files directly in the project root folder.
- Put documentation in a root-level `README.md`.
- Keep test data or sample input files in a `data/` folder when needed.
- Every project should contain `package.json`, `tsconfig.json`, source files in the root, and `README.md`.

Example:

```text
topics/
  01-getting-started/
    01-hello-world/
      package.json
      tsconfig.json
      README.md
      index.ts
      data/
```

## Learning Order

- Start with the basics before moving to advanced language features.
- Prefer this sequence unless there is a strong reason to change it.
- Variables and primitive types come first.
- Functions come next.
- Arrays and objects should follow.
- Then introduce unions and literal types.
- Then type aliases and interfaces.
- Then narrowing and type guards.
- Then generics.
- Teach classes only after the core type system is comfortable.
- Then modules and project structure.
- Then async code and promises.

## Content Rules

- Each project should focus on one main idea or one closely related pair of ideas.
- Keep examples practical but very small.
- Keep the main source file for each project as short as possible.
- The preferred limit is 20 lines or fewer for the main source file.
- If the lesson cannot be taught clearly within 20 lines, keep the main source file to 50 lines or fewer.
- If 50 lines is still not enough, keep the main source file to 100 lines or fewer and trim anything that is not central to the lesson.
- Prefer plain TypeScript and Node.js before introducing frameworks.
- Prefer built-in platform features before adding external packages.
- Do not introduce advanced patterns early just because they are considered idiomatic.
- If JavaScript knowledge is required to understand an example, explain that part briefly.
- Add comments only when they help a beginner understand something non-obvious.
- Keep code ASCII unless there is a strong reason not to.

## Documentation Rules

- Every project should have a root-level `README.md`.
- Documentation should explain what the example teaches.
- Documentation should explain how to run it.
- Documentation should explain the important TypeScript syntax in the code.
- Documentation should include a code explanation section for the key lines in the example.
- The explanation should walk through the important code in order and explain it in simple language for beginners.
- The explanation does not need to describe every single line. Focus on the key code that teaches the lesson.
- Documentation should explain the expected output or behavior.
- Documentation should mention common beginner mistakes when relevant.
- Write in simple language.
- Avoid assuming prior TypeScript knowledge.
- When introducing new TypeScript keywords or syntax, explain them briefly.

## Naming

- Topic folders should use ordered prefixes such as `01-`, `02-`, `03-`.
- Project folders should also use ordered prefixes such as `01-hello-world`.
- Use descriptive names that make the learning path obvious.

## Tooling Guidance

- Keep tooling simple.
- Prefer `tsc` and `node` before adding heavier tools.
- Add linting, formatting, test runners, or bundlers only when they support the current lesson.
- Use strict TypeScript settings once the project is ready for them, but do not let configuration complexity overshadow the lesson.

## Change Guidance

- Do not replace simple examples with more advanced or more compact TypeScript unless the lesson requires it.
- When adding or reorganizing topics or projects, follow `topics.yaml` as the source of truth and update it when the curriculum changes.
- If you add a new topic, place it at the correct point in the learning sequence.
- If you change code, update the matching documentation in the same project.
- Prefer edits that make the repository easier to learn from, not just more feature-rich.
