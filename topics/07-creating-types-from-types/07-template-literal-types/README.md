# Template Literal Types

## What this project teaches

- How TypeScript can build string literal types from smaller parts.
- Why this helps make string-based APIs more specific.

## Run the project

From this project folder, run:

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- ``type EventName = `${Action}Changed` ``
- Backticks in a type can combine string literal pieces.

## Key code explanation

Code:

```ts
type Action = "name" | "age";
type EventName = `${Action}Changed`;

const firstEvent: EventName = "nameChanged";
const secondEvent: EventName = "ageChanged";
```

Key line 1: `type Action = "name" | "age";`
This starts with a small set of allowed strings.

Key line 2: `type EventName = \`${Action}Changed\`;`
This builds new string literal types from those pieces.

Key line 3: `const firstEvent: EventName = "nameChanged";`
This works because the string matches one of the allowed results.

## Expected output

```text
nameChanged
ageChanged
```

## Common beginner mistakes

- Thinking template literal types are the same as normal template strings at runtime.
- Using a string that does not exactly match the built type.
