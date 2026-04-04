"use strict";
function announce(name) {
    console.log(`${this.prefix} ${name}`);
}
function printScore({ name, score }) {
    console.log(`${name} scored ${score}`);
}
announce.call({ prefix: "Winner:" }, "Mina");
printScore({ name: "Mina", score: 98 });
