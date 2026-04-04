type Label<T> = T extends string ? "text" : "other";

const first: Label<string> = "text";
const second: Label<number> = "other";

console.log(first);
console.log(second);
