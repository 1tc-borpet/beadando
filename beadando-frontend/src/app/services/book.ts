import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Book } from '../models/book.model';
import { Observable } from 'rxjs';
import { Base } from './base';

@Injectable({ providedIn: 'root' })
export class BookService extends Base {
  private url = `${this.apiBase}/books`;
  constructor(http: HttpClient) { super(http); }
  getAll(): Observable<Book[]> { return this.http.get<Book[]>(this.url); }
  getById(id: number) { return this.http.get<Book>(`${this.url}/${id}`); }
  create(data: Book) { return this.http.post<Book>(this.url, data); }
  update(id: number, data: Partial<Book>) { return this.http.patch<Book>(`${this.url}/${id}`, data); }
  delete(id: number) { return this.http.delete(`${this.url}/${id}`); }
}
