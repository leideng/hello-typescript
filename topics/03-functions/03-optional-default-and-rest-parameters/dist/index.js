"use strict";
function describeDelivery(item, note) {
    const detail = note ? ` (${note})` : "";
    console.log(`Delivering ${item}${detail}.`);
}
function remind(name, attempts = 1) {
    console.log(`${name} has ${attempts} reminder${attempts === 1 ? "" : "s"}.`);
}
function listSupplies(...supplies) {
    console.log(`Supply list: ${supplies.join(", ")}`);
}
describeDelivery("notebook");
describeDelivery("marker set", "fragile");
remind("Ava");
remind("Ava", 3);
listSupplies("pencils", "paper", "tape");
