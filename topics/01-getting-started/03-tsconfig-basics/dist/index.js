"use strict";
const lesson = {
    title: "tsconfig basics",
    ready: true,
};
function reportStatus(item) {
    const status = item.ready ? "ready" : "still working";
    return `${item.title} is ${status} to build.`;
}
console.log(reportStatus(lesson));
