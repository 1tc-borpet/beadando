import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Author } from '../models/author.model';
import { Observable } from 'rxjs';
import { Base } from './base';

@Injectable({ providedIn: 'root' })
export class AuthorService extends Base {
  private url = `${this.apiBase}/authors`;
  constructor(http: HttpClient) { super(http); }
  getAll(): Observable<Author[]> { return this.http.get<Author[]>(this.url); }
  getById(id: number) { return this.http.get<Author>(`${this.url}/${id}`); }
  create(data: Author) { return this.http.post<Author>(this.url, data); }
  update(id: number, data: Partial<Author>) { return this.http.patch<Author>(`${this.url}/${id}`, data); }
  delete(id: number) { return this.http.delete(`${this.url}/${id}`); }
}
