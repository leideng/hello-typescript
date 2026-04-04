const targetName: string = "Node learner";

function buildMessage(name: string): string {
  return `Building TypeScript code for ${name}`;
}

const message = buildMessage(targetName);

console.log(message);
