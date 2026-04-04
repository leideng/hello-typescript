function getValue<T, K extends keyof T>(item: T, key: K): T[K] {
  return item[key];
}

const user = { name: "Ada", age: 21 };

console.log(getValue(user, "name"));
console.log(getValue(user, "age"));
