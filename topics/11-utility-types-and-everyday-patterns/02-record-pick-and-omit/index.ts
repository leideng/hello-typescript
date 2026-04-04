type User = { name: string; age: number; city: string };

const scores: Record<string, number> = { Ava: 95, Ben: 88 };
const summary: Pick<User, "name" | "city"> = { name: "Ava", city: "Busan" };
const noAge: Omit<User, "age"> = { name: "Ava", city: "Busan" };

console.log(scores.Ava);
console.log(summary.city);
console.log(noAge.name);
