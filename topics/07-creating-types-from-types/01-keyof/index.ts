type User = {
  name: string;
  age: number;
};

type UserKey = keyof User;

const firstKey: UserKey = "name";
const secondKey: UserKey = "age";

console.log(firstKey);
console.log(secondKey);
