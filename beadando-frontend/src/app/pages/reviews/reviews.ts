import { Component, OnInit } from '@angular/core';
import { Review } from '../../models/review.model';
import { ReviewService } from '../../services/review';
import { BookService } from '../../services/book';

@Component({
  selector: 'app-reviews',
  templateUrl: './reviews.html'
})
export class ReviewsComponent implements OnInit {
  reviews: Review[] = [];
  books: any[] = [];
  new: Review = { bookId: 0, review: '', rating: 1 };
  editingId: number | null = null;
  editModel: Review = { bookId:0, review:'', rating:1 };

  constructor(private reviewService: ReviewService, private bookService: BookService) {}

  ngOnInit() { this.load(); this.bookService.getAll().subscribe(b => this.books = b); }
  load() { this.reviewService.getAll().subscribe(r => this.reviews = r); }

  add(){
    if(!this.new.bookId || !this.new.review || !this.new.rating) { alert('Tölts ki minden mezőt'); return; }
    this.reviewService.create(this.new).subscribe(()=>{ this.new = { bookId:0, review:'', rating:1 }; this.load(); });
  }

  startEdit(r: Review){ this.editingId = r.id!; this.editModel = { ...r }; }
  saveEdit(id?: number){ if(!id) return; this.reviewService.update(id, this.editModel).subscribe(()=>{ this.editingId = null; this.load(); }); }
  delete(id?: number){ if(!id) return; if(!confirm('Törlés megerősítése')) return; this.reviewService.delete(id).subscribe(()=>this.load()); }
}
