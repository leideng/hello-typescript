"use strict";
const targetName = "Node learner";
function buildMessage(name) {
    return `Building TypeScript code for ${name}`;
}
const message = buildMessage(targetName);
console.log(message);
