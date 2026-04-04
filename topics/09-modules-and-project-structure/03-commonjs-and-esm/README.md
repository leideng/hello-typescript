# CommonJS and ESM

## What this project teaches

- That Node.js projects may use CommonJS or ESM.
- How module settings affect import and export syntax.

## Run the project

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- CommonJS often uses `require` and `module.exports`.
- ESM often uses `import` and `export`.

## Key code explanation

This lesson keeps the code simple and focuses on the idea that Node.js projects may use two different module systems.
The output prints one short reminder for each system.

## Expected output

```text
module.exports / require
export / import
```

## Common beginner mistakes

- Mixing CommonJS and ESM syntax without checking the project settings.
- Assuming both systems behave exactly the same at runtime.
