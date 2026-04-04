class Counter {
  static label = "Counter";
  private _value = 0;

  get value(): number {
    return this._value;
  }

  set value(next: number) {
    this._value = next;
  }
}

const counter = new Counter();
counter.value = 3;
console.log(Counter.label, counter.value);
