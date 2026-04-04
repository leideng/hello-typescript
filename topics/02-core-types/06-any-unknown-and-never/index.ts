let unsafeValue: any = "12";
unsafeValue = 12;

const input: unknown = "ready";

function fail(message: string): never {
  throw new Error(message);
}

if (typeof input === "string") {
  console.log("Uppercase:", input.toUpperCase());
}

console.log("Unsafe value:", unsafeValue);
console.log("The fail function exists for impossible cases:", typeof fail);
