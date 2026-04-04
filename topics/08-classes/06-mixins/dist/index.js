"use strict";
function Timestamped(Base) {
    return class extends Base {
        constructor() {
            super(...arguments);
            this.createdAt = "2026-04-04";
        }
    };
}
class Note {
}
const TimestampedNote = Timestamped(Note);
console.log(new TimestampedNote().createdAt);
