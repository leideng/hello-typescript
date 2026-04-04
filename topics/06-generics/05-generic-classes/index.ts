class StorageBox<T> {
  constructor(private value: T) {}

  getValue(): T {
    return this.value;
  }
}

console.log(new StorageBox<string>("notes").getValue());
console.log(new StorageBox<number>(12).getValue());
