const nickname: string | null = null;
const nameToShow = nickname ?? "guest";

function greet(name: string | null | undefined): string {
  const safeName = name ?? "visitor";
  return `Hello, ${safeName}!`;
}

console.log("Nickname result:", nameToShow);
console.log(greet("Nikita"));
console.log(greet(undefined));
