function announce(this: { prefix: string }, name: string): void {
  console.log(`${this.prefix} ${name}`);
}

function printScore(
  { name, score }: { name: string; score: number }
): void {
  console.log(`${name} scored ${score}`);
}

announce.call({ prefix: "Winner:" }, "Mina");
printScore({ name: "Mina", score: 98 });
