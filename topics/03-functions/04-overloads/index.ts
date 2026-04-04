function format(value: string): string;
function format(value: number): string;
function format(value: string | number): string {
  if (typeof value === "number") {
    return `Number: ${value.toFixed(0)}`;
  }

  return `Text: ${value.toUpperCase()}`;
}

console.log(format("hello"));
console.log(format(42));
