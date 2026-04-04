# Hello TypeScript

A beginner-first TypeScript learning workspace built from small, focused projects.

## Who this repository is for

This repository is for learners who are new to TypeScript.
It is also a good fit for learners who are still getting comfortable with JavaScript tooling.

## How to use this repository

Start with Topic 01 and move forward in order.
Each project teaches one main idea and keeps the code small.
The full curriculum in `topics.yaml` is now implemented and ready to study from start to finish.

For each project:

1. Read the project's `README.md`.
2. Look at the TypeScript file in the project root.
3. Run the project locally.
4. Change a small part of the code and run it again.

Each project `README.md` should explain the lesson in simple language, show how to run the example, and include a key code explanation section that walks through the important code in order. It should explain the teaching lines, not every single line.

## Topic Tree

The full topic layout is defined in `topics.yaml`.
The directory tree below shows the current curriculum structure.

```text
topics
├── 01-getting-started
│   ├── 01-hello-world
│   ├── 02-build-and-run-with-tsc
│   └── 03-tsconfig-basics
├── 02-core-types
│   ├── 01-variables-and-primitives
│   ├── 02-arrays
│   ├── 03-basic-objects
│   ├── 04-type-annotations-and-inference
│   ├── 05-null-and-undefined
│   └── 06-any-unknown-and-never
├── 03-functions
│   ├── 01-function-basics
│   ├── 02-function-type-expressions
│   ├── 03-optional-default-and-rest-parameters
│   ├── 04-overloads
│   └── 05-this-and-parameter-destructuring
├── 04-objects-aliases-and-interfaces
│   ├── 01-object-types
│   ├── 02-optional-and-readonly-properties
│   ├── 03-excess-property-checks
│   ├── 04-type-aliases
│   ├── 05-interfaces
│   ├── 06-extending-types-and-intersections
│   └── 07-index-signatures-and-generic-object-types
├── 05-unions-literals-and-narrowing
│   ├── 01-union-types
│   ├── 02-literal-types
│   ├── 03-narrowing-with-typeof-and-equality
│   ├── 04-narrowing-with-in-and-instanceof
│   ├── 05-truthiness-and-control-flow-analysis
│   ├── 06-user-defined-type-guards
│   └── 07-discriminated-unions-and-exhaustiveness
├── 06-generics
│   ├── 01-generic-functions
│   ├── 02-generic-types-and-interfaces
│   ├── 03-generic-constraints
│   ├── 04-keyof-with-generics
│   ├── 05-generic-classes
│   └── 06-generic-parameter-defaults
├── 07-creating-types-from-types
│   ├── 01-keyof
│   ├── 02-typeof-in-type-positions
│   ├── 03-indexed-access-types
│   ├── 04-mapped-types
│   ├── 05-conditional-types
│   ├── 06-infer-in-conditional-types
│   └── 07-template-literal-types
├── 08-classes
│   ├── 01-class-fields-and-methods
│   ├── 02-constructors-and-parameter-properties
│   ├── 03-public-private-protected-and-readonly
│   ├── 04-getters-setters-static-and-this
│   ├── 05-extends-implements-and-abstract-classes
│   └── 06-mixins
├── 09-modules-and-project-structure
│   ├── 01-import-and-export-basics
│   ├── 02-type-only-imports-and-exports
│   ├── 03-commonjs-and-esm
│   ├── 04-module-resolution-basics
│   └── 05-package-json-and-module-settings
├── 10-tsconfig-and-compiler
│   ├── 01-build-check-and-watch
│   ├── 02-strict-mode-and-noimplicitany
│   ├── 03-rootdir-outdir-include-and-exclude
│   ├── 04-module-target-and-lib
│   └── 05-noemit-declaration-and-source-maps
├── 11-utility-types-and-everyday-patterns
│   ├── 01-partial-required-readonly
│   ├── 02-record-pick-and-omit
│   ├── 03-exclude-extract-and-nonnullable
│   └── 04-parameters-returntype-and-awaited
├── 12-declaration-files-and-libraries
│   ├── 01-using-existing-type-definitions
│   ├── 02-what-is-a-dts-file
│   ├── 03-module-declarations
│   ├── 04-global-declarations-and-ambient-namespaces
│   └── 05-publishing-types-overview
├── 13-javascript-interop-with-jsdoc
│   ├── 01-checking-javascript-files
│   ├── 02-jsdoc-type-annotations
│   └── 03-importing-types-into-javascript
└── 14-special-and-reference-topics
    ├── 01-enums
    ├── 02-type-compatibility
    └── 03-namespaces
```

## Learning Order

This repository currently follows this topic order:

1. Getting Started
2. Core Types
3. Functions
4. Objects, Aliases, and Interfaces
5. Unions, Literals, and Narrowing
6. Generics
7. Creating Types from Types
8. Classes
9. Modules and Project Structure
10. tsconfig and Compiler Workflow
11. Utility Types and Everyday Patterns
12. Declaration Files and Libraries
13. JavaScript Interop with JSDoc
14. Special and Reference Topics

If you want the smallest path through the repository, start with these early projects:

1. `topics/01-getting-started/01-hello-world`
2. `topics/01-getting-started/02-build-and-run-with-tsc`
3. `topics/01-getting-started/03-tsconfig-basics`
4. `topics/02-core-types/01-variables-and-primitives`
5. `topics/03-functions/01-function-basics`

Then keep moving forward in topic order.

## Extra Notes

- `topics.yaml` is the primary curriculum source for the full topic tree and later agent automation.
- Every topic and project in `topics.yaml` is currently marked `ready`.
- The root `README.md` is the human-friendly entry point, while `topics.yaml` is the machine-friendly source of truth.
- Project source files live in each project root.
- Project documentation lives in each project's root `README.md`.
- Test data or sample input files should go in a `data/` folder when needed.
- The `docs/` folder contains repository-level documentation for the documentation site.
