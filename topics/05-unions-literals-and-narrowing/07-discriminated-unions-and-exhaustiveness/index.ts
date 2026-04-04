type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; side: number };

function area(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius * shape.radius;
    case "square":
      return shape.side * shape.side;
    default: {
      const _unused: never = shape;
      return _unused;
    }
  }
}

console.log("Circle area:", area({ kind: "circle", radius: 2 }).toFixed(2));
console.log("Square area:", area({ kind: "square", side: 3 }).toFixed(2));
