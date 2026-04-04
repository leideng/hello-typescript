"use strict";
class Counter {
    constructor() {
        this._value = 0;
    }
    get value() {
        return this._value;
    }
    set value(next) {
        this._value = next;
    }
}
Counter.label = "Counter";
const counter = new Counter();
counter.value = 3;
console.log(Counter.label, counter.value);
