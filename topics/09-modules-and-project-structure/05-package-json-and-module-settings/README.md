# package.json and Module Settings

## What this project teaches

- How `package.json` and `tsconfig.json` work together.
- Why module choices affect how Node.js runs output files.

## Run the project

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `"type": "commonjs"` in `package.json`
- `"module": "CommonJS"` in `tsconfig.json`

## Key code explanation

This project uses a tiny program because the lesson is about configuration.
The important idea is that `package.json` and `tsconfig.json` both affect how module code is built and run.

## Expected output

```text
package.json and tsconfig.json both shape module behavior.
```

## Common beginner mistakes

- Changing only `package.json` or only `tsconfig.json` and expecting the whole module setup to match.
- Treating module settings as pure theory when they directly affect runtime behavior.
