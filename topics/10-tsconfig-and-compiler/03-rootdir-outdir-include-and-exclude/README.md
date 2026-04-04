# rootDir, outDir, include, and exclude

## What this project teaches

- How TypeScript chooses source files.
- Where build output is written.

## Run the project

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `"rootDir": "."`
- `"outDir": "dist"`
- `"include": ["*.ts"]`
- `"exclude": ["dist"]`

## Key code explanation

This lesson is about how TypeScript chooses source files and where it writes output.
The code stays tiny so the configuration stays the main focus.

## Expected output

```text
Source files come from rootDir and output goes to outDir.
```

## Common beginner mistakes

- Forgetting to exclude build output.
- Assuming `outDir` changes where source files live.
