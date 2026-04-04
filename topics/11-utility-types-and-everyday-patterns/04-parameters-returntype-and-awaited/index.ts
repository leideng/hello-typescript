function fetchName(id: number): Promise<string> {
  return Promise.resolve(`User ${id}`);
}

type ParamList = Parameters<typeof fetchName>;
type Result = ReturnType<typeof fetchName>;
type Resolved = Awaited<Result>;

const firstParam: ParamList = [3];
const finalName: Resolved = "User 3";

console.log(firstParam[0]);
console.log(finalName);
