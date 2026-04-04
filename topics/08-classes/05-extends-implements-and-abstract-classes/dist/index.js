"use strict";
class Person {
    constructor(name) {
        this.name = name;
    }
}
class Student extends Person {
    role() {
        return "student";
    }
    greet() {
        return `${this.name} is a ${this.role()}.`;
    }
}
console.log(new Student("Mia").greet());
