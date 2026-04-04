# Class Fields and Methods

## What this project teaches

- How a class groups data and behavior.
- How fields and methods work together.

## Run the project

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `class Timer`
- `label: string`
- `show(): void`

## Key code explanation

Code:

```ts
class Timer {
  label: string = "Study timer";

  show(): void {
    console.log(`${this.label} is ready.`);
  }
}

new Timer().show();
```

Key line 1: `class Timer {`
This starts a class, which is a blueprint for making objects.

Key line 2: `label: string = "Study timer";`
This field stores text on each `Timer` object.

Key line 3: `show(): void { ... }`
This method uses the field and prints a message.

Key line 4: `new Timer().show();`
This creates an object from the class and runs its method.

## Expected output

```text
Study timer is ready.
```

## Common beginner mistakes

- Forgetting to use `new` when creating a class instance.
- Mixing up a field like `label` with a method like `show`.
