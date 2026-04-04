type Named = { name: string };
type NamedWithAge = { name: string; age: number };

const student: NamedWithAge = { name: "Noa", age: 14 };
const person: Named = student;

console.log(person.name);
