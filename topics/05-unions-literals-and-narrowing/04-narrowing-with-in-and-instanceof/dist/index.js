"use strict";
class Photo {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
}
function summarize(item) {
    if ("text" in item) {
        console.log("Note:", item.text);
    }
    else if (item instanceof Photo) {
        console.log(`Photo size: ${item.width}x${item.height}`);
    }
}
summarize({ kind: "note", text: "Study map" });
summarize(new Photo(800, 600));
