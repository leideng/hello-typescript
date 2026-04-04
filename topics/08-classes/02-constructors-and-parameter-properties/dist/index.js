"use strict";
class Book {
    constructor(title, pages) {
        this.title = title;
        this.pages = pages;
    }
}
const book = new Book("Type Notes", 80);
console.log(`${book.title}: ${book.pages}`);
