import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Book } from '../../models/book.model';
import { BookService } from '../../services/book';
import { AuthorService } from '../../services/author';
import { CategoryService } from '../../services/category';
import { PublisherService } from '../../services/publisher';

@Component({
  selector: 'app-book-edit',
  templateUrl: './book-edit.html'
})
export class BookEditComponent implements OnInit {
  model!: Book;
  authors = [];
  categories = [];
  publishers = [];
  id!: number;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private bookService: BookService,
    private authorService: AuthorService,
    private categoryService: CategoryService,
    private publisherService: PublisherService
  ) {}

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.authorService.getAll().subscribe(a => this.authors = a);
    this.categoryService.getAll().subscribe(c => this.categories = c);
    this.publisherService.getAll().subscribe(p => this.publishers = p);
    this.bookService.getById(this.id).subscribe(b => this.model = b);
  }

  save() {
    if (!this.model.title || !this.model.authorId || !this.model.categoryId || !this.model.publisherId || !this.model.price) {
      alert('Tölts ki minden mezőt!');
      return;
    }
    this.bookService.update(this.id, this.model).subscribe(() => {
      this.router.navigate(['/books']);
    });
  }
}
