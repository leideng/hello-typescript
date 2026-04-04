function describeDelivery(item: string, note?: string): void {
  const detail = note ? ` (${note})` : "";
  console.log(`Delivering ${item}${detail}.`);
}

function remind(name: string, attempts = 1): void {
  console.log(`${name} has ${attempts} reminder${attempts === 1 ? "" : "s"}.`);
}

function listSupplies(...supplies: string[]): void {
  console.log(`Supply list: ${supplies.join(", ")}`);
}

describeDelivery("notebook");
describeDelivery("marker set", "fragile");
remind("Ava");
remind("Ava", 3);
listSupplies("pencils", "paper", "tape");
