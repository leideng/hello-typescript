type Book = {
  title: string;
  pages: number;
};

const book: Book = {
  title: "Type Basics",
  pages: 120,
};

function describeBook(item: Book): string {
  return `${item.title} has ${item.pages} pages.`;
}

console.log(describeBook(book));
