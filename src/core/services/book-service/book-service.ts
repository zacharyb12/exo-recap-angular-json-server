import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class BookService {

  books : Book[] = [
    {
      id: 1,
      title: 'The Great Gatsby',
      author: 'F. Scott Fitzgerald',
      description: 'A novel set in the Jazz Age that tells the story of Jay Gatsby and his unrequited love for Daisy Buchanan.',
      publishedDate: new Date('1925-04-10')
    },
    {
      id: 2,
      title: 'To Kill a Mockingbird',
      author: 'Harper Lee',
      description: 'A novel about the serious issues of rape and racial inequality, seen through the eyes of a child.',
      publishedDate: new Date('1960-07-11')
    }
  ];

  getBooks(): Book[] {
    return this.books;
  }

  addBook(book: Book): void {
    book.id = this.books.length + 1;
    this.books.push(book);
  }

  updateBook(updatedBook: Book): void {
    const index = this.books.findIndex(book => book.id === updatedBook.id);
    if (index !== -1) {
      this.books[index] = updatedBook;
    }
  }

  deleteBook(bookId: number): void {
    this.books = this.books.filter(book => book.id !== bookId);
  }

  // a venir details

}

export interface Book {
  id: number;
  title: string;
  author: string;
  description: string;
  publishedDate: Date;
}