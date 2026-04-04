"use strict";
class Timer {
    constructor() {
        this.label = "Study timer";
    }
    show() {
        console.log(`${this.label} is ready.`);
    }
}
new Timer().show();
