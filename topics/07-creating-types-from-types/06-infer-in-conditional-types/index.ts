type ItemType<T> = T extends Array<infer U> ? U : T;

const numberItem: ItemType<number[]> = 7;
const stringItem: ItemType<string[]> = "done";

console.log(numberItem);
console.log(stringItem);
