type Box<T> = { value: T };

interface Pair<T> {
  first: T;
  second: T;
}

const messageBox: Box<string> = { value: "lesson" };
const scorePair: Pair<number> = { first: 10, second: 20 };

console.log(messageBox.value);
console.log(scorePair.first + scorePair.second);
