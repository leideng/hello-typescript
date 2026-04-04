# Optional, Default, and Rest Parameters

## What this project teaches

- How to mark a parameter as optional so the caller can skip it.
- How to give a parameter a default when the caller leaves it out.
- How to gather any number of arguments with a rest parameter.

## Run the project

From this project folder, run:

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `note?: string` marks `note` as optional and still type-safe.
- `attempts = 1` gives the parameter a default value when it is not passed.
- `...supplies: string[]` collects all remaining arguments into a typed array.

## Key code explanation

Code:

```ts
function describeDelivery(item: string, note?: string) {
  const detail = note ? ` (${note})` : "";
  console.log(`Delivering ${item}${detail}.`);
}

function remind(name: string, attempts = 1) {
  console.log(`${name} has ${attempts} reminder${attempts === 1 ? "" : "s"}.`);
}

function listSupplies(...supplies: string[]) {
  console.log(`Supply list: ${supplies.join(", ")}`);
}

describeDelivery("notebook");
describeDelivery("marker set", "fragile");
remind("Ava");
remind("Ava", 3);
listSupplies("pencils", "paper", "tape");
```

Key line 1: `function describeDelivery(item: string, note?: string) {`
The `note` parameter ends with `?`, so callers can omit it safely when there is no extra instruction.

Key line 2: `function remind(name: string, attempts = 1) {`
The `= 1` sets a default so the function still runs even when the caller forgets the second argument.

Key line 3: `function listSupplies(...supplies: string[]) {`
The `...supplies` rest parameter collects every argument into the `supplies` array for easier logging.

## Expected output

```text
Delivering notebook.
Delivering marker set (fragile).
Ava has 1 reminder.
Ava has 3 reminders.
Supply list: pencils, paper, tape
```

## Common beginner mistakes

- Forgetting to add `?` and then trying to call the function with and without that argument.
- Relying on JavaScript defaults instead of explicitly giving one, which can change later.
- Passing multiple values without the rest parameter, which would raise a compile-time error.
