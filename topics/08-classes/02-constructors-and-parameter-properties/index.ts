class Book {
  constructor(public title: string, public pages: number) {}
}

const book = new Book("Type Notes", 80);
console.log(`${book.title}: ${book.pages}`);
