# Generic Parameter Defaults

## What this project teaches

- How a generic parameter can have a default type.
- Why defaults make some generic type arguments optional.
- How this reduces repetition while keeping type safety.

## Run the project

From this project folder, run:

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `type Result<T = string> = { value: T }`
- `T = string` means `string` is used when no type argument is written.

## Key code explanation

Code:

```ts
type Result<T = string> = {
  value: T;
};

const message: Result = { value: "ready" };
const count: Result<number> = { value: 5 };

console.log(message.value);
console.log(count.value);
```

Key line 1: `type Result<T = string>`
This gives `T` a default type of `string`.

Key line 2: `const message: Result = ...`
Because no type argument is written, TypeScript uses the default `string`.

Key line 3: `const count: Result<number> = ...`
Here the default is replaced with `number`.

## Expected output

```text
ready
5
```

## Common beginner mistakes

- Thinking the default changes runtime behavior. It only affects type checking.
- Forgetting that you can still override the default with another type.
- Assuming every generic needs an explicit type argument.
