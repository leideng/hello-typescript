# Global Declarations and Ambient Namespaces

## What this project teaches

- How some types are available globally through declarations.

## Run the project

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `declare namespace SchoolApp { ... }`
- `const level: SchoolApp.Level = "beginner";`

## Key code explanation

The declaration file creates a global namespace type.
The TypeScript file can then use `SchoolApp.Level` without importing it from another file.

## Expected output

```text
beginner
```

## Common beginner mistakes

- Expecting a namespace declaration to create a runtime object.
- Forgetting that ambient declarations only describe types.
