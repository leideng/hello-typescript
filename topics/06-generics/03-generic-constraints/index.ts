function logLength<T extends { length: number }>(value: T): number {
  return value.length;
}

console.log(logLength("hello"));
console.log(logLength([1, 2, 3]));
