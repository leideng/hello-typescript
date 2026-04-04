# Getters, Setters, static, and this

## What this project teaches

- How getters and setters wrap access to a property.
- How `static` belongs to the class itself.

## Run the project

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `static label = "Counter"`
- `get value()`
- `set value(next: number)`

## Key code explanation

Code:

```ts
class Counter {
  static label = "Counter";
  private _value = 0;

  get value(): number {
    return this._value;
  }

  set value(next: number) {
    this._value = next;
  }
}
```

Key line 1: `static label`
This belongs to the class itself, not to one instance.

Key line 2: `get value()`
This reads the private `_value` like a property.

Key line 3: `set value(next: number)`
This updates the private `_value` like a property assignment.

## Expected output

```text
Counter 3
```

## Common beginner mistakes

- Trying to read a `static` property from an instance.
- Forgetting that getters and setters look like properties, not method calls.
