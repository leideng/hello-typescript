type Result<T = string> = {
  value: T;
};

const message: Result = { value: "ready" };
const count: Result<number> = { value: 5 };

console.log(message.value);
console.log(count.value);
