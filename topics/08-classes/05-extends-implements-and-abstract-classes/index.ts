interface Greeter {
  greet(): string;
}

abstract class Person {
  constructor(public name: string) {}

  abstract role(): string;
}

class Student extends Person implements Greeter {
  role(): string {
    return "student";
  }

  greet(): string {
    return `${this.name} is a ${this.role()}.`;
  }
}

console.log(new Student("Mia").greet());
