# Type-Only Imports and Exports

## What this project teaches

- How to import a type without importing a runtime value.
- Why `import type` keeps type code separate.

## Run the project

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `import type { User } from "./models"`
- `import { defaultUser } from "./models"`

## Key code explanation

Code:

```ts
import type { User } from "./models";
import { defaultUser } from "./models";

const user: User = defaultUser;
```

Key line 1: `import type { User } ...`
This imports only the type, not a runtime value.

Key line 2: `import { defaultUser } ...`
This imports a real value the program will use at runtime.

Key line 3: `const user: User = defaultUser;`
The imported value is checked against the imported type.

## Expected output

```text
Ivy
```

## Common beginner mistakes

- Importing a type as though it were a runtime value.
- Forgetting that type-only imports disappear after TypeScript compiles the code.
