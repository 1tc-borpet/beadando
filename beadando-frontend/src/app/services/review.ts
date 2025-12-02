import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Review } from '../models/review.model';
import { Observable } from 'rxjs';
import { Base } from './base';

@Injectable({ providedIn: 'root' })
export class ReviewService extends Base {
  private url = `${this.apiBase}/reviews`;
  constructor(http: HttpClient) { super(http); }
  getAll(): Observable<Review[]> { return this.http.get<Review[]>(this.url); }
  getById(id: number) { return this.http.get<Review>(`${this.url}/${id}`); }
  create(data: Review) { return this.http.post<Review>(this.url, data); }
  update(id: number, data: Partial<Review>) { return this.http.patch<Review>(`${this.url}/${id}`, data); }
  delete(id: number) { return this.http.delete(`${this.url}/${id}`); }
}
