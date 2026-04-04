"use strict";
function fetchName(id) {
    return Promise.resolve(`User ${id}`);
}
const firstParam = [3];
const finalName = "User 3";
console.log(firstParam[0]);
console.log(finalName);
