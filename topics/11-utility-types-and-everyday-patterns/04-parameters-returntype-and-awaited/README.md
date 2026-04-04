# Parameters, ReturnType, and Awaited

## What this project teaches

- How utility types extract information from function and promise types.

## Run the project

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `Parameters<typeof fetchName>`
- `ReturnType<typeof fetchName>`
- `Awaited<Result>`

## Key code explanation

Code:

```ts
function fetchName(id: number): Promise<string> {
  return Promise.resolve(`User ${id}`);
}

type ParamList = Parameters<typeof fetchName>;
type Result = ReturnType<typeof fetchName>;
type Resolved = Awaited<Result>;
```

Key line 1: `Parameters<typeof fetchName>`
This becomes a tuple of the function's parameter types.

Key line 2: `ReturnType<typeof fetchName>`
This becomes the function's return type.

Key line 3: `Awaited<Result>`
This unwraps the `Promise<string>` into `string`.

## Expected output

```text
3
User 3
```

## Common beginner mistakes

- Forgetting that `typeof fetchName` is needed to read the function's type.
- Expecting `Awaited` to run a promise. It only unwraps the type.
