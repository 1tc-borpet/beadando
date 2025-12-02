import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Book } from '../../models/book.model';
import { BookService } from '../../services/book';
import { AuthorService } from '../../services/author';
import { CategoryService } from '../../services/category';
import { PublisherService } from '../../services/publisher';

@Component({
  selector: 'app-book-create',
  templateUrl: './book-create.html'
})
export class BookCreateComponent implements OnInit {
  model: Book = { title: '', authorId: 0, categoryId: 0, publisherId: 0, price: 0 };
  authors = [];
  categories = [];
  publishers = [];

  constructor(
    private bookService: BookService,
    private authorService: AuthorService,
    private categoryService: CategoryService,
    private publisherService: PublisherService,
    private router: Router
  ) {}

  ngOnInit() {
    this.authorService.getAll().subscribe(a => this.authors = a);
    this.categoryService.getAll().subscribe(c => this.categories = c);
    this.publisherService.getAll().subscribe(p => this.publishers = p);
  }

  save() {
    if (!this.model.title || !this.model.authorId || !this.model.categoryId || !this.model.publisherId || !this.model.price) {
      alert('Tölts ki minden mezőt!');
      return;
    }
    this.bookService.create(this.model).subscribe(() => {
      this.router.navigate(['/books']);
    });
  }
}
