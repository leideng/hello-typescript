# Checking JavaScript Files

## What this project teaches

- How TypeScript can check plain JavaScript files.

## Run the project

```bash
npm run check
node index.js
```

## Important TypeScript syntax

- `// @ts-check`
- `"allowJs": true`
- `"checkJs": true`

## Key code explanation

Code:

```js
// @ts-check

const message = "Checking JavaScript";
console.log(message);
```

Key line 1: `// @ts-check`
This turns on TypeScript checking for this JavaScript file.

Key line 2: `const message = ...`
The file is still ordinary JavaScript, but TypeScript can now check it.

## Expected output

```text
Checking JavaScript
```

## Common beginner mistakes

- Thinking you must rename a file to `.ts` before TypeScript can help.
- Forgetting to enable both `allowJs` and `checkJs` in the config.
