# Exclude, Extract, and NonNullable

## What this project teaches

- How built-in utilities filter union types.

## Run the project

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `Exclude<Status, null>`
- `Extract<OnlyText, "ready">`
- `NonNullable<Status>`

## Key code explanation

Code:

```ts
type Status = "ready" | "error" | null;

type OnlyText = Exclude<Status, null>;
type JustReady = Extract<OnlyText, "ready">;
type SafeStatus = NonNullable<Status>;
```

Key line 1: `Exclude<Status, null>`
This removes `null` from the union.

Key line 2: `Extract<OnlyText, "ready">`
This keeps only the `"ready"` part.

Key line 3: `NonNullable<Status>`
This removes both `null` and `undefined` if they are present.

## Expected output

```text
ready
error
```

## Common beginner mistakes

- Forgetting that these utilities work on union types.
- Mixing up "remove these members" and "keep only these members."
