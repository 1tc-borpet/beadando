import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './components/navbar/navbar';

import { BooksComponent } from './pages/books/books';
import { BookCreateComponent } from './pages/book-create/book-create';
import { BookEditComponent } from './pages/book-edit/book-edit';
import { AuthorsComponent } from './pages/authors/authors';
import { CategoriesComponent } from './pages/categories/categories';
import { PublishersComponent } from './pages/publishers/publishers';
import { ReviewsComponent } from './pages/reviews/reviews';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    BooksComponent,
    BookCreateComponent,
    BookEditComponent,
    AuthorsComponent,
    CategoriesComponent,
    PublishersComponent,
    ReviewsComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
