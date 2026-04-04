# Excess Property Checks

## What this project teaches

- Why fresh object literals get extra checking.
- How this check helps catch misspelled property names.
- Why a function with a typed object parameter is safer than `any`.

## Run the project

From this project folder, run:

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `theme: string` and `fontSize: number` describe the allowed properties.
- A fresh object literal is checked property by property when passed to a typed function.

## Key code explanation

Code:

```ts
function printSettings(settings: { theme: string; fontSize: number }): void {
  console.log(`Theme: ${settings.theme}`);
  console.log(`Font size: ${settings.fontSize}`);
}

const pageSettings = {
  theme: "light",
  fontSize: 16,
};

printSettings(pageSettings);
```

Key line 1: The function parameter lists the exact properties the object must have.

Key line 2: `pageSettings` matches those property names, so it passes the check.

Key line 3: A misspelling like `fontsize` would be caught when you use a fresh object literal.

## Expected output

```text
Theme: light
Font size: 16
```

## Common beginner mistakes

- Thinking extra property checks happen everywhere. They mainly appear on fresh object literals.
- Misspelling a property name and then wondering why TypeScript rejects the object.
- Using `any` and losing the check completely.
