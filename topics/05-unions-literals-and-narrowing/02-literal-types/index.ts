type Direction = "left" | "right" | "center";

function move(direction: Direction) {
  console.log(`Moving ${direction}`);
}

move("left");
move("center");
const nextDirection: Direction = "right";
move(nextDirection);
