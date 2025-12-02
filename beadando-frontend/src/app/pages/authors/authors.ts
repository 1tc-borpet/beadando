import { Component, OnInit } from '@angular/core';
import { Author } from '../../models/author.model';
import { AuthorService } from '../../services/author';

@Component({
  selector: 'app-authors',
  templateUrl: './authors.html'
})
export class AuthorsComponent implements OnInit {
  authors: Author[] = [];
  newName = '';
  editingId: number | null = null;
  editName = '';

  constructor(private authorService: AuthorService) {}

  ngOnInit() { this.load(); }
  load() { this.authorService.getAll().subscribe(a => this.authors = a); }

  add() {
    if (!this.newName) return;
    this.authorService.create({ name: this.newName }).subscribe(() => { this.newName = ''; this.load(); });
  }

  startEdit(a: Author) { this.editingId = a.id!; this.editName = a.name; }
  saveEdit(id?: number) {
    if (!id) return;
    this.authorService.update(id, { name: this.editName }).subscribe(() => { this.editingId = null; this.load(); });
  }
  delete(id?: number) {
    if (!id) return;
    if (!confirm('Törölni akarod?')) return;
    this.authorService.delete(id).subscribe(() => this.load());
  }
}
