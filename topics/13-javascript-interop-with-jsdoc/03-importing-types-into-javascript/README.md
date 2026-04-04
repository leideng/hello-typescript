# Importing Types into JavaScript

## What this project teaches

- How JavaScript files can refer to types with JSDoc.

## Run the project

```bash
npm run check
node index.js
```

## Important TypeScript syntax

- `/** @type {import("./models").User} */`

## Key code explanation

Code:

```js
/** @type {import("./models").User} */
const user = { name: "Kai" };
```

Key line 1: `import("./models").User`
This reads a type from another file inside a JSDoc comment.

Key line 2: `const user = ...`
The object is checked against that imported type.

## Expected output

```text
Kai
```

## Common beginner mistakes

- Trying to use a type import like a runtime import in JavaScript.
- Forgetting that this syntax belongs inside JSDoc comments.
