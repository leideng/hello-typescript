# Namespaces

## What this project teaches

- How namespaces group related names in older TypeScript patterns.

## Run the project

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `namespace Study { ... }`
- `export const topic = "namespaces"`

## Key code explanation

Code:

```ts
namespace Study {
  export const topic = "namespaces";
}

console.log(Study.topic);
```

Key line 1: `namespace Study {`
This groups related names under one container.

Key line 2: `export const topic = ...`
`export` makes the value available outside the namespace block.

Key line 3: `Study.topic`
The value is read through the namespace name.

## Expected output

```text
namespaces
```

## Common beginner mistakes

- Confusing namespaces with modern ES modules.
- Forgetting that namespaces are mostly a reference topic in newer projects.
