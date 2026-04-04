# Template Literal Types

## What this project teaches

- How to build string literal types from smaller pieces.
- Why this helps make APIs more specific.

## Run the project

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- ``type EventName = `${Action}Changed` ``

## Key code explanation

The final type builds exact strings like `nameChanged` and `ageChanged`.

## Expected output

```text
nameChanged
ageChanged
```
