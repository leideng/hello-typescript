# Type Annotations and Inference

## What this project teaches

- When TypeScript requires a type annotation and when it can infer a type from the first value.
- How an explicit annotation can guard against future mistakes.
- That inference still keeps type safety once a value is assigned.

## Run the project

From this project folder, run:

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `const annotatedScore: number = 85;`
- `const inferredScore = annotatedScore;`
- `let flexibleScore = inferredScore;`

## Key code explanation

Code:

```ts
const annotatedScore: number = 85;
const inferredScore = annotatedScore;
let flexibleScore = inferredScore;
flexibleScore += 5;

console.log("Annotated score:", annotatedScore);
console.log("Inferred score:", inferredScore);
console.log("Flexible score:", flexibleScore);
```

Key line 1: `const annotatedScore: number = 85;`
This annotation proves to TypeScript that `annotatedScore` must stay a number, so future typos are caught immediately.

Key line 2: `const inferredScore = annotatedScore;`
TypeScript infers `number` here because the value is assigned from a typed variable, so you do not have to repeat the `: number`.

Key line 3: `let flexibleScore = inferredScore;`
`let` lets us change the value later, but the inferred `number` type stays in place to keep the updates safe.

Key line 4: `flexibleScore += 5;`
This uses the inferred type again so `flexibleScore` can only accept numbers even though no annotation is written here.

## Expected output

```text
Annotated score: 85
Inferred score: 85
Flexible score: 90
```

## Common beginner mistakes

- Declaring `let flexibleScore;` without an initial value, which defaults to `any`.
- Reassigning annotated variables to the wrong type (e.g., `annotatedScore = "85"`).
- Thinking inference is less safe than explicit annotations.
