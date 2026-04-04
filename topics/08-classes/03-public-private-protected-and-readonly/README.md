# Public, Private, Protected, and Readonly

## What this project teaches

- How classes control member access.
- What `readonly` means on a class property.

## Run the project

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `readonly id: number`
- `private balance: number`

## Key code explanation

Code:

```ts
class Account {
  readonly id: number;
  private balance: number;
```

Key line 1: `readonly id: number`
This field can be assigned in the constructor, but not changed later.

Key line 2: `private balance: number`
This field can only be used inside the class.

Key line 3: `showBalance(): void`
The class provides a method to reveal the balance safely.

## Expected output

```text
50
```

## Common beginner mistakes

- Trying to change a `readonly` property after construction.
- Trying to read a `private` field directly from outside the class.
