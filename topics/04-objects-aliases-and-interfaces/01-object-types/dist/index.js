"use strict";
const profile = {
    name: "Sora",
    age: 32,
};
function describeProfile(user) {
    return `${user.name} is ${user.age} years old.`;
}
console.log(describeProfile(profile));
