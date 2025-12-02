import { Component, OnInit } from '@angular/core';
import { Book } from '../../models/book.model';
import { BookService } from '../../services/book';
import { AuthorService } from '../../services/author';
import { CategoryService } from '../../services/category';
import { PublisherService } from '../../services/publisher';

@Component({
  selector: 'app-books',
  templateUrl: './books.html'
})
export class BooksComponent implements OnInit {
  books: Book[] = [];
  authors = new Map<number,string>();
  categories = new Map<number,string>();
  publishers = new Map<number,string>();
  constructor(
    private bookService: BookService,
    private authorService: AuthorService,
    private categoryService: CategoryService,
    private publisherService: PublisherService
  ) {}

  ngOnInit() {
    this.loadAll();
    this.loadLookups();
  }

  loadAll() {
    this.bookService.getAll().subscribe(b => this.books = b);
  }

  loadLookups() {
    this.authorService.getAll().subscribe(list => list.forEach(a => this.authors.set(a.id!, a.name)));
    this.categoryService.getAll().subscribe(list => list.forEach(c => this.categories.set(c.id!, c.name)));
    this.publisherService.getAll().subscribe(list => list.forEach(p => this.publishers.set(p.id!, p.name)));
  }

  deleteBook(id?: number) {
    if (!id) return;
    if (!confirm('Biztos törlöd a könyvet?')) return;
    this.bookService.delete(id).subscribe(() => this.loadAll());
  }
}
