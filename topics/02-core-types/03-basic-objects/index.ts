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
