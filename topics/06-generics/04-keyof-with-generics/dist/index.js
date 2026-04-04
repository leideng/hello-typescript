"use strict";
function getValue(item, key) {
    return item[key];
}
const user = { name: "Ada", age: 21 };
console.log(getValue(user, "name"));
console.log(getValue(user, "age"));
