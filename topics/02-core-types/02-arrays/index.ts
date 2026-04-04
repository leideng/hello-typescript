const colors: string[] = ["red", "green", "blue"];
const lengths: number[] = colors.map((color) => color.length);
const firstColor: string = colors[0];

console.log("Colors:", colors.join(", "));
console.log("Length of each:", lengths);
console.log("First color:", firstColor);
