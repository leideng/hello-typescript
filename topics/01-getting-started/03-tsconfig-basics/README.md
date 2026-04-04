# tsconfig Basics

## What this project teaches

- What `tsconfig.json` is for.
- How `outDir` sends built JavaScript into `dist/`.
- How `strict` checks code before it is emitted.

## Run the project

From this project folder, run:

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `interface Lesson { ... }` describes the shape of an object.
- `tsconfig.json` holds project settings such as `strict` and `outDir`.
- `noEmitOnError` stops TypeScript from writing output when type errors exist.

## Key code explanation

Code:

```ts
interface Lesson {
  title: string;
  ready: boolean;
}

const lesson: Lesson = {
  title: "tsconfig basics",
  ready: true,
};

function reportStatus(item: Lesson): string {
  const status = item.ready ? "ready" : "still working";
  return `${item.title} is ${status} to build.`;
}

console.log(reportStatus(lesson));
```

Key line 1: `interface Lesson { ... }`
This gives the object a clear shape before we use it.

Key line 2: `const lesson: Lesson = ...`
TypeScript checks that `lesson` has both `title` and `ready`.

Key line 3: `return \`${item.title} is ${status} to build.\`;`
The function returns a string built from the typed object.

## Expected output

```text
tsconfig basics is ready to build.
```

## Common beginner mistakes

- Thinking `tsconfig.json` changes the program's logic. It changes how TypeScript checks and builds.
- Forgetting that `outDir` changes where the built JavaScript goes.
- Turning on strict settings and then ignoring the compiler errors they reveal.
