import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Category } from '../models/category.model';
import { Observable } from 'rxjs';
import { Base } from './base';

@Injectable({ providedIn: 'root' })
export class CategoryService extends Base {
  private url = `${this.apiBase}/categories`;
  constructor(http: HttpClient) { super(http); }
  getAll(): Observable<Category[]> { return this.http.get<Category[]>(this.url); }
  getById(id: number) { return this.http.get<Category>(`${this.url}/${id}`); }
  create(data: Category) { return this.http.post<Category>(this.url, data); }
  update(id: number, data: Partial<Category>) { return this.http.patch<Category>(`${this.url}/${id}`, data); }
  delete(id: number) { return this.http.delete(`${this.url}/${id}`); }
}
