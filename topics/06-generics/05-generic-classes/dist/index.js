"use strict";
class StorageBox {
    constructor(value) {
        this.value = value;
    }
    getValue() {
        return this.value;
    }
}
console.log(new StorageBox("notes").getValue());
console.log(new StorageBox(12).getValue());
