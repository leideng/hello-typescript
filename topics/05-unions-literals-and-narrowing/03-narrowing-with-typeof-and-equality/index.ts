type Input = string | number | boolean;

function describe(value: Input) {
  if (typeof value === "string") {
    console.log("Text length:", value.length);
  } else if (typeof value === "number") {
    console.log("Rounded number:", value.toFixed(1));
  } else if (value === true) {
    console.log("Boolean is true");
  } else {
    console.log("Boolean is false");
  }
}

const sampleValues: Input[] = ["Hello", 3.14, true, false];
sampleValues.forEach(describe);
