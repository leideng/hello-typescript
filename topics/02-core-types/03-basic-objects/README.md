# Basic Objects

## What this project teaches

- How to describe a small object with specific property types.
- How to keep related values together while still honoring TypeScript’s checks.
- How to read and print object properties safely.

## Run the project

From this project folder, run:

```bash
npm run build
npm run start
```

## Important TypeScript syntax

- `const recipe: { name: string; servings: number; ingredients: string[] } = {...};`
- `const ingredientList = recipe.ingredients.join(", ");`
- `console.log("Servings:", recipe.servings);`

## Key code explanation

Code:

```ts
const recipe: {
  name: string;
  servings: number;
  ingredients: string[];
} = {
  name: "Herb tea",
  servings: 2,
  ingredients: ["water", "mint", "honey"],
};

const ingredientList = recipe.ingredients.join(", ");

console.log("Recipe:", recipe.name);
console.log("Servings:", recipe.servings);
console.log("Ingredients:", ingredientList);
```

Key line 1: `const recipe: { ... } = { ... };`
This object literal gives every property a name and type before the value is written, so TypeScript will warn about missing or wrong types.

Key line 2: `const ingredientList = recipe.ingredients.join(", ");`
`recipe.ingredients` stays typed as `string[]`, so `join` is available and we still know the element type is a string.

Key line 3: `console.log("Recipe:", recipe.name);`
Accessing a typed property keeps the type known, and the console output stays readable for beginners.

Key line 4: `console.log("Ingredients:", ingredientList);`
`ingredientList` is a single string built from the typed array, showing how structured data can be flattened for output.

## Expected output

```text
Recipe: Herb tea
Servings: 2
Ingredients: water, mint, honey
```

## Common beginner mistakes

- Forgetting to list all required properties inside the object literal.
- Using the wrong type for a property, such as `servings: "two"` instead of a number.
- Mutating the object with `as any`, which disables TypeScript checks.
