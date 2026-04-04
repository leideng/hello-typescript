type ScoreMap = {
  [name: string]: number;
};

type Box<T> = {
  value: T;
};

const scores: ScoreMap = {
  Ava: 95,
  Ben: 88,
};

const messageBox: Box<string> = {
  value: "Stored safely",
};

console.log("Ava score:", scores.Ava);
console.log("Box message:", messageBox.value);
