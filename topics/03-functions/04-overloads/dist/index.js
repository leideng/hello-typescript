"use strict";
function format(value) {
    if (typeof value === "number") {
        return `Number: ${value.toFixed(0)}`;
    }
    return `Text: ${value.toUpperCase()}`;
}
console.log(format("hello"));
console.log(format(42));
