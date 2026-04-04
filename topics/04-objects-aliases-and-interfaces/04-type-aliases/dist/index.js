"use strict";
const book = {
    title: "Type Basics",
    pages: 120,
};
function describeBook(item) {
    return `${item.title} has ${item.pages} pages.`;
}
console.log(describeBook(book));
