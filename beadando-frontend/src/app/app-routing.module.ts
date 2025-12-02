import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BooksComponent } from './pages/books/books';
import { BookCreateComponent } from './pages/book-create/book-create';
import { BookEditComponent } from './pages/book-edit/book-edit';
import { AuthorsComponent } from './pages/authors/authors';
import { CategoriesComponent } from './pages/categories/categories';
import { PublishersComponent } from './pages/publishers/publishers';
import { ReviewsComponent } from './pages/reviews/reviews';

const routes: Routes = [
  { path: '', redirectTo: '/books', pathMatch: 'full' },
  { path: 'books', component: BooksComponent },
  { path: 'books/create', component: BookCreateComponent },
  { path: 'books/:id/edit', component: BookEditComponent },
  { path: 'authors', component: AuthorsComponent },
  { path: 'categories', component: CategoriesComponent },
  { path: 'publishers', component: PublishersComponent },
  { path: 'reviews', component: ReviewsComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
