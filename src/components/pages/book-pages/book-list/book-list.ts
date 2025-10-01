import { Component } from '@angular/core';
import { Book, BookService } from '../../../../core/services/book-service/book-service';
import { DatePipe } from '@angular/common';
import { HoverBorder } from "../../../../core/directives/hover-border/hover-border";
import { IdPipePipe } from '../../../../core/pipes/id/id-pipe-pipe';

@Component({
  selector: 'app-book-list',
  imports: [
    DatePipe,
    HoverBorder,
    IdPipePipe
],
  templateUrl: './book-list.html',
  styleUrl: './book-list.css'
})
export class BookList {

  books : Book[] = [];

  constructor(
    private bookService: BookService
  ) {
    this.books = this.bookService.getBooks();
  }

  deleteBook(bookId: number) {
    this.bookService.deleteBook(bookId);
    this.books = this.bookService.getBooks();
  }

}
