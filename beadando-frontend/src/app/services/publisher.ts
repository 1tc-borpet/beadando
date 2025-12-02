import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Publisher } from '../models/publisher.model';
import { Observable } from 'rxjs';
import { Base } from './base';

@Injectable({ providedIn: 'root' })
export class PublisherService extends Base {
  private url = `${this.apiBase}/publishers`;
  constructor(http: HttpClient) { super(http); }
  getAll(): Observable<Publisher[]> { return this.http.get<Publisher[]>(this.url); }
  getById(id: number) { return this.http.get<Publisher>(`${this.url}/${id}`); }
  create(data: Publisher) { return this.http.post<Publisher>(this.url, data); }
  update(id: number, data: Partial<Publisher>) { return this.http.patch<Publisher>(`${this.url}/${id}`, data); }
  delete(id: number) { return this.http.delete(`${this.url}/${id}`); }
}
