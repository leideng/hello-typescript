"use strict";
const nickname = null;
const nameToShow = nickname ?? "guest";
function greet(name) {
    const safeName = name ?? "visitor";
    return `Hello, ${safeName}!`;
}
console.log("Nickname result:", nameToShow);
console.log(greet("Nikita"));
console.log(greet(undefined));
