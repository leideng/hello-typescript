# JSDoc Type Annotations

## What this project teaches

- How JSDoc can describe types in JavaScript files.

## Run the project

```bash
npm run check
node index.js
```

## Important TypeScript syntax

- `/** @param {number} value */`

## Key code explanation

Code:

```js
/** @param {number} value */
function double(value) {
  return value * 2;
}
```

Key line 1: The JSDoc comment tells TypeScript that `value` must be a number.

Key line 2: The file stays JavaScript, but TypeScript can still type-check it.

## Expected output

```text
10
```

## Common beginner mistakes

- Writing JSDoc comments that do not match the real code.
- Forgetting that JSDoc types only help when checking is enabled.
