# Generic Parameter Defaults

## What this project teaches

- How a generic can have a default type.
- Why defaults make some generic arguments optional.
- How this keeps code shorter without losing type safety.

## Run the project

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `type Result<T = string> = { value: T }`

## Key code explanation

If no type argument is provided, `T` becomes `string` by default.

## Expected output

```text
ready
5
```

## Common beginner mistakes

- Thinking defaults affect runtime values.
- Forgetting that you can still override the default with another type.
