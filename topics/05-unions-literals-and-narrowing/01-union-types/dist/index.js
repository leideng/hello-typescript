"use strict";
const numberResult = 97;
const labelResult = "perfect";
const encouragement = "keep trying";
function describe(result) {
    if (typeof result === "number") {
        console.log("Number score:", result.toFixed(1));
    }
    else {
        console.log("Label:", result.toUpperCase());
    }
}
describe(numberResult);
describe(labelResult);
describe(encouragement);
