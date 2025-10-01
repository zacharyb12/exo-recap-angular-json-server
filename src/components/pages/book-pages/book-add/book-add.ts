import { Component } from '@angular/core';
import { Book, BookService } from '../../../../core/services/book-service/book-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-book-add',
  imports: [
    FormsModule
  ],
  templateUrl: './book-add.html',
  styleUrl: './book-add.css'
})
export class BookAdd {

book : Book = {
  id: 0,
  title: '',
  author: '',
  description: '',
  publishedDate: new Date()
}

constructor(
  private bookService: BookService
) { }

addBook(): void {
  this.bookService.addBook(this.book);
  this.book = {
    id: 0,
    title: '',
    author: '',
    description: '',
    publishedDate: new Date()
  };
}


}
