# Arrays

## What this project teaches

- How to declare typed arrays such as `number[]` and `string[]`.
- That every array element must match the array's element type.
- How to read values from an array and calculate a simple summary.

## Run the project

From this project folder run:

```bash
npm install
npm run build
npm run start
```

## Important TypeScript syntax

- `const numbers: number[] = [...]` declares a list of numbers.
- `const chores: string[] = [...]` declares a list of strings.
- `numbers.reduce((sum, value) => sum + value, 0)` loops over the array to add its elements.

## Key code explanation

```ts
const numbers: number[] = [72, 85, 90];
const chores: string[] = ["sweep", "dishes", "read"];

console.log("Scores:", numbers);
console.log("First chore:", chores[0]);
const average = numbers.reduce((sum, value) => sum + value, 0) / numbers.length;
console.log("Average score:", average);
```

1. `numbers` is declared with `number[]`, so every value inside is a number and `reduce` can add them.
2. `chores` uses `string[]`, so `chores[0]` must be a string.
3. `numbers.reduce(...)` walks through `numbers` to produce a sum; dividing by `numbers.length` yields the average.

## Expected output

```text
Scores: 72,85,90
First chore: sweep
Average score: 82.33333333333333
```

## Common beginner mistakes

- Mixing element types, like putting `"sweep"` into `number[]`.
- Forgetting to access an array entry with `[index]`.
- Expecting `reduce` to work before declaring an array as `number[]`.
