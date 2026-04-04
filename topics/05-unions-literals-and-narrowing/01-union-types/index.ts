type Result = number | "perfect" | "keep trying";

const numberResult: Result = 97;
const labelResult: Result = "perfect";
const encouragement: Result = "keep trying";

function describe(result: Result) {
  if (typeof result === "number") {
    console.log("Number score:", result.toFixed(1));
  } else {
    console.log("Label:", result.toUpperCase());
  }
}

describe(numberResult);
describe(labelResult);
describe(encouragement);
