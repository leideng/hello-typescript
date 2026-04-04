"use strict";
function printComment(comment) {
    if (!comment) {
        console.log("No comment yet.");
        return;
    }
    console.log("Comment length:", comment.length);
}
const responses = ["Great work", null, undefined, ""];
responses.forEach(printComment);
