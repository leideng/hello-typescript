"use strict";
const whisper = (text) => text.toLowerCase();
const shout = (text) => text.toUpperCase();
function applyTransform(message, transform) {
    console.log(transform(message));
}
applyTransform("Hello", whisper);
applyTransform("Hello", shout);
