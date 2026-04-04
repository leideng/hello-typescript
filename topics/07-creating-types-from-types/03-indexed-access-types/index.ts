type User = {
  name: string;
  age: number;
};

type NameType = User["name"];

const userName: NameType = "Nora";

console.log(userName);
