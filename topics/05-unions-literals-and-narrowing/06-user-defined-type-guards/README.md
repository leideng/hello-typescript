# User-Defined Type Guards

## What this project teaches

- How to move repeated narrowing logic into a function.
- How `value is Type` tells TypeScript what the function proves.
- Why type guards make union-heavy code easier to reuse.

## Run the project

From this project folder, run:

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `pet is Cat` is a user-defined type guard return type.
- TypeScript narrows the value inside branches that use the guard.

## Key code explanation

Code:

```ts
type Cat = { kind: "cat"; lives: number };
type Dog = { kind: "dog"; friendly: boolean };
type Pet = Cat | Dog;

function isCat(pet: Pet): pet is Cat {
  return pet.kind === "cat";
}

function describePet(pet: Pet): void {
  if (isCat(pet)) {
    console.log(`Cat with ${pet.lives} lives left`);
    return;
  }
  console.log(`Dog is friendly: ${pet.friendly}`);
}
```

Key line 1: `pet is Cat` tells TypeScript what becomes true after the function returns `true`.

Key line 2: `if (isCat(pet))` narrows `pet` to `Cat` inside that branch.

Key line 3: The `return` leaves the remaining branch as `Dog`.

## Expected output

```text
Cat with 9 lives left
Dog is friendly: true
```

## Common beginner mistakes

- Returning `boolean` instead of a type predicate like `pet is Cat`.
- Writing a guard that does not really check the right property.
- Forgetting that the guard only narrows inside code paths that use it.
