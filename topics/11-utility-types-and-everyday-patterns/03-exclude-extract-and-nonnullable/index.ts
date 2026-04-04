type Status = "ready" | "error" | null;

type OnlyText = Exclude<Status, null>;
type JustReady = Extract<OnlyText, "ready">;
type SafeStatus = NonNullable<Status>;

const first: JustReady = "ready";
const second: SafeStatus = "error";

console.log(first);
console.log(second);
